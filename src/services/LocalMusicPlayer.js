import { readRecord } from '../shared/safe-storage.js';
/** Le son vit dans l’Island, indépendamment du mode affiché. */
export class LocalMusicPlayer {
    constructor({ invoke, listen, fileSrc, onMedia, onError, audio = new Audio(), storage = localStorage, random = Math.random }) {
        this.invoke = invoke;
        this.listen = listen;
        this.fileSrc = fileSrc;
        this.onMedia = onMedia;
        this.onError = onError;
        this.audio = audio;
        this.storage = storage;
        this.random = random;
        this.lastPublish = 0;
        this.currentSource = '';
        this.library = { tracks: [], playlists: [] };
        this.queue = [];
        this.active = false;
        this.currentId = '';
        this.error = '';
        this.shuffle = false;
        this.repeat = 'off';
        this.playToken = 0;
        this.shufflePlayed = new Set();
        this.listeners = new Set();
        this.reportedActive = false;
        this.restorePreferences(false);
        audio.preload = 'metadata';
        for (const event of ['play', 'pause', 'loadedmetadata', 'seeked', 'volumechange']) audio.addEventListener(event, () => this.publish());
        audio.addEventListener('timeupdate', () => { if (Date.now() - (this.lastPublish || 0) > 450) this.publish(); });
        audio.addEventListener('ended', () => this.next(true).catch(error => this.fail(error)));
        audio.addEventListener('error', () => {
            if (this.active) this.fail(new Error('Lecture impossible. Le fichier est indisponible ou son format audio n’est pas lisible.'));
        });
    }

    async init() {
        // Raccourcis média globaux, routés ici par le cœur natif pendant une lecture locale.
        await this.listen('local-library-media', action => this.control({ type: 'media', action }).catch(error => this.fail(error)));
        await this.listen('local-library-changed', () => this.reload().catch(error => this.fail(error)));
        await this.reload();
        this.publish();
    }

    async reload() {
        this.library = await this.invoke('library_get');
        const known = new Set(this.library.tracks.map(track => track.id));
        this.queue = this.queue.filter(id => known.has(id));
        if (this.currentId && !known.has(this.currentId)) this.stop();
        else this.publish();
    }

    /** La vue Bibliothèque suit la collection et la lecture sans aller-retour natif. */
    subscribe(listener) {
        this.listeners.add(listener);
        return () => this.listeners.delete(listener);
    }

    get current() { return this.library.tracks.find(track => track.id === this.currentId); }

    /** Mis de côté (voir park) : morceau, file et position gardés, reprise possible. */
    get parked() { return !this.active && Boolean(this.currentId && this.currentSource); }

    get snapshot() {
        const duration = Number.isFinite(this.audio.duration) ? this.audio.duration * 1000 : this.current?.duration || 0;
        return { active: this.active, trackId: this.currentId, isPlaying: this.active && !this.audio.paused && !this.audio.ended,
            progress: this.audio.currentTime * 1000 || 0, duration, volume: this.audio.volume,
            parked: this.parked, shuffle: this.shuffle, repeat: this.repeat, queue: [...this.queue], error: this.error };
    }

    get media() {
        const track = this.current;
        if (!this.active || !track) return null;
        const state = this.snapshot;
        return { title: track.title, artist: track.artist, cover: this.fileSrc(track.cover), transientCover: '',
            isPlaying: state.isPlaying, progress: state.progress, duration: state.duration,
            appId: 'nolys-local', source: 'local', trackKey: `local:${track.id}`, localTrackId: track.id };
    }

    publish() {
        this.lastPublish = Date.now();
        this.onMedia(this.media);
        const snapshot = this.snapshot;
        for (const listener of this.listeners) listener(snapshot);
        if (this.reportedActive !== this.active) {
            this.reportedActive = this.active;
            this.invoke('library_player_active', { active: this.active }).catch(() => {});
        }
    }

    fail(error) {
        this.error = String(error?.message || error);
        this.audio.pause();
        this.publish();
        this.onError(this.error);
    }

    async play(id, queue) {
        const token = ++this.playToken;
        try {
            const track = this.library.tracks.find(track => track.id === id);
            if (!track) throw new Error('Ce morceau n’est plus dans la bibliothèque.');
            await this.invoke('library_check_track', { id });
            if (token !== this.playToken) return;
            if (!this.active) await this.invoke('media_control', { action: 'pause' });
            if (token !== this.playToken) return;
            const known = new Set(this.library.tracks.map(track => track.id));
            if (queue) {
                this.queue = [...new Set(queue)].filter(id => known.has(id));
                this.shufflePlayed.clear();
            }
            if (!this.queue.includes(id)) this.queue = [id, ...this.queue];
            this.error = '';
            this.active = true;
            this.shufflePlayed.add(id);
            const source = this.fileSrc(track.path);
            if (this.currentId !== id || this.currentSource !== source || !this.audio.src) {
                this.currentId = id;
                this.currentSource = source;
                this.audio.src = source;
            } else this.audio.currentTime = 0;
            this.publish();
            await this.audio.play();
        } catch (error) {
            if (token === this.playToken) throw error;
        }
    }

