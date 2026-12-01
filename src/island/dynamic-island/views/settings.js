import { capsuleSettled } from './library.js';
import { native } from '../../../shared/ipc.js';

let clearTransfer = 0;

function switchWithoutMotion(element, update) {
    clearTimeout(clearTransfer);
    element.classList.add('settings-transfer');
    try {
        update();
    } finally {
        // Le recalage natif de l’Island peut arriver après le premier rendu.
        clearTransfer = setTimeout(() => element.classList.remove('settings-transfer'), 240);
    }
}

// React et les pages des Réglages sont chargés à la première ouverture (ou au repos
// après le lancement, voir warmSettingsView) : l'Island seule n'en a pas besoin.
let settingsModule = null;
const loadSettings = () => (settingsModule ??= import('../../../settings/mount.jsx').catch((error) => {
    settingsModule = null;
    throw error;
}));

/** Au repos après le lancement : code des Réglages téléchargé et analysé, feuilles prêtes. */
export function warmSettingsView() {
    loadSettings().then((module) => module.warmSettings()).catch(() => {});
}

/** Réglages dans la capsule ou dans leur fenêtre Windows. */
export const settingsView = {
    /** `page` : page à afficher (sinon la dernière consultée). */
    openSettings(page, { instant = false } = {}) {
        if (this._layoutEditMode) return;
        if (this._settingsDetaching) return;
        if (this._settingsDetached) {
            native.invoke('open_detached_settings', { page }).then((found) => {
                if (!found) {
                    this._settingsDetached = false;
                    this.openSettings(page);
                }
            }).catch(error => console.warn('[Settings]', error));
            return;
        }
        if (this.mode === 'settings' && this.isExpanded) {
            if (page) this._settingsController?.showPage(page);
            this._settingsController?.focus();
            return;
        }
        this._settingsPage = page || null;
        this._settingsInstant = instant;
        this.isAudioDeviceDropdownOpen = false;
        this.isMicDeviceDropdownOpen = false;
        if (instant) {
            switchWithoutMotion(this.el, () => {
                this.cancelTransition();
                this.commitCapsule({ mode: 'settings', expanded: true });
                this.renderContent();
            });
        } else {
            this.openExpandedMode('settings');
        }
    },

    /** Raccourci des Réglages : ouvre, ou referme s'ils sont déjà affichés. */
    toggleSettings() {
        if (this.mode === 'settings' && this.isExpanded) this.collapseIsland();
        else this.openSettings();
    },

    async detachSettings(page) {
        const rect = this.el.getBoundingClientRect();
        this._settingsDetaching = true;
        try {
            await native.invoke('open_detached_settings', {
                page,
                anchor: {
                    x: rect.x,
                    y: rect.y,
                    width: rect.width,
                    height: rect.height,
                    pixel_ratio: window.devicePixelRatio || 1,
                },
            });
        } catch (error) {
            this._settingsDetaching = false;
            throw error;
        }
    },

    onSettingsWindowOpened() {
        this._settingsDetaching = false;
        this._settingsDetached = true;
        if (this.mode === 'settings' && this.isExpanded) {
            switchWithoutMotion(this.el, () => this.returnToMusicIdle());
        }
    },

    previewDetachedSettings(page) {
        if (!this._settingsDetached || this._layoutEditMode) return;
        const preview = { music: 'music', mic: 'mic', control: 'control', menus: 'menu' }[page];
        if (!preview) {
            this.collapseIsland({ force: true });
        } else {
            this.setMode(preview, { expand: true });
        }
    },

    onSettingsWindowClosed(page = undefined) {
        this._settingsDetached = false;
        this._settingsDetaching = false;
        if (page) {
            if (this._layoutEditMode) this.setLayoutEditMode(false);
            this.openSettings(page, { instant: true });
        }
    },

    renderSettings() {
        // Nouveau rendu de l'Island (réglage appliqué, thème…) : la vue React reste en place.
        if (this._settingsHost?.isConnected) {
            this._settingsController?.focus();
            return;
        }
        this.leaveSettings();
        const host = document.createElement('div');
        host.className = 'island-library-view island-settings-view';
        this.content.replaceChildren(host);
        this._settingsHost = host;
        const page = this._settingsPage;
        const instant = this._settingsInstant;
        this._settingsPage = null;
        this._settingsInstant = false;
        // Montée une fois la capsule posée : construire les pages pendant le ressort le ferait accrocher.
        Promise.all([loadSettings(), instant ? undefined : capsuleSettled(this.el)]).then(([module]) => {
            if (this._settingsHost !== host || !host.isConnected) return;
            this._settingsController = module.mountSettings(host, {
                page,
                instant,
                onBack: () => this.setMode('menu'),
                onClose: () => this.collapseIsland({ force: true }),
                onTransfer: (page) => this.detachSettings(page),
            });
        }).catch((error) => {
            console.error('[Settings] Chargement impossible :', error);
            if (this._settingsHost === host) host.textContent = 'Réglages indisponibles.';
        });
    },

    leaveSettings() {
        this._settingsController?.destroy();
        this._settingsController = null;
        this._settingsHost = null;
    },
};
