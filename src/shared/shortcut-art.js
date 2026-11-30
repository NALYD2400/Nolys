// Le Shell Windows fournit l’image du .lnk, y compris son icône personnalisée.
const requests = new Map();

export function windowsIconPath(id, command, preferIcon) {
    if (preferIcon || !id?.startsWith('custom-') || typeof command !== 'string') return '';
    const path = command.trim().replace(/^"([^"]+)"$/, '$1').replaceAll('/', '\\');
    return /^[a-z]:[\\/][^:*?"<>|]+\.(exe|lnk|url)$/i.test(path) ? path : '';
}

export function loadWindowsIcon(path) {
    const invoke = globalThis.window?.__TAURI__?.core?.invoke;
    if (!path || !invoke) return Promise.resolve('');
    const key = path.toLowerCase();
    if (!requests.has(key)) {
        if (requests.size >= 128) requests.delete(requests.keys().next().value);
        const request = invoke('get_file_icon', { filePath: path })
            .then(value => typeof value === 'string' && /^data:image\/png;base64,[a-z0-9+/]+=*$/i.test(value) ? value : '')
            .catch(() => '');
        requests.set(key, request);
        request.then(value => { if (!value && requests.get(key) === request) requests.delete(key); });
    }
    return requests.get(key);
}

export function applyMenuWindowsIcons(root, entries, attribute) {
    for (const entry of entries) {
        const path = windowsIconPath(entry.id, entry.cmd, entry.preferIcon);
        if (!path) continue;
        const slot = root.querySelector(`[${attribute}="${CSS.escape(entry.id)}"] .module-art`);
        if (slot) loadWindowsIcon(path).then(src => {
            if (!src || !slot.isConnected) return;
            const image = new Image();
            image.alt = '';
            image.draggable = false;
            image.src = src;
            slot.replaceChildren(image);
        });
    }
}
