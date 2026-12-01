/**
 * Réglages partagés par l'Island et sa fenêtre détachable.
 * (CSS statique, sans verre réfracté : le défilement reste fluide).
 */
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { themeLook } from '../shared/theme-look.js';
import { coverBlur, playerCoverOpacity } from '../shared/island-surface.js';
import { Icon } from './components/controls.jsx';
import { useCoverTheme, useSettings } from './state/useSettings.js';
import { playClick } from './state/sound.js';
import General from './pages/General.jsx';
import Appearance from './pages/Appearance.jsx';
import Music from './pages/Music.jsx';
import Island from './pages/Island.jsx';
import Wallpaper from './pages/Wallpaper.jsx';
import ControlCenter from './pages/ControlCenter.jsx';
import Shortcuts from './pages/Shortcuts.jsx';
import MicMonitor from './pages/MicMonitor.jsx';
import Position from './pages/Position.jsx';
import About from './pages/About.jsx';
import Menus from './pages/Menus.jsx';
import { ensureSettingsSaved, getSettingsPersistence, subscribeSettingsPersistence, retrySettingsPersistence } from '../shared/settings-store.js';
import { native } from '../shared/ipc.js';
import { whileBusy } from './state/busy.js';

const PAGES = [
    { id: 'general', label: 'Général', icon: 'ph-gear-six', color: '#8e8e93', Page: General },
    { id: 'island', label: 'Island', icon: 'ph-pill', color: '#d49460', Page: Island },
    { id: 'menus', label: 'Menus', icon: 'ph-list-bullets', color: '#d49460', Page: Menus },
    { id: 'appearance', label: 'Apparence', icon: 'ph-paint-brush', color: '#af52de', Page: Appearance },
    { id: 'music', label: 'Musique', icon: 'ph-music-notes', color: '#ff2d55', Page: Music },
    { id: 'wallpaper', label: 'Fond d’écran', icon: 'ph-image', color: '#0a84ff', Page: Wallpaper },
    { id: 'control', label: 'Centre de contrôle', icon: 'ph-toggle-left', color: '#ff9f0a', Page: ControlCenter },
    { id: 'shortcuts', label: 'Raccourcis', icon: 'ph-keyboard', color: '#bf5af2', Page: Shortcuts },
    { id: 'mic', label: 'Retour micro', icon: 'ph-microphone', color: '#e08a5a', Page: MicMonitor },
    { id: 'position', label: 'Position', icon: 'ph-arrows-out-cardinal', color: '#30d158', Page: Position },
    { id: 'about', label: 'À propos', icon: 'ph-info', color: '#64d2ff', Page: About },
];

const knownPage = (id) => PAGES.some((page) => page.id === id);

/** Libellés courts de la barre latérale (la capsule est étroite) ; le titre garde le nom complet. */
const SHORT_LABELS = { control: 'Contrôle' };

const GROUPS = [
    { label: 'Général', pages: ['general'] },
    { label: 'Affichage', pages: ['appearance', 'island', 'position', 'wallpaper'] },
    { label: 'Musique', pages: ['music'] },
    { label: 'Menus et outils', pages: ['menus', 'control'] },
    { label: 'Retour micro', pages: ['mic'] },
    { label: 'Raccourcis clavier', pages: ['shortcuts'] },
    { label: 'Application', pages: ['about'] },
];
const SEARCH_TERMS = {
    appearance: 'opacité transparence matière flou halo couleur animations',
    island: 'pilule thème visualiseur lecteur',
    position: 'écran taille déplacer recentrer',
    menus: 'clic droit modules',
    control: 'centre de contrôle widget météo',
    about: 'mise à jour sauvegarde import export',
};
const searchText = (value) => value.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();

