/** Intensité de la pochette derrière l’Island ouverte et les Réglages. */
export function playerCoverOpacity(value) {
    const percent = Number(value);
    return (Number.isFinite(percent) ? Math.max(0, Math.min(100, percent)) : 50) * 0.009;
}

/** Flou du lecteur à 80 % du réglage, flou de la pilule à 55 %. */
export function coverBlur(blur, scale = 0.8) {
    return Math.round((Number.isFinite(blur) ? blur : 30) * scale);
}