    /**
     * Titre local en pause et un autre lecteur (Spotify…) qui démarre : l'Island et les touches
     * média lui reviennent. Le morceau reste chargé à sa position ; Lecture le reprend.
     * Renvoie false si la lecture locale est en cours (elle garde la main).
     */
    park() {
        if (!this.active || !this.audio.paused) return false;
        this.active = false;
        this.publish();
        return true;
    }

    stop() {
        ++this.playToken;
        this.active = false;
        this.audio.pause();
        this.audio.removeAttribute('src');
        this.audio.load();
        this.currentId = '';
        this.currentSource = '';
        this.queue = [];
        this.error = '';
        this.publish();
    }

    async next(ended = false) {
        if (ended && this.repeat === 'one' && this.currentId) return this.play(this.currentId);
        const playable = this.queue.filter(id => this.library.tracks.some(track => track.id === id && !track.missing));
        if (!playable.length) { this.audio.pause(); this.publish(); return; }
        let id;
        if (this.shuffle) {
            let choices = playable.filter(id => id !== this.currentId && !this.shufflePlayed.has(id));
            if (!choices.length && (!ended || this.repeat === 'all')) {
                this.shufflePlayed.clear();
                this.shufflePlayed.add(this.currentId);
                choices = playable.filter(id => id !== this.currentId);
            }
            id = choices[Math.floor(this.random() * choices.length)];
            if (!id && (!ended || this.repeat === 'all')) id = playable[0];
        } else {
            id = playable[playable.indexOf(this.currentId) + 1];
            if (!id && (!ended || this.repeat === 'all')) id = playable[0];
        }
        if (id) await this.play(id);
        else this.publish();
    }

    async control(command) {
        if (!command || typeof command !== 'object') return;
        const state = this.snapshot;
        switch (command.type) {
            case 'play': await this.play(command.id, command.queue); break;
            case 'stop': this.stop(); break;
            case 'seek': {
                const ms = Number(command.value);
                if ((this.active || this.parked) && Number.isFinite(ms)) this.audio.currentTime = Math.max(0, Math.min(state.duration / 1000, ms / 1000));
                this.publish(); break;
            }
            case 'volume': {
                const volume = Number(command.value);
                if (Number.isFinite(volume)) this.audio.volume = Math.max(0, Math.min(1, volume));
                this.savePreferences(); this.publish(); break;
            }
            case 'shuffle': this.shuffle = !this.shuffle; this.savePreferences(); this.publish(); break;
            case 'repeat': this.repeat = { off: 'all', all: 'one', one: 'off' }[this.repeat]; this.savePreferences(); this.publish(); break;
            case 'queue': {
                const known = new Set(this.library.tracks.map(track => track.id));
                if (Array.isArray(command.ids)) this.queue = [...new Set(command.ids)].filter(id => known.has(id));
                this.publish(); break;
            }
            case 'media': {
                const action = String(command.action || '');
                if (!this.active) {
                    // Reprise d'un morceau mis de côté : l'autre lecteur est mis en pause, comme à
                    // chaque lancement d'un titre local.
                    if (!this.parked || action === 'pause' || action.startsWith('seek ')) return;
                    await this.invoke('media_control', { action: 'pause' });
                    this.active = true;
                    this.error = '';
                    if (action === 'play' || action === 'toggle') { await this.audio.play(); break; }
                }
                if (action.startsWith('seek ')) return this.control({ type: 'seek', value: Number(action.slice(5)) });
                if (action === 'next') return this.next();
                if (action === 'prev') {
                    if (this.audio.currentTime > 3) { this.audio.currentTime = 0; this.publish(); }
                    else await this.play(this.queue[Math.max(0, this.queue.indexOf(this.currentId) - 1)] || this.currentId);
                } else if (action === 'pause' || (action === 'toggle' && state.isPlaying)) this.audio.pause();
                else if (action === 'play' || action === 'toggle') { this.error = ''; await this.audio.play(); }
                break;
            }
        }
    }

    savePreferences() {
        try { this.storage.setItem('nolys_library_player', JSON.stringify({ volume: this.audio.volume, shuffle: this.shuffle, repeat: this.repeat })); } catch { /* La lecture reste possible si le stockage est plein. */ }
    }
    restorePreferences(notify = true) {
        const prefs = readRecord('nolys_library_player', {}, this.storage);
        this.audio.volume = Number.isFinite(prefs.volume) ? Math.max(0, Math.min(1, prefs.volume)) : 0.8;
        this.shuffle = prefs.shuffle === true;
        this.repeat = ['off', 'all', 'one'].includes(prefs.repeat) ? prefs.repeat : 'off';
        if (notify) this.publish();
    }
}
