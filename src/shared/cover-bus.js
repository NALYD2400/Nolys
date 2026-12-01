/**
 * Pochette et couleurs du morceau en cours, publiées par l'Island. Les deux vues
 * des Réglages peuvent demander la dernière pochette dès leur ouverture.
 */
let current = null;
const listeners = new Set();
const channel = typeof window !== 'undefined' && typeof BroadcastChannel !== 'undefined'
    ? new BroadcastChannel('nolys-cover') : null;

function receive(payload) {
    if (!payload) return;
    current = payload;
    listeners.forEach((listener) => listener(payload));
}

if (channel) {
    channel.onmessage = ({ data }) => {
        if (data?.request) {
            if (current) channel.postMessage({ cover: current });
        } else {
            receive(data?.cover);
        }
    };
}

export function publishCover(payload) {
    if (!payload) return;
    const keys = Object.keys(payload);
    if (current && keys.length === Object.keys(current).length && keys.every(key => current[key] === payload[key])) return;
    receive(payload);
    channel?.postMessage({ cover: payload });
}

export function currentCover() {
    return current;
}

/** Renvoie la fonction de désabonnement. */
export function onCover(listener) {
    listeners.add(listener);
    if (current) listener(current);
    else channel?.postMessage({ request: true });
    return () => {
        listeners.delete(listener);
    };
}