export default function App({ host, initialPage, pageRequest, detached = false, instant = false, onBack, onClose, onTransfer }) {
    const store = useSettings(detached);
    const [persistence, setPersistence] = useState(getSettingsPersistence);
    const [actionError, setActionError] = useState('');
    const [resetting, setResetting] = useState(false);
    const [transferring, setTransferring] = useState(false);
    const windowActionRunning = useRef(false);
    const [query, setQuery] = useState('');
    useEffect(() => subscribeSettingsPersistence(setPersistence), []);
    const cover = useCoverTheme(true);
    const [{ pageId, animatePage }, setPageView] = useState(() => {
        const saved = localStorage.getItem('liquid_settings_page');
        const pageId = knownPage(initialPage) ? initialPage : knownPage(saved) ? saved : 'general';
        return { pageId, animatePage: !instant };
    });
    const page = PAGES.find((item) => item.id === pageId) ?? PAGES[0];
    const group = GROUPS.find((item) => item.pages.includes(page.id));
    const search = searchText(query.trim());
    const nav = detached && !search
        ? GROUPS.map((item) => ({ ...PAGES.find((entry) => entry.id === item.pages[0]), label: item.label }))
        : PAGES.filter((item) => !search || search.split(/\s+/).every(word =>
            searchText(`${item.label} ${GROUPS.find(group => group.pages.includes(item.id))?.label ?? ''} ${SEARCH_TERMS[item.id] ?? ''}`).includes(word)));
    // Page défilée : l'en-tête prend son voile (sinon il reste transparent).
    const [scrolled, setScrolled] = useState(false);
    const pageRef = useRef(null);
    const headingRef = useRef(null);
    const focusHeading = useRef(false);

    function selectPage(id) {
        setPageView(view => view.pageId === id ? view : { pageId: id, animatePage: true });
    }

    function navigateFromGuide(id) {
        if (!knownPage(id)) return;
        playClick();
        setScrolled(false);
        if (id === pageId) {
            pageRef.current?.scrollTo({ top: 0 });
            headingRef.current?.focus({ preventScroll: true });
        } else {
            focusHeading.current = true;
            selectPage(id);
        }
    }

    async function windowAction(action) {
        if (windowActionRunning.current) return;
        windowActionRunning.current = true;
        setTransferring(true);
        setActionError('');
        try {
            store.flush();
            if (detached) {
                // Laisser le dernier geste s'enregistrer avant de détruire la WebView.
                await Promise.resolve();
                if (getSettingsPersistence().status !== 'saved') await ensureSettingsSaved().catch(() => {});
            }
            await action(page.id);
        } catch (error) {
            setActionError(String(error?.message || error));
        } finally {
            windowActionRunning.current = false;
            setTransferring(false);
        }
    }

    function dragHeader(event) {
        if (detached && event.button === 0 && !event.target.closest('button')) native.startDragging().catch(() => {});
    }
    useEffect(() => {
        if (focusHeading.current) {
            focusHeading.current = false;
            headingRef.current?.focus({ preventScroll: true });
        }
    }, [pageId]);

    async function resetCurrentPage() {
        if (resetting) return;
        const confirmed = await whileBusy(() => window.confirm(`Réinitialiser les réglages de la page « ${page.label} » ? Une sauvegarde de récupération sera conservée.`));
        if (!confirmed) return;
        setResetting(true);
        setActionError('');
        try {
            await store.resetPage(page.id);
        } catch (error) {
            setActionError(String(error?.message || error));
        } finally {
            setResetting(false);
        }
    }

    useEffect(() => localStorage.setItem('liquid_settings_page', pageId), [pageId]);
    // Page demandée de l'extérieur (retour du mode placement) alors que la vue est ouverte.
    useEffect(() => {
        if (knownPage(pageRequest?.page)) {
            selectPage(pageRequest.page);
            setScrolled(false);
        }
    }, [pageRequest]);
    const { blur, opacity, ecoMode, grainEffect, coverSync, playerCoverBg, motion } = store.settings;
    const look = themeLook(store.settings, coverSync && cover.cover ? cover.primary : '');
    useLayoutEffect(() => {
        host.style.setProperty('--accent-raw', look.accent);
        host.dataset.islandMaterial = look.material;
        host.toggleAttribute('data-eco-mode', ecoMode);
        host.dataset.grain = grainEffect;
        host.dataset.motion = motion;
        if (detached) {
            host.style.setProperty('--island-opacity', String(opacity / 100));
            host.style.setProperty('--island-blur', `${blur}px`);
            host.style.setProperty('--settings-cover-blur', `${coverBlur(blur)}px`);
            host.style.setProperty('--settings-cover-opacity', String(playerCoverOpacity(playerCoverBg)));
        }
    }, [host, detached, look.accent, look.material, blur, opacity, ecoMode, grainEffect, playerCoverBg, motion]);

    return (
        <>
            {detached && (
                <div className="backdrop" aria-hidden="true">
                    {!ecoMode && cover.cover && <img className="backdrop-cover" src={cover.cover} alt="" />}
                </div>
            )}
            <div className="window">
                {/* Concentrique à la coque : 40 − 12 de retrait. */}
                <div className="sidebar glass">
                    <header className="sidebar-header" onMouseDown={dragHeader}>
                        <img src="/assets/app-logo.png" alt="" />
                        <div>
                            <strong>Nolys</strong>
                            <span>Réglages</span>
                        </div>
                    </header>
                    {detached && <input className="settings-search" type="search" aria-label="Rechercher dans les réglages" placeholder="Rechercher…" value={query} onChange={(event) => setQuery(event.target.value)} />}
                    <nav className="nav" aria-label="Sections">
                        {nav.map((item) => {
                            const active = detached && !search ? group.pages[0] === item.id : item.id === page.id;
                            return (
                            <button
                                key={item.id}
                                type="button"
                                className={`nav-item${active ? ' is-active' : ''}`}
                                aria-current={active ? 'page' : undefined}
                                onClick={() => {
                                    playClick();
                                    // Page déjà ouverte : retour en haut (le voile de l'en-tête suit le défilement).
                                    if (item.id === page.id) {
                                        pageRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
                                        return;
                                    }
                                    selectPage(item.id);
                                    setScrolled(false);
                                }}
                            >
                                <span className="nav-icon"><Icon name={item.icon} /></span>
                                {detached ? item.label : SHORT_LABELS[item.id] ?? item.label}
                            </button>
                            );
                        })}
                        {nav.length === 0 && <p className="search-empty" role="status">Aucune section trouvée.</p>}
                    </nav>
                </div>

                <main className={`content${scrolled ? ' is-scrolled' : ''}`}>
                    <header className="content-header" onMouseDown={dragHeader}>
                        <h1 ref={headingRef} tabIndex={-1}>{page.label}</h1>
                        <div className="header-actions">
                            {persistence.status === 'error' && <button type="button" className="round-btn" title="Réglages non enregistrés : réessayer" aria-label="Réessayer l’enregistrement des réglages" onClick={retrySettingsPersistence}><Icon name="ph-warning" /></button>}
                            {page.id !== 'about' && (
                                <button
                                    type="button"
                                    className="round-btn"
                                    aria-label="Réinitialiser cette page"
                                    title={`Réinitialiser les réglages : ${page.label}`}
                                    disabled={resetting}
                                    aria-busy={resetting}
                                    onClick={resetCurrentPage}
                                >
                                    <Icon name="ph-arrow-counter-clockwise" />
                                </button>
                            )}
                            {!detached && <button type="button" className="round-btn" aria-label="Menu" title="Menu" disabled={transferring} onClick={onBack}>
                                <Icon name="ph-squares-four" />
                            </button>}
                            {onTransfer && <button
                                type="button"
                                className="round-btn transfer-btn"
                                aria-label={detached ? 'Rattacher à l’Island' : 'Détacher les réglages'}
                                title={detached ? 'Rattacher à l’Island' : 'Détacher les réglages'}
                                disabled={transferring}
                                onClick={() => windowAction(onTransfer)}
                            >
                                <Icon name={detached ? 'ph-corners-in' : 'ph-arrow-square-out'} />
                                <span>{detached ? 'Rattacher' : 'Détacher'}</span>
                            </button>}
                            {detached && <button type="button" className="round-btn" aria-label="Réduire la fenêtre" title="Réduire" disabled={transferring}
                                onClick={() => native.minimize().catch(error => setActionError(String(error?.message || error)))}>
                                <Icon name="ph-minus" />
                            </button>}
                            <button type="button" className="round-btn settings-close" aria-label="Fermer" title="Fermer (Échap)" disabled={transferring} onClick={() => windowAction(() => onClose())}>
                                <Icon name="ph-x" />
                            </button>
                        </div>
                    </header>
                    <div className={animatePage ? 'page' : 'page is-instant'} key={page.id} ref={pageRef} onScroll={(e) => setScrolled(e.currentTarget.scrollTop > 2)}>
                        {detached && group.pages.length > 1 && (
                            <nav className="settings-subnav segmented" aria-label={group.label}>
                                {group.pages.map(id => {
                                    const active = id === page.id;
                                    return (
                                        <button
                                            key={id}
                                            type="button"
                                            className={`segment${active ? ' is-selected' : ''}`}
                                            aria-current={active ? 'page' : undefined}
                                            onClick={() => navigateFromGuide(id)}
                                        >
                                            {id === 'position' ? 'Écran et taille' : PAGES.find(item => item.id === id).label}
                                        </button>
                                    );
                                })}
                            </nav>
                        )}
                        {actionError && <p className="card-footer" role="alert">{actionError}</p>}
                        {persistence.status === 'error' && <p className="hotkey-error" role="alert">Les réglages n’ont pas pu être enregistrés. <button type="button" className="button" onClick={retrySettingsPersistence}>Réessayer</button></p>}
                        <page.Page store={store} onNavigate={navigateFromGuide} />
                    </div>
                </main>
            </div>
        </>
    );
}
