import '../shared/settings-store.js';
import './detached.css';
import { native } from '../shared/ipc.js';
import { disableNativeContextMenu } from '../shared/context-menu.js';
import { mountSettings } from './mount.jsx';

const initial = window.__NOLYS_DETACHED_SETTINGS__;
const host = document.getElementById('detached-settings');

async function close(page = null) {
    host.inert = true;
    try {
        await native.invoke('close_detached_settings', { page });
    } catch (error) {
        host.inert = false;
        throw error;
    }
}

async function open() {
    disableNativeContextMenu();
    host.inert = true;
    const settings = mountSettings(host, {
        page: initial.page,
        detached: true,
        instant: true,
        onTransfer: close,
        onClose: () => close(),
    });
    await Promise.all([
        native.listen('settings-window-page', settings.showPage),
        native.listen('settings-window-dismiss', () => { if (!settings.busy) settings.close(); }),
    ]);

    host.classList.add('is-ready');
    await native.invoke('reveal_detached_settings', { position: initial.position, size: initial.size });
    host.inert = false;
    settings.focus();
}

if (initial) open().catch(error => {
    console.error('[Settings] Ouverture de la fenêtre impossible :', error);
    close().catch(() => {});
});
