document.addEventListener('DOMContentLoaded', () => {
    // ===================================================================
    // Config
    // ===================================================================
    const PACKS = ['cazzate', 'alcol', 'piccante', 'amici', 'cibo', 'vita', 'vip'];
    const COLORS = ['#ff5d73', '#3ec7ff', '#f4a52b', '#7bd88f', '#c08bff', '#ff7eb6', '#4de1c1', '#ffe04d', '#ff8a3d', '#8fa8ff', '#b6e34d', '#e8dcff'];
    const END_COLORS = [['#ffb199', '#a9e5bb'], ['#ffd37a', '#c3b5ff'], ['#9fdcff', '#ffb3d1'], ['#d6f08a', '#ffbe8f'], ['#c9bcff', '#9deadb']];
    const COVER_MS = 750;
    // Half-width in degrees of every scoring zone, widest first
    const ZONES = [{ half: 20, pts: 2, fill: '#f4c04d' }, { half: 12, pts: 3, fill: '#ff8a5c' }, { half: 4, pts: 4, fill: '#7b68ee' }];

    // ===================================================================
    // Helpers
    // ===================================================================
    const $ = id => document.getElementById(id);
    const t = getGameTranslations();
    const fmt = (s, o) => s.replace(/\{(\w+)\}/g, (_, k) => o[k]);
    const pick = a => a[Math.floor(Math.random() * a.length)];
    const sleep = ms => new Promise(r => setTimeout(r, ms));
    const store = {
        get(k, d) { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } },
        set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } }
    };
    function shuffle(a) {
        for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
        return a;
    }
    function el(tag, cls, text) {
        const e = document.createElement(tag);
        if (cls) e.className = cls;
        if (text != null) e.textContent = text;
        return e;
    }

    const screens = { setup: $('setup-screen'), intro: $('intro-screen'), play: $('play-screen'), over: $('gameover-screen') };
    function showScreen(name) {
        Object.entries(screens).forEach(([k, s]) => s.classList.toggle('active', k === name));
        document.body.classList.toggle('playing', name !== 'setup');
        window.scrollTo(0, 0);
    }

    // Tournament mode detection (self-contained, read-only)
    const isTournament = new URLSearchParams(location.search).get('mode') === 'tournament';
    const roster = isTournament ? (store.get('tournamentState', {}).players || []).map(p => p.name || p) : [];

    // ===================================================================
    // Setup
    // ===================================================================
    const modeSel = $('mode-select'), countSel = $('count-select'), lengthSel = $('length-select'), namesBox = $('player-names-container');
    const typedNames = { teams: [], ffa: [] };
    const selectedPacks = new Set(store.get('drewlength_packs', PACKS).filter(p => PACKS.includes(p)));

    function fillSelect(sel, values, label, def) {
        sel.innerHTML = '';
        values.forEach(v => { const o = el('option', '', label(v)); o.value = v; sel.appendChild(o); });
        sel.value = String(def);
    }
    function renderNames() {
        const mode = modeSel.value;
        namesBox.innerHTML = '';
        for (let i = 0; i < +countSel.value; i++) {
            const inp = el('input');
            inp.type = 'text'; inp.maxLength = 18; inp.autocomplete = 'off';
            inp.placeholder = mode === 'ffa' ? `${t.player} ${i + 1}` : t.teamNames[i];
            inp.setAttribute('aria-label', inp.placeholder);
            inp.value = typedNames[mode][i] || '';
            inp.addEventListener('input', () => { typedNames[mode][i] = inp.value; });
            namesBox.appendChild(inp);
        }
    }
    function renderMode() {
        const ffa = modeSel.value === 'ffa';
        $('countLabel').textContent = ffa ? t.playerCountLabel : t.teamCountLabel;
        $('lengthLabel').textContent = ffa ? t.lapsLabel : t.targetLabel;
        if (ffa) {
            fillSelect(countSel, [3, 4, 5, 6, 7, 8, 9, 10, 11, 12], v => `${v} ${t.players}`, 4);
            fillSelect(lengthSel, [1, 2, 3], v => `${v} ${fmt(v === 1 ? t.lap : t.laps, { n: v })}`, 1);
        } else {
            fillSelect(countSel, [2, 3, 4], v => `${v} ${t.teams}`, 2);
            fillSelect(lengthSel, [5, 10, 15, 20], v => `${v} ${t.points}`, 10);
        }
        renderNames();
    }
    function showError(msg) { $('setup-error').textContent = msg || ''; $('setup-error').classList.toggle('hidden', !msg); }

    PACKS.forEach(p => {
        const b = el('button', 'pack', t.packs[p]);
        b.type = 'button';
        b.setAttribute('aria-pressed', selectedPacks.has(p));
        b.addEventListener('click', () => {
            selectedPacks.has(p) ? selectedPacks.delete(p) : selectedPacks.add(p);
            b.setAttribute('aria-pressed', selectedPacks.has(p));
            store.set('drewlength_packs', [...selectedPacks]);
            showError('');
        });
        $('packs').appendChild(b);
    });
    modeSel.addEventListener('change', renderMode);
    countSel.addEventListener('change', renderNames);
    renderMode();

    if (isTournament && roster.length >= 3) {
        modeSel.value = 'ffa';
        typedNames.ffa = roster.slice(0, 12);
        renderMode();
        countSel.value = String(Math.min(12, roster.length));
        renderNames();
        modeSel.disabled = countSel.disabled = true;
        namesBox.querySelectorAll('input').forEach(i => { i.disabled = true; });
    }

    // ===================================================================
    // Cards ("# pack" headers, then "left | right" lines)
    // ===================================================================
    let cards = null, deck = [];
    const seenKey = 'drewlength_seen_' + t.cardsFile;

    async function loadCards() {
        if (cards) return;
        const res = await fetch(t.cardsFile);
        if (!res.ok) throw new Error('HTTP ' + res.status);
        const list = [];
        let pack = PACKS[0];
        (await res.text()).split(/\r?\n/).forEach(line => {
            line = line.trim();
            if (line.startsWith('#')) { pack = line.slice(1).trim(); return; }
            const [left, right] = line.split('|').map(s => s.trim());
            if (left && right) list.push({ pack, left, right });
        });
        if (!list.length) throw new Error('empty deck');
        cards = list;
    }
    loadCards().catch(() => { /* retried on start */ });

    // Cards already seen on this phone come back only once the chosen packs run out
    function drawCard() {
        if (!deck.length) {
            const pool = cards.filter(c => selectedPacks.has(c.pack));
            let seen = store.get(seenKey, []);
            let fresh = pool.filter(c => !seen.includes(c.left));
            if (!fresh.length) {
                const names = new Set(pool.map(c => c.left));
                seen = seen.filter(s => !names.has(s));
                store.set(seenKey, seen);
                fresh = pool;
            }
            deck = shuffle(fresh.slice());
        }
        const card = deck.pop();
        store.set(seenKey, [...store.get(seenKey, []), card.left]);
        return card;
    }

    // ===================================================================
    // Dial: 0° = far left, 180° = far right
    // ===================================================================
    const NS = 'http://www.w3.org/2000/svg';
    const dial = $('dial'), cover = $('cover'), targetG = $('target'), needlesG = $('needles');
    const CX = 200, CY = 200, R = 182;
    const at = (deg, r) => { const a = deg * Math.PI / 180; return [CX - r * Math.cos(a), CY - r * Math.sin(a)]; };
    function svg(tag, attrs, parent) {
        const e = document.createElementNS(NS, tag);
        Object.entries(attrs).forEach(([k, v]) => e.setAttribute(k, v));
        if (parent) parent.appendChild(e);
        return e;
    }
    for (let d = 0; d <= 180; d += 10) {
        const [x1, y1] = at(d, 186), [x2, y2] = at(d, 192);
        svg('line', { x1, y1, x2, y2, stroke: '#9c8bff', 'stroke-width': d % 90 === 0 ? 4 : 2, 'stroke-linecap': 'round' }, $('ticks'));
    }

    function wedge(from, to, fill) {
        from = Math.max(0, from); to = Math.min(180, to);
        const [x1, y1] = at(from, R - 1), [x2, y2] = at(to, R - 1);
        svg('path', { d: `M${CX} ${CY}L${x1} ${y1}A${R - 1} ${R - 1} 0 0 1 ${x2} ${y2}z`, fill, stroke: '#1a1128', 'stroke-width': 1.5, 'stroke-linejoin': 'round' }, targetG);
    }
    function drawTarget(center) {
        targetG.innerHTML = '';
        ZONES.forEach(z => wedge(center - z.half, center + z.half, z.fill));
        [[-16, 2], [-8, 3], [0, 4], [8, 3], [16, 2]].forEach(([off, pts]) => {
            const d = center + off;
            if (d < 3 || d > 177) return;
            const [x, y] = at(d, 160);
            const n = svg('text', { x, y, class: 'wedge-num', transform: `rotate(${d - 90} ${x} ${y})` }, targetG);
            n.textContent = pts;
            if (pts === 4) n.style.fill = '#fff';
        });
    }
    function addNeedle(deg, color, tip) {
        const g = svg('g', { class: 'needle' }, needlesG);
        svg('line', { x1: CX, y1: CY, x2: CX - 172, y2: CY, stroke: '#1a1128', 'stroke-width': tip ? 8 : 11, 'stroke-linecap': 'round' }, g);
        svg('line', { x1: CX, y1: CY, x2: CX - 172, y2: CY, stroke: color, 'stroke-width': tip ? 4 : 6, 'stroke-linecap': 'round' }, g);
        if (tip) svg('circle', { cx: CX - 120, cy: CY, r: 9, fill: color, stroke: '#1a1128', 'stroke-width': 2.5 }, g);
        g.setAttribute('transform', `rotate(${deg} ${CX} ${CY})`);
        return g;
    }
    const zonePoints = deg => { const d = Math.abs(deg - G.target); const z = [...ZONES].reverse().find(q => d <= q.half); return z ? z.pts : 0; };

    let needle = null, live = false, onMove = null;
    function setNeedle(deg) {
        const prev = G.needle;
        G.needle = Math.max(0, Math.min(180, deg));
        needle.setAttribute('transform', `rotate(${G.needle} ${CX} ${CY})`);
        dial.setAttribute('aria-valuenow', Math.round(G.needle));
        if (navigator.vibrate && Math.floor(prev / 10) !== Math.floor(G.needle / 10)) navigator.vibrate(6);
        if (onMove) onMove();
    }
    function enableDial(color, cb) {
        needlesG.innerHTML = '';
        needle = addNeedle(90, color);
        G.needle = 90;
        dial.setAttribute('aria-valuenow', 90);
        live = true; onMove = cb;
        dial.classList.add('live');
    }
    function disableDial() { live = false; onMove = null; dial.classList.remove('live'); }

    function pointTo(e) {
        const r = dial.getBoundingClientRect(), s = r.width / 400;
        const dx = e.clientX - (r.left + CX * s), dy = (r.top + CY * s) - e.clientY;
        if (Math.hypot(dx, dy) < 22 * s) return;       // too close to the pivot to mean anything
        if (dy <= 0) setNeedle(dx < 0 ? 0 : 180);
        else setNeedle(180 - Math.atan2(dy, dx) * 180 / Math.PI);
    }
    let dragId = null;
    dial.addEventListener('pointerdown', e => {
        if (!live || dragId !== null) return;
        e.preventDefault();
        dragId = e.pointerId;
        dial.setPointerCapture(e.pointerId);
        pointTo(e);
    });
    dial.addEventListener('pointermove', e => { if (live && e.pointerId === dragId) pointTo(e); });
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(n => dial.addEventListener(n, e => { if (e.pointerId === dragId) dragId = null; }));
    dial.addEventListener('keydown', e => {
        const step = { ArrowLeft: -2, ArrowDown: -2, ArrowRight: 2, ArrowUp: 2 }[e.key];
        if (live && step) { e.preventDefault(); setNeedle(G.needle + step); }
    });

    // ===================================================================
    // Game state
    // ===================================================================
    let G = { needle: 90, target: 90 };
    const isFfa = () => G.mode === 'ffa';
    const active = () => G.sides[G.turn % G.sides.length];
    const rival = () => G.sides[(G.turn + 1) % G.sides.length];

    function newGame() {
        const mode = modeSel.value;
        const used = [...namesBox.querySelectorAll('input')].map(i => i.value.trim() || i.placeholder);
        G = { mode, length: +lengthSel.value, turn: 0, needle: 90, target: 90, sides: used.map((name, i) => ({ name, color: COLORS[i], score: 0 })) };
        deck = [];
        startTurn(false);
    }
    $('start-game').addEventListener('click', async () => {
        if (!selectedPacks.size) return showError(t.errNoPack);
        const btn = $('start-game');
        btn.disabled = true;
        try { await loadCards(); showError(''); newGame(); }
        catch (e) { showError(t.errLoad); }
        finally { btn.disabled = false; }
    });

    function renderStandings(box, gains) {
        box.innerHTML = '';
        const top = Math.max(...G.sides.map(s => s.score));
        [...G.sides].sort((a, b) => b.score - a.score).forEach(s => {
            const row = el('div', 'standings-row' + (top > 0 && s.score === top ? ' leader' : ''));
            const dot = el('span', 'dot');
            dot.style.background = s.color;
            row.append(dot, el('span', 'nm', s.name));
            if (gains && gains.has(s)) { const g = gains.get(s); row.append(el('span', 'gain' + (g ? '' : ' zero'), `+${g}`)); }
            row.append(el('span', 'pt', s.score));
            box.appendChild(row);
        });
    }

    function startTurn(again) {
        $('intro-badge').textContent = isFfa() ? t.psychic : t.modeTeams;
        $('intro-name').textContent = active().name;
        $('intro-text').textContent = (again ? t.introAgain + ' ' : '') + (isFfa() ? t.introFfa : t.introTeams);
        renderStandings($('intro-standings'));
        showScreen('intro');
    }

    // ===================================================================
    // Turn phases (all on the play screen, around the same dial)
    // ===================================================================
    const panel = $('panel');
    function banner(title, sub, color) {
        $('banner-title').textContent = title;
        $('banner-sub').textContent = sub || '';
        $('banner-dot').style.background = color;
        const b = $('banner');
        b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop');
    }
    function button(label, cls, fn) {
        const b = el('button', 'btn ' + cls, label);
        b.type = 'button';
        b.addEventListener('click', fn);
        return b;
    }
    function setPanel(...nodes) { panel.innerHTML = ''; panel.append(...nodes); }
    function showCard() {
        G.card = drawCard();
        $('end-left').textContent = G.card.left;
        $('end-right').textContent = G.card.right;
        const [l, r] = pick(END_COLORS);
        $('ends').style.setProperty('--c-left', l);
        $('ends').style.setProperty('--c-right', r);
    }
    function showClue() {
        $('clue-bubble').textContent = G.clue ? `“${G.clue}”` : '';
        $('clue-bubble').classList.toggle('hidden', !G.clue);
    }

    $('intro-go').addEventListener('click', () => {
        G.clue = '';
        G.guesses = new Map();
        G.target = 6 + Math.random() * 168;
        cover.classList.remove('open');
        needlesG.innerHTML = '';
        disableDial();
        drawTarget(G.target);
        showCard();
        showClue();
        phasePsychicClosed();
        showScreen('play');
    });

    function phasePsychicClosed() {
        banner(t.pClosedTitle, t.pClosedSub, active().color);
        setPanel(button(t.showTarget, 'primary-btn', phasePsychicOpen), button(t.changeCard, 'secondary-btn', showCard));
    }

    function phasePsychicOpen() {
        cover.classList.add('open');
        banner(t.pOpenTitle, t.pOpenSub, active().color);
        const input = el('input', 'clue-input');
        input.type = 'text'; input.maxLength = 40; input.autocomplete = 'off';
        input.placeholder = t.cluePlaceholder;
        input.setAttribute('aria-label', t.cluePlaceholder);
        const done = button(t.coverTarget, 'primary-btn', async () => {
            G.clue = input.value.trim();
            input.blur();
            panel.querySelectorAll('button').forEach(b => { b.disabled = true; });
            cover.classList.remove('open');
            await sleep(COVER_MS + 50);
            showClue();
            if (isFfa()) { G.queue = G.sides.filter(s => s !== active()); phaseGuess(G.queue.shift()); }
            else phaseGuess(active());
        });
        setPanel(input, done, button(t.changeCard, 'secondary-btn', showCard));
    }

    function phaseGuess(side) {
        banner(fmt(t.gTeamTitle, { name: side.name }), isFfa() ? t.gFfaSub : t.gTeamSub, side.color);
        // The needle has to move first: avoids a double tap locking the next player's guess
        const lock = button(t.moveFirst, 'primary-btn', () => {
            G.guesses.set(side, G.needle);
            disableDial();
            if (!isFfa()) phaseChallenge();
            else if (G.queue.length) phaseGuess(G.queue.shift());
            else phaseReady();
        });
        lock.disabled = true;
        enableDial(isFfa() ? side.color : '#e2607a', () => { lock.disabled = false; lock.textContent = t.lock; });
        setPanel(lock);
    }

    function phaseChallenge() {
        banner(fmt(t.cTitle, { name: rival().name }), t.cSub, rival().color);
        const row = el('div', 'btn-row');
        row.append(button(t.left, 'primary-btn', () => phaseReveal(-1)), button(t.right, 'primary-btn', () => phaseReveal(1)));
        setPanel(row);
    }

    function phaseReady() {
        needlesG.innerHTML = '';
        banner(t.readyTitle, t.readySub, active().color);
        setPanel(button(t.reveal, 'primary-btn', () => phaseReveal(0)));
    }

    async function phaseReveal(side) {
        setPanel(el('p', 'verdict', t.revealing));
        const wrap = $('dial-wrap');
        if (isFfa()) G.guesses.forEach((deg, s) => addNeedle(deg, s.color, true));
        wrap.classList.add('suspense');
        await sleep(600);
        wrap.classList.remove('suspense');
        cover.classList.add('open');
        await sleep(COVER_MS + 100);

        const gains = new Map();
        let best = 0;
        G.guesses.forEach((deg, s) => { const p = zonePoints(deg); gains.set(s, p); best = Math.max(best, p); });
        let sub;
        if (isFfa()) {
            gains.set(active(), best);
            sub = t.psychicGain;
        } else {
            const right = best < 4 && Math.sign(G.target - G.guesses.get(active())) === side;
            gains.set(rival(), right ? 1 : 0);
            sub = fmt(best === 4 ? t.stealBull : right ? t.stealYes : t.stealNo, { name: rival().name });
        }
        gains.forEach((p, s) => { s.score += p; });

        const pop = $('points-pop');
        pop.textContent = `+${best}`;
        pop.classList.remove('show'); void pop.offsetWidth; pop.classList.add('show');
        if (best === 4) confetti();
        if (navigator.vibrate) navigator.vibrate(best === 4 ? [40, 50, 40, 50, 90] : 40);

        // Original catch-up rule: a bullseye while still behind gives another turn
        const again = !isFfa() && best === 4 && active().score < Math.max(...G.sides.map(s => s.score));
        const over = isOver();
        banner(t.resultTitle, sub, active().color);
        const box = el('div', 'standings-box');
        renderStandings(box, gains);
        setPanel(el('p', 'verdict', pick(t.verdicts[best])), button(over ? t.toEnd : t.next, 'primary-btn', () => {
            if (over) return gameOver();
            if (!again) G.turn++;
            startTurn(again);
        }), box);
    }

    function isOver() {
        if (isFfa()) return G.turn + 1 >= G.length * G.sides.length;
        const top = Math.max(...G.sides.map(s => s.score));
        return top >= G.length && G.sides.filter(s => s.score === top).length === 1;
    }

    function gameOver() {
        const top = Math.max(...G.sides.map(s => s.score));
        const winners = G.sides.filter(s => s.score === top);
        const tie = winners.length > 1;
        $('over-badge').textContent = tie ? t.overBadgeTie : t.overBadge;
        $('winner-name').textContent = winners.map(w => w.name).join(' & ');
        $('over-text').textContent = tie ? t.overTextTie : t.overText;
        renderStandings($('final-standings'));
        showScreen('over');
        confetti();
    }
    $('play-again').addEventListener('click', newGame);
    $('change-setup').addEventListener('click', () => showScreen('setup'));

    function confetti() {
        for (let i = 0; i < 60; i++) {
            const c = el('i', 'confetti');
            c.style.left = Math.random() * 100 + 'vw';
            c.style.background = pick(COLORS);
            c.style.setProperty('--dx', (Math.random() * 120 - 60) + 'px');
            c.style.setProperty('--rot', (Math.random() * 1000 - 500) + 'deg');
            c.style.animationDuration = 1.6 + Math.random() * 1.6 + 's';
            c.style.animationDelay = Math.random() * .4 + 's';
            document.body.appendChild(c);
            setTimeout(() => c.remove(), 3800);
        }
    }

    // ===================================================================
    // Rules
    // ===================================================================
    const modal = $('modal');
    const toggleModal = open => { modal.classList.toggle('open', open); modal.setAttribute('aria-hidden', !open); (open ? $('rules-close') : $('rules-btn')).focus(); };
    $('rules-btn').addEventListener('click', () => toggleModal(true));
    $('rules-close').addEventListener('click', () => toggleModal(false));
    modal.addEventListener('click', e => { if (e.target === modal) toggleModal(false); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && modal.classList.contains('open')) toggleModal(false); });
});
