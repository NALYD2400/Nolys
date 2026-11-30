import fs from 'node:fs';
import { nativeSession, sleep } from './native-session.mjs';

const [exe, output] = process.argv.slice(2);
if (!exe || !output) throw Error('Arguments attendus : binaire de diagnostic et fichier JSON');
const modes = {
    menu: '.island-menu-grid', files: '_filesHost', replay: '_replayHost',
    control: '.island-control-container', music: '.music-player', 'music-history': '_historyHost',
    timer: '.island-timer-container', mixer: '.mixer-container', mic: '.mic-view',
    library: '_libraryHost', settings: '_settingsHost', 'music-search': '.music-search-panel',
    network: '.network-pulse-container',
};
const session = await nativeSession(exe);
const results = { build: session.manifest, rounds: [], idle: [] };
const metrics = async () => Object.fromEntries((await session.call('Performance.getMetrics')).result.metrics.map(m => [m.name, m.value]));
async function idle(label) {
    const start = await metrics();
    await sleep(5000);
    const end = await metrics();
    results.idle.push({ label, elapsed: end.Timestamp - start.Timestamp, taskMs: (end.TaskDuration - start.TaskDuration) * 1000,
        heapMiB: end.JSHeapUsedSize / 1048576, nodes: end.Nodes, expanded: await session.evaluate(() => window.island.isExpanded) });
}
try {
    await sleep(1500);
    await idle('compact initial');
    for (let round = 0; round < 3; round++) {
        const entries = Object.entries(modes);
        if (round === 1) entries.reverse();
        for (const [mode, selector] of entries) {
            await session.evaluate(() => { const i = window.island; if (i.mode === 'files') i.closeFiles(); i.returnToMusicIdle(); });
            await sleep(650);
            const row = await session.evaluate(async ([mode, selector]) => {
                const i = window.island;
                const fromCompact = !i.isExpanded;
                const frame = () => new Promise(requestAnimationFrame);
                let last = await frame();
                const start = performance.now(), gaps = [];
                if (mode === 'files') i.openFiles();
                else i.openExpandedMode(mode);
                let contentMs = null;
                do {
                    const now = await frame();
                    gaps.push(now - last);
                    last = now;
                    const el = selector.startsWith('_') ? i[selector]?.shadowRoot?.querySelector('button') : i.content.querySelector(selector);
                    if (contentMs === null && i.mode === mode && el?.isConnected && el.getBoundingClientRect().width > 0) contentMs = Math.max(0, performance.now() - start);
                } while (last - start < 900);
                return { mode, fromCompact, contentMs, gaps, actualMode: i.mode, visible: document.visibilityState };
            }, [mode, selector]);
            results.rounds.push({ round, ...row });
            if (!row.fromCompact || row.contentMs === null || row.actualMode !== mode || row.visible !== 'visible') {
                throw Error(`Mesure invalide à l'ouverture de ${mode}, passage ${round + 1}`);
            }
            console.log(round, mode, row.contentMs, Math.max(...row.gaps));
        }
    }
    await session.evaluate(() => window.island.returnToMusicIdle());
    await sleep(1200);
    await idle('compact final');
} finally {
    fs.writeFileSync(output, JSON.stringify(results, null, 2));
    await session.close();
}
