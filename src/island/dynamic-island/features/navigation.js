/** Navigation entre les modes et rendu principal. */
import { ipcRenderer } from '../../../shared/ipc.js';
import { decide } from '../../../shared/capsule-state.js';

export const navigationMethods = {
    /** Invalide ensemble l'animation courante, son rendu tardif et la demande suivante. */
    cancelTransition() {
        this._transitionToken = (this._transitionToken || 0) + 1;
        this._queuedTransition = null;
        this._transitionInProgress = false;
        this._isTransitioning = false;
        clearTimeout(this._introTimer);
        this._introTimer = null;
        this.el.classList.remove('animating');
        this.content.classList.remove('di-intro');
    },

    async transitionState(updateFn) {
        // Mode placement : l'Island reste repliée (aucune ouverture ni notification).
        if (this._layoutEditMode) return;
        this.clearIslandFeedback?.();
        // Une transition est déjà en cours : celle-ci est rejouée juste après, au lieu d'être perdue
        // (une notification reçue pendant un changement de mode ne s'affichait jamais).
        if (this._transitionInProgress) {
            this._queuedTransition = updateFn;
            return;
        }

        this._transitionInProgress = true;
        const transitionToken = ++this._transitionToken;
        this.el.classList.add('animating');

        try {
            // 1. Wait for the content to fully fade out (opacity 0)
            await new Promise(r => setTimeout(r, 60));

            if (transitionToken !== this._transitionToken) return;

            // 2. Set transition flag to prevent heavy HTML injection during scaling
            this._isTransitioning = true;

            // 3. Perform size change (updates parent size classes, starting the CSS width/height morph)
            const shapeBefore = `${this.el.className}|${this.el.style.width}|${this.el.style.height}`;
            updateFn();
            const shapeAfter = `${this.el.className}|${this.el.style.width}|${this.el.style.height}`;

            // 4. Laisse le ressort bien entamer (un tiers de sa durée, selon Mouvements) avant le
            // rendu lourd. Même forme qu'avant : pas de ressort, le contenu arrive tout de suite.
            if (shapeBefore !== shapeAfter) await new Promise(r => setTimeout(r, this.morphLeadTime()));

            if (transitionToken !== this._transitionToken) return;

            // 5. Clear transition flag and render the complete, heavy HTML content
            this._isTransitioning = false;
            // Cascade d'entrée : seulement pour ce rendu-là, pas pour les mises à jour suivantes.
            this.content.classList.add('di-intro');
            clearTimeout(this._introTimer);
            this._introTimer = setTimeout(() => this.content.classList.remove('di-intro'), 900);
            this.renderContent();

            // 6. Wait a tiny bit for the DOM tree to settle and paint
            await new Promise(r => setTimeout(r, 40));
        } finally {
            if (transitionToken === this._transitionToken) {
                this._isTransitioning = false;
                this._transitionInProgress = false;
                this.el.classList.remove('animating');
                const queued = this._queuedTransition;
                this._queuedTransition = null;
                if (queued) this.transitionState(queued);
            }
        }
    },

    /** Le contenu arrive au premier quart du ressort, sans attendre la fin de l'ouverture. */
    morphLeadTime() {
        const seconds = parseFloat(globalThis.getComputedStyle?.(this.el).transitionDuration) || 0.42;
        return Math.round(Math.min(140, Math.max(50, seconds * 1000 / 4)));
    },

    capsuleSnapshot() {
        const busy = this.mode === 'replay' && this._replayController?.busy ? 'replay'
            : this.mode === 'library' && this._libraryController?.busy ? 'library'
            : this.mode === 'settings' && this._settingsController?.busy ? 'settings'
            : this.mode === 'files' && this._filesController?.busy ? 'files'
            : null;
        return {
            mode: this.mode,
            expanded: this.isExpanded,
            transitioning: this._transitionInProgress,
            placement: this._layoutEditMode,
            preview: this._layoutPreview,
            busy,
        };
    },

    commitCapsule(next) {
        this.mode = next.mode;
        this.isExpanded = next.expanded;
    },

    /** Applique un événement autorisé, ou le reporte s'il arrive pendant le ressort. */
    followCapsule(intent) {
        const decision = decide(this.capsuleSnapshot(), intent);
        if (decision.effect === 'refuse' || decision.effect === 'noop') return decision;
        this.transitionState(() => {
            this.commitCapsule(decision.next);
            this.renderContent();
        });
        return decision;
    },

    toggleExpand() {
        this.followCapsule({ type: 'toggle' });
    },

    /** `force` : fermeture demandée par l'utilisateur (Échap, ✕), même avec un dialogue ouvert. */
    collapseIsland({ force = false } = {}) {
        const decision = decide(this.capsuleSnapshot(), { type: 'collapse', force });
        if (decision.effect === 'refuse' || decision.effect === 'noop') return;
        if (decision.reason === 'close-files') { this.closeFiles(); return; }
        if (decision.reason === 'dismiss-notification') { this.dismissNotification(); return; }

        try { window.speechSynthesis.cancel(); } catch (e) {}

        this.transitionState(() => {
            this.commitCapsule(decision.next);
            this.renderContent();
        });
    },

    returnToMusicIdle() {
        const decision = decide(this.capsuleSnapshot(), { type: 'reset' });
        if (decision.effect !== 'apply') return;
        this.cancelTransition();
        this.clearNotification();
        this.commitCapsule(decision.next);
        this.el.classList.remove(...this.getIslandSizeClasses());
        this.el.classList.remove('animating');
        this.renderContent();
    },

    openExpandedMode(mode) {
        this.followCapsule({ type: 'open', mode, expand: true });
    },

    async launchShortcut(command) {
        if (!command) return;
        try {
            const rawCommand = String(command).trim();
            if (rawCommand.startsWith('liquid:')) {
                return this.runInternalShortcut(rawCommand);
            }

            // `false` : commande introuvable ou refusée par le cœur natif.
            return Boolean(await ipcRenderer.invoke('launch-shortcut', rawCommand));
        } catch (e) {
            console.error("Failed to launch shortcut:", command, e);
            return false;
        }
    },

    runInternalShortcut(command) {
        const action = String(command || '').replace('liquid:', '').trim();
        if (action === 'music-search') {
            this.openMusicSearchPanel();
            return true;
        }
        const mode = action === 'widgets' ? 'menu' : action;
        if (!['music', 'music-history', 'menu', 'mixer', 'mic', 'control', 'settings', 'library', 'files', 'replay', 'timer', 'network'].includes(mode)) return false;
        if (mode === 'files') { this.openFiles(); return true; }
        this.setMode(mode, { expand: true });
        return true;
    },

    setMode(mode, { page = undefined, expand = false } = {}) {
        if (mode === 'replay') { this.openReplay(); return; }
        if (mode === 'files') { this.openFiles(); return; }
        if (this.mode === 'files') {
            if (this._filesController?.busy) return;
            this.leaveFiles();
            this._filesReturnState = null;
        }
        if (mode === 'library') {
            this.openLibrary();
            return;
        }
        // Les Réglages s'ouvrent dans l'Island (views/settings.js), plus dans une fenêtre à part.
        if (mode === 'settings') {
            this.openSettings(page);
            return;
        }
        this.isAudioDeviceDropdownOpen = false;
        this.isMicDeviceDropdownOpen = false;

        if (mode === 'menu') {
            this.followCapsule({ type: 'open', mode, expand });
            return;
        }

        // Feature flags check
        if (mode === 'timer' && localStorage.getItem('liquid_island_timer_enabled') === 'false') return;
        if (mode === 'stats' && localStorage.getItem('liquid_island_stats_enabled') === 'false') return;
        if (mode === 'network' && localStorage.getItem('liquid_island_network_enabled') === 'false') return;

        this.followCapsule({ type: 'open', mode, expand });
    },

    getIslandSizeClasses() {
        return [
            'island-idle',
            'island-expanded',
            'island-large',
            'island-notifying',
            'island-mode-music',
            'island-mode-notification',
            'island-mode-timer',
            'island-mode-network',
            'island-mode-menu',
            'island-mode-music-search',
            'island-mode-music-history',
            'island-mode-control',
            'island-mode-mixer',
            'island-mode-mic',
            'island-mode-library',
            'island-mode-settings',
            'island-mode-files',
            'island-mode-replay'
        ];
    },

    getModeSizeClass() {
        const sizeByMode = {
            music: 'island-mode-music',
            notification: 'island-mode-notification',
            timer: 'island-mode-timer',
            network: 'island-mode-network',
            menu: 'island-mode-menu',
            'music-search': 'island-mode-music-search',
            'music-history': 'island-mode-music-history',
            control: 'island-mode-control',
            mixer: 'island-mode-mixer',
            mic: 'island-mode-mic',
            library: 'island-mode-library',
            settings: 'island-mode-settings',
            replay: 'island-mode-replay'
        };

        return sizeByMode[this.mode] || 'island-mode-music';
    },

    renderContent() {
        if (this.isExpanded && this.mode === 'timer') this.syncTimerSize();
        this.syncReplaySatellite?.();
        if (this.mode !== 'replay' || !this.isExpanded) this.leaveReplay?.();
        if (this.mode !== 'files' && this._filesHost) this.leaveFiles();
        if (this.mode !== 'library' || !this.isExpanded) this.leaveLibrary?.();
        if (this.mode !== 'music-history' || !this.isExpanded) this.leaveMusicHistory?.();
        if (this.mode !== 'network' || !this.isExpanded) this.leaveNetwork?.();
        if (this.mode !== 'settings' || !this.isExpanded) this.leaveSettings?.();
        try { window.speechSynthesis.cancel(); } catch (e) {}
        // Une navigation manuelle annule aussi le retour automatique de l'ancienne alerte.
        if (this.mode !== 'notification' && this._notificationReturnState) this.clearNotification();

        // Clear any active real-time system stats update interval before any early view return.
        this._controlCleanup?.();
        this._controlCleanup = null;
        if (this.statsInterval) {
            clearInterval(this.statsInterval);
            this.statsInterval = null;
        }
        if (this._controlSliderCleanup) {
            this._controlSliderCleanup();
            this._controlSliderCleanup = null;
        }

        if (this.mode === 'files') {
            if (!this._filesHost?.isConnected) {
                this.content.innerHTML = '';
                this._vizCanvas = null;
                this.releaseGlassControls({ keepScene: this.hasGlassSurfaces() });
            }
            this.renderFiles();
            this.syncMicActivity?.();
            this.positionMicSatellite?.();
            this.syncGlobalCoverAesthetics();
            this.syncVisualizerActivity();
            return;
        }

        // Reset any inline sizing from dynamic modes (e.g. mixer/history autosize)
        try {
            if (this.isExpanded && this.mode === 'menu') {
                this.sizeModuleMenu();
            } else if (this.isExpanded && this.mode === 'mixer') {
                const grouped = this.getGroupedSessions ? this.getGroupedSessions(this.audioSessions || []) : [];
                const count = grouped.length;
                const visible = Math.max(1, Math.min(count || 1, 5));
                const bodyTarget = count === 0 ? 120 : visible * 62;
                let target = 15 + 20 + 26 + 12 + bodyTarget + 6; // padTop + padBottom + headerH + headerMb + bodyTarget + security
                target = Math.max(260, Math.min(520, target));
                this.el.style.height = `${Math.round(target)}px`;
                this.el.style.width = '';
            } else {
                // Taille fixe par module (base.css) : changer d'onglet ne redimensionne pas la capsule.
                // Exceptions : clip ou image en lecture, liste des clips (fitToContent, views/library.js).
                const media = this.isExpanded ? this.fittedHeight?.(this.mode) : null;
                this.el.style.height = media ? `${media}px` : '';
                this.el.style.width = '';
            }
        } catch (e) {
            console.error('Error estimating dynamic mode height:', e);
            this.el.style.height = '';
            this.el.style.width = '';
        }

        this._micSheet = null;
        this._micDragging = false;

        // Le contenu va être remplacé : chaque vue en verre réenregistre ses surfaces après rendu.
        this.releaseGlassControls({ keepScene: this.hasGlassSurfaces() });

        this._lastRenderedTrack = null; // Force updateMusic to re-sync state on next poll

        // Essential: Clear ALL possible size/state classes before applying the new one.
        // Une notification repliée garde sa taille compacte pendant son délai.
        const keepCompactNotification = !this.isExpanded && this.mode === 'notification';
        this.el.classList.remove(...this.getIslandSizeClasses());

        if (this.isExpanded) {
            const modeSizeClass = this.getModeSizeClass();

            // Keep legacy classes for compatibility, then refine the shape per mode.
            if (this.mode === 'control' || this.mode === 'mixer') {
                this.el.classList.add('island-large', modeSizeClass);
            } else {
                this.el.classList.add('island-expanded', modeSizeClass);
            }

            if (this._isTransitioning) {
                this.content.innerHTML = '';
                this._vizCanvas = null;
                this.syncVisualizerActivity();
                return;
            }

            // Render specific module
            if (this.mode === 'music') this.renderMusic();
            else if (this.mode === 'notification') this.renderNotification();
            else if (this.mode === 'timer') this.renderTimer();
            else if (this.mode === 'network') this.renderNetwork();
            else if (this.mode === 'menu') this.renderMenu();
            else if (this.mode === 'music-search') this.renderMusicSearch();
            else if (this.mode === 'music-history') this.renderMusicHistory();
            else if (this.mode === 'control') this.renderControl();
            else if (this.mode === 'mixer') this.renderMixer();
            else if (this.mode === 'mic') this.renderMicMonitor();
            else if (this.mode === 'library') this.renderLibrary();
            else if (this.mode === 'settings') this.renderSettings();
            else if (this.mode === 'replay') this.renderReplay();
        } else if (keepCompactNotification) {
            this.el.classList.add('island-notifying');
            if (this._isTransitioning) {
                this.content.innerHTML = '';
            } else {
                this.renderNotification();
            }
        } else {
            // Collapsed state
            this.el.classList.add('island-idle');

            if (this._isTransitioning) {
                this.content.innerHTML = '';
                this._vizCanvas = null;
                this.syncVisualizerActivity();
                return;
            }

            this.renderIdle();
        }

        // Ensure initial audio sessions are loaded when entering mixer or control modes
        if (this.isExpanded && (this.mode === 'mixer' || (this.mode === 'control' && localStorage.getItem('liquid_control_widget_type') === 'mixer'))) {
            this.updateAudioSessions();
        }

        // Bulle du retour micro : visible seulement Island repliée.
        this.syncMicActivity?.();
        this.positionMicSatellite?.();

        // Enforce active album artwork cover & colors across all screens!
        this.syncGlobalCoverAesthetics();

        this.syncVisualizerActivity();

        // Ensure the visualizer responds to state changes
        this.updateMediaState();
    },
};
