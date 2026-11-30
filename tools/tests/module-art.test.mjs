import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { moduleArtwork, moduleArtworkId, renderModuleArtwork } from '../../src/shared/module-art.js';
import { sanitizeMenus, menuEntry, SHORTCUT_ICONS } from '../../src/shared/menu-config.js';
import { windowsIconPath } from '../../src/shared/shortcut-art.js';

test('automatic artwork uses local app shortcuts while manual icons and web links keep their fallback', () => {
    const path = 'C:/Apps/Helium (Antigravity).lnk';
    assert.equal(windowsIconPath('custom-browser', `"${path}"`, false), 'C:\\Apps\\Helium (Antigravity).lnk');
    assert.equal(windowsIconPath('custom-browser', path, true), '');
    assert.equal(windowsIconPath('custom-browser', 'https://example.com/app.exe', false), '');
    assert.equal(windowsIconPath('music', path, false), '');
});

test('saved screenshot shortcuts receive their illustration without rewriting command, name or order', () => {
    const menus = sanitizeMenus({ contextVersion: 1, replayVersion: 1, context: [
        { id: 'replay' },
        { id: 'custom-capture', name: 'Capture d’écran', cmd: 'ms-screenclip:', icon: 'ph-app-window' },
        { id: 'settings' },
    ] });
    const before = structuredClone(menus);
    const entry = menuEntry(menus.context[1]);
    assert.equal(moduleArtworkId(entry.id, entry.cmd), 'snipping');
    assert.match(renderModuleArtwork(entry.id, entry.cmd), /ph ph-scissors/);
    assert.deepEqual(menus, before);
});

test('each module, launcher command and shortcut resolves to a Lucide SVG', () => {
    const css = readFileSync(new URL('../../src/public/assets/icons/lucide-shapes.css', import.meta.url), 'utf8');
    const assertGlyph = ({ icon }) => assert.match(css, new RegExp(`\\.${icon}(?=[, {])`), icon);
    for (const id of readdirSync(new URL('../../src/public/assets/modules/glass-outline/', import.meta.url))) {
        assertGlyph(moduleArtwork(id.replace(/\.png$/, '')));
    }
    for (const command of ['explorer.exe', 'ms-settings:', 'ms-screenclip:', 'taskmgr.exe', 'liquid:network']) {
        assertGlyph(moduleArtwork(null, command));
    }
    for (const selectedIcon of SHORTCUT_ICONS) assertGlyph(moduleArtwork('custom-user', '', selectedIcon, true));
    assert.notEqual(moduleArtwork('settings').icon, moduleArtwork('custom-windows', ' ms-settings: ').icon);
});

test('personal shortcuts use their selected icon without trusting arbitrary icon strings', () => {
    for (const icon of SHORTCUT_ICONS) {
        const art = moduleArtwork('custom-user', 'https://example.com', icon);
        assert.ok(art?.icon, icon);
        assert.match(renderModuleArtwork('custom-user', 'https://example.com', icon), /<i class="ph ph-/);
    }
    assert.equal(moduleArtwork('custom-user', 'https://example.com', '../../secret'), null);
    assert.match(moduleArtwork('custom-user', 'explorer.exe', 'ph-globe', true).icon, /ph-globe$/);
    assert.match(moduleArtwork('custom-user', 'explorer.exe', 'ph-app-window').icon, /ph-folder$/);
    const menus = sanitizeMenus({ modules: [{ id: 'custom-user', name: 'Lien', cmd: 'explorer.exe', icon: 'ph-globe', preferIcon: true }] });
    assert.equal(menus.modules[0].preferIcon, true);
});

test('personal icons remain the fallback and untrusted names or commands cannot become image URLs', () => {
    for (const id of ['__proto__', 'constructor', '<img onerror=alert(1)>', 'custom-private']) {
        assert.equal(renderModuleArtwork(id, 'https://example.com/private'), '');
    }
    assert.equal(moduleArtworkId(null, null), null);
    assert.equal(moduleArtworkId('custom-terminal', ' CMD.EXE '), 'terminal');
});

test('exported glass-outline icons are normalized 128x128 squares with no unused legacy copies in public/assets', () => {
    const dir = new URL('../../src/public/assets/modules/glass-outline/', import.meta.url);
    const pngs = readdirSync(dir).filter(name => name.endsWith('.png'));
    assert.equal(pngs.length, 27);
    for (const file of pngs) {
        const bytes = readFileSync(new URL(file, dir));
        assert.equal(bytes.subarray(0, 8).toString('hex'), '89504e470d0a1a0a', file);
        assert.equal(bytes.readUInt32BE(16), 128, `${file} width`);
        assert.equal(bytes.readUInt32BE(20), 128, `${file} height`);
    }
    const parentEntries = readdirSync(new URL('../../src/public/assets/modules/', import.meta.url));
    assert.deepEqual(parentEntries, ['glass-outline']);
});

test('expanded music player uses generated artwork for history, library, star and menu actions', () => {
    const source = readFileSync(new URL('../../src/island/dynamic-island/views/music.js', import.meta.url), 'utf8');
    assert.match(source, /renderModuleArtwork\('menu'\)/);
    assert.match(source, /renderModuleArtwork\('star'\)/);
    assert.match(source, /renderModuleArtwork\('library'\)/);
    assert.match(source, /renderModuleArtwork\('music-history'\)/);
});
