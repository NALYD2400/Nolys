/**
 * Réglages montés dans l'Island (mode `settings`), chargés à la demande par
 * island/dynamic-island/views/settings.js.
 *
 * Tout vit dans un shadow DOM : les styles locaux des Réglages ne touchent pas l'Island,
 * et ceux de l'Island ne touchent pas les Réglages. Les menus restent dans cette racine.
 */
import { createRoot } from 'react-dom/client';
import { flushSync } from 'react-dom';
import settingsStyles from './styles.css?inline';
import App from './App.jsx';
import { isBusy, onBusyChange } from './state/busy.js';

// Feuilles analysées une seule fois, partagées par chaque ouverture.
let sheets = null;
function settingsSheets() {
    if (!sheets) {
        sheets = [settingsStyles].map((css) => {
            const sheet = new CSSStyleSheet();
            sheet.replaceSync(css);
            return sheet;
        });
    }
    return sheets;
}

/** Préparation au repos (après le lancement) : feuilles analysées avant la première ouverture. */
export function warmSettings() {
    settingsSheets();
}

/**
 * @param {HTMLElement} host élément vide, à sa taille finale, dans `.island-content`
 * @param {{ page?: string, detached?: boolean, instant?: boolean, onBack?: () => void, onClose?: () => void|Promise<void>, onTransfer?: (page: string) => void|Promise<void> }} [options]
 */
export function mountSettings(host, { page, detached = false, instant = false, onBack = () => {}, onClose = () => {}, onTransfer } = {}) {
    const root = host.shadowRoot || host.attachShadow({ mode: 'open' });
    root.adoptedStyleSheets = settingsSheets();
    // Le rendu SVG doit aussi être disponible dans le shadow DOM.
    const icons = document.createElement('link');
    icons.rel = 'stylesheet';
    icons.href = '/assets/icons/lucide.css';
    const container = document.createElement('div');
    container.className = 'settings-root';
    container.classList.toggle('is-instant', instant);
    container.tabIndex = -1;
    root.replaceChildren(icons, container);

    const abort = new AbortController();
    const close = () => {
        const button = root.querySelector('.settings-close');
        if (button instanceof HTMLButtonElement) button.click();
    };
    // Échap ferme les Réglages, sauf s'il sert déjà à fermer un menu ouvert ; les listes
    // l'écoutent sur le document. L'enregistrement d'un raccourci l'intercepte avant nous.
    root.addEventListener('keydown', (event) => {
        if (!(event instanceof KeyboardEvent) || event.key !== 'Escape' || event.defaultPrevented) return;
        if (root.querySelector('.lg-menu-positioner, [data-open][role="menu"], [role="listbox"]')) return;
        event.preventDefault();
        close();
    }, { signal: abort.signal });
    const offBusy = onBusyChange((busy) => host.toggleAttribute('data-busy', busy));

    const reactRoot = createRoot(container);
    let request = null;
    const render = () => reactRoot.render(
        <App host={host} initialPage={page} pageRequest={request} detached={detached} instant={instant} onBack={onBack} onClose={onClose} onTransfer={onTransfer} />,
    );
    // Rendu synchrone : la vue est complète dès l'image suivante (pas de cadre vide).
    flushSync(render);
    container.focus({ preventScroll: true });

    return {
        close,
        /** Dialogue Windows ouvert depuis les Réglages : l'Island ne doit pas se replier. */
        get busy() {
            return isBusy();
        },
        showPage(next) {
            request = { page: next };
            render();
        },
        focus() {
            if (!root.activeElement) container.focus({ preventScroll: true });
        },
        destroy() {
            abort.abort();
            offBusy();
            reactRoot.unmount();
        },
    };
}
