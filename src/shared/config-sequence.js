/** Ignore les anciens échos natifs de cette fenêtre pendant une restauration. */
const source = globalThis.crypto.randomUUID();
let revision = 0;
const received = new Map();

export function invalidateConfigEvents() {
    revision++;
}

export function stampConfig(config) {
    return { ...config, _uiSequence: { source, revision: ++revision } };
}

export function isCurrentConfigEvent(config) {
    const sequence = config?._uiSequence;
    if (!sequence) return true;
    if (sequence.source === source) return sequence.revision === revision;
    const newest = received.get(sequence.source) ?? 0;
    if (sequence.revision < newest) return false;
    received.set(sequence.source, sequence.revision);
    return true;
}
