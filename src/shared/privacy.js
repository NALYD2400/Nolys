/** Les images embarquées/locales restent disponibles sans connexion. */
const LOCAL_HOSTS = new Set(['asset.localhost', 'tauri.localhost', 'localhost', '127.0.0.1', '[::1]']);

function isRemoteArtUrl(value) {
    if (!/^(https?:)?\/\//i.test(value)) {
        return /^https?:/i.test(value);
    }
    try {
        const parsed = new URL(value.startsWith('//') ? `https:${value}` : value);
        return Boolean(parsed.username || parsed.password || !LOCAL_HOSTS.has(parsed.hostname.toLowerCase()));
    } catch {
        return true;
    }
}

export function offlineArt(value) {
    if (typeof value !== 'string') return '';
    let offline = false;
    try { offline = globalThis.localStorage?.getItem('liquid_offline_mode') === 'true'; } catch { /* lecture interdite */ }
    return offline && isRemoteArtUrl(value) ? '' : value;
}
