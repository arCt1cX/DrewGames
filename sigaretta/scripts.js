document.addEventListener('DOMContentLoaded', () => {
    // ===================================================================
    // Config
    // ===================================================================
    const QUESTIONS = ['chi', 'conchi', 'dove', 'quando', 'cosa', 'perche', 'disse', 'rispose', 'gente', 'finale'];
    const LOCKED = ['chi', 'conchi']; // every other piece of the story refers to them
    const MIN_QUESTIONS = 4;
    const MIN_PLAYERS = 2, MAX_PLAYERS = 12;
    const VOICES = {
        normal: { rate: .95, pitch: 1 },
        helium: { rate: 1.15, pitch: 2 },
        demon: { rate: .75, pitch: .1 },
        drunk: { rate: .55, pitch: .8 }
    };

    // ===================================================================
    // Helpers
    // ===================================================================
    const $ = id => document.getElementById(id);
    const t = getGameTranslations();
    const isIt = t.speechLang.startsWith('it');
    const fmt = (s, o) => s.replace(/\{(\w+)\}/g, (_, k) => o[k]);
    const sleep = ms => new Promise(r => setTimeout(r, ms));
    const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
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

    const screens = { setup: $('setup-screen'), pass: $('pass-screen'), write: $('write-screen'), read: $('read-screen') };
    function showScreen(name) {
        Object.entries(screens).forEach(([k, s]) => s.classList.toggle('active', k === name));
        document.body.classList.toggle('playing', name !== 'setup');
        window.scrollTo(0, 0);
    }

    // ===================================================================
    // Setup
    // ===================================================================
    const modeSel = $('mode-select'), countSel = $('count-select'), namesBox = $('player-names-container');
    const saved = store.get('sigaretta_setup', {});
    const typedNames = Array.isArray(saved.names) ? saved.names : [];
    const off = new Set((Array.isArray(saved.off) ? saved.off : []).filter(q => QUESTIONS.includes(q) && !LOCKED.includes(q)));
    const chosen = () => QUESTIONS.filter(q => !off.has(q));

    for (let n = MIN_PLAYERS; n <= MAX_PLAYERS; n++) {
        const o = el('option', '', `${n} ${t.players}`);
        o.value = n;
        countSel.appendChild(o);
    }
    countSel.value = String(saved.count >= MIN_PLAYERS && saved.count <= MAX_PLAYERS ? saved.count : 4);
    if (saved.mode === 'sheets') modeSel.value = 'sheets';

    function saveSetup() {
        store.set('sigaretta_setup', { mode: modeSel.value, count: +countSel.value, names: typedNames.map(n => n || ''), off: [...off] });
    }
    function renderHint() {
        $('mode-hint').textContent = fmt(modeSel.value === 'sheets' ? t.hintSheets : t.hintSingle, { q: chosen().length, n: countSel.value });
    }
    function renderNames() {
        namesBox.innerHTML = '';
        for (let i = 0; i < +countSel.value; i++) {
            const inp = el('input');
            inp.type = 'text'; inp.maxLength = 18; inp.autocomplete = 'off';
            inp.placeholder = `${t.player} ${i + 1}`;
            inp.setAttribute('aria-label', inp.placeholder);
            inp.value = typedNames[i] || '';
            inp.addEventListener('input', () => { typedNames[i] = inp.value; });
            namesBox.appendChild(inp);
        }
    }
    function showError(msg) { $('setup-error').textContent = msg || ''; $('setup-error').classList.toggle('hidden', !msg); }

    QUESTIONS.forEach(q => {
        const b = el('button', 'pack', t.questions[q].chip);
        b.type = 'button';
        b.disabled = LOCKED.includes(q);
        b.setAttribute('aria-pressed', !off.has(q));
        b.addEventListener('click', () => {
            off.has(q) ? off.delete(q) : off.add(q);
            b.setAttribute('aria-pressed', !off.has(q));
            showError('');
            renderHint();
        });
        $('questions').appendChild(b);
    });
    modeSel.addEventListener('change', renderHint);
    countSel.addEventListener('change', () => { renderNames(); renderHint(); });
    renderNames();
    renderHint();

    // ===================================================================
    // Writing
    // ===================================================================
    // G.queue: one entry per answer to write, in the order the phone travels
    let G = null, starter = null;
    const answer = $('answer'), foldBtn = $('fold-btn');

    function startGame() {
        const questions = chosen();
        if (questions.length < MIN_QUESTIONS) { showError(t.errQuestions); return; }
        showError('');
        saveSetup();
        const count = +countSel.value;
        const real = Array.from({ length: count }, (_, i) => (typedNames[i] || '').trim());
        const names = real.map((n, i) => n || `${t.player} ${i + 1}`);
        const sheets = modeSel.value === 'sheets';
        starter = starter === null ? Math.floor(Math.random() * count) : (starter + 1) % count;

        const queue = [];
        if (sheets) {
            // Like the paper version: each answer of a player goes on the next sheet round the table
            for (let p = 0; p < count; p++) questions.forEach((q, i) => queue.push({ player: p, q, qi: i, story: (p + i) % count }));
        } else {
            questions.forEach((q, i) => queue.push({ player: (starter + i) % count, q, qi: i, story: 0 }));
        }
        G = {
            names, sheets, questions, queue, step: 0, story: 0, ideas: {},
            friends: [...new Set(real.filter(Boolean))],
            stories: Array.from({ length: sheets ? count : 1 }, () => ({}))
        };
        nextStep();
    }

    function nextStep() {
        const s = G.queue[G.step];
        if (!s) { openStory(0); return; }
        if (G.sheets && s.qi === 0) {
            $('pass-name').textContent = G.names[s.player];
            $('pass-text').textContent = fmt(t.passText, { q: G.questions.length });
            showScreen('pass');
        } else {
            renderWrite();
        }
    }

    function renderWrite() {
        const s = G.queue[G.step], def = t.questions[s.q], total = G.questions.length;
        const next = G.queue[G.step + 1];
        $('turn-name').textContent = G.names[s.player];
        $('progress').textContent = fmt(t.progress, { i: s.qi + 1, n: total });
        $('question').textContent = def.q;
        $('prefix').textContent = def.pre;
        answer.value = '';
        answer.placeholder = def.ph;
        foldBtn.disabled = true;
        foldBtn.textContent = !next ? t.foldLast : next.player === s.player ? t.foldNext : t.fold;

        $('folds').innerHTML = '';
        for (let i = 0; i < s.qi; i++) $('folds').appendChild(el('span'));

        $('names').innerHTML = '';
        if (s.q === 'chi' || s.q === 'conchi') {
            G.friends.forEach(n => {
                const b = el('button', '', n);
                b.type = 'button';
                b.addEventListener('click', () => setAnswer(n));
                $('names').appendChild(b);
            });
        }
        showScreen('write');
        if (!G.sheets) {
            const turn = $('turn');
            turn.classList.remove('pop');
            void turn.offsetWidth; // restart the animation
            turn.classList.add('pop');
        }
    }

    function setAnswer(v) { answer.value = v; foldBtn.disabled = !v.trim(); }
    function giveIdea() {
        const { q } = G.queue[G.step];
        if (!G.ideas[q] || !G.ideas[q].length) G.ideas[q] = shuffle(t.questions[q].ideas.slice());
        setAnswer(G.ideas[q].pop());
    }
    function submitAnswer() {
        const text = answer.value.replace(/\s+/g, ' ').trim();
        if (!text) return;
        const s = G.queue[G.step];
        G.stories[s.story][s.q] = { text, by: G.names[s.player] };
        G.step++;
        // Same writer: keep the keyboard up. Otherwise put it away so the phone can be passed.
        const next = G.queue[G.step];
        if (!next || next.player !== s.player) answer.blur();
        nextStep();
    }

    // ===================================================================
    // Turning the answers into a story
    // ===================================================================
    // People often retype the words already printed on the sheet: drop them
    const REPEATED = isIt ? {
        conchi: /^(con|insieme a)\s+/i,
        cosa: /^stavano\s+/i,
        perche: /^(perch[eéè]'?|xk[eéè]?|xch[eéè])\s+/i,
        disse: /^disse\s*:?\s+/i,
        rispose: /^rispose\s*:?\s+/i,
        gente: /^la gente disse\s*:?\s+/i,
        finale: /^(e\s+)?alla fine\s*,?\s+/i
    } : {
        conchi: /^with\s+/i,
        cosa: /^(they\s+)?were\s+/i,
        perche: /^(because|cause|cuz)\s+/i,
        disse: /^said\s*:?\s+/i,
        rispose: /^replied\s*:?\s+/i,
        gente: /^people said\s*:?\s+/i,
        finale: /^(and\s+)?in the end\s*,?\s+/i
    };
    const bare = (q, text) => {
        const cut = text.replace(/^["“”«»]+|["“”«»]+$/g, '').replace(REPEATED[q] || /^$/, '').trim();
        return cut || text;
    };
    const noDot = s => s.replace(/[\s.,;:]+$/, '') || s;

    function doing(text) {
        if (!isIt) return 'they were ' + text;
        if (/^(\S+[aei]vano|erano)(\s|$)/i.test(text)) return text;          // "facevano la lotta"
        if (/^[a-zàèéìòù]+(are|ere|ire|rsi)(\s|$)/i.test(text)) return 'stavano a ' + text; // "limonare"
        return 'stavano ' + text;
    }

    // -> [{ q, text, sentence, by }], sentence = starts a new sentence
    function tell(story) {
        const raw = q => bare(q, story[q].text);
        const a = noDot(raw('chi')), b = noDot(raw('conchi'));
        const quote = s => `«${cap(s.replace(/([^.])\.$/, '$1'))}»`;
        const build = {
            chi: () => cap(a),
            conchi: () => (isIt ? 'con ' : 'with ') + b,
            dove: () => noDot(raw('dove')),
            quando: () => noDot(raw('quando')),
            cosa: () => doing(noDot(raw('cosa'))),
            perche: () => (isIt ? 'perché ' : 'because ') + noDot(raw('perche')),
            disse: () => `${cap(a)} ${isIt ? 'disse' : 'said'}: ${quote(raw('disse'))}`,
            rispose: () => `${cap(b)} ${isIt ? 'rispose' : 'replied'}: ${quote(raw('rispose'))}`,
            gente: () => `${isIt ? 'La gente disse' : 'People said'}: ${quote(raw('gente'))}`,
            finale: () => `${isIt ? 'E alla fine' : 'And in the end'} ${noDot(raw('finale'))}`
        };
        return G.questions.map(q => ({ q, text: build[q](), sentence: ['chi', 'disse', 'rispose', 'gente', 'finale'].includes(q), by: story[q].by }));
    }
    function asText(lines) {
        let out = '';
        lines.forEach(l => {
            if (!out) out = l.text;
            else if (l.sentence) out += '. ' + l.text;
            else out += (l.q === 'conchi' || l.q === 'perche' ? ' ' : ', ') + l.text;
        });
        return out + '.';
    }

    // ===================================================================
    // Voice
    // ===================================================================
    const synth = ('speechSynthesis' in window && 'SpeechSynthesisUtterance' in window) ? window.speechSynthesis : null;
    const voiceSel = $('voice-select');
    let utterances = []; // kept referenced: browsers may drop events of a collected one
    Object.keys(t.voices).forEach(k => { const o = el('option', '', t.voices[k]); o.value = k; voiceSel.appendChild(o); });
    const savedVoice = store.get('sigaretta_voice', 'normal');
    voiceSel.value = t.voices[savedVoice] ? savedVoice : 'normal';
    voiceSel.addEventListener('change', () => store.set('sigaretta_voice', voiceSel.value));
    if (synth) synth.getVoices(); // some browsers only load the list once asked
    function note(msg) { $('voice-note').textContent = msg || ''; $('voice-note').classList.toggle('hidden', !msg); }

    function findVoice() {
        const base = t.speechLang.slice(0, 2);
        const all = synth.getVoices().filter(v => v.lang.toLowerCase().startsWith(base));
        return all.find(v => v.lang.replace('_', '-') === t.speechLang && v.default) || all.find(v => v.lang.replace('_', '-') === t.speechLang) || all[0] || null;
    }
    const readingTime = text => 900 + text.length * 45;

    // Queues the whole story at once. It must run right inside the tap: many phones
    // stay silent for anything spoken later, so chaining line by line is not an option.
    // The events only tell which line is being read; q.at = first line not read yet.
    function queueVoice(texts) {
        const style = VOICES[voiceSel.value], voice = findVoice();
        const q = { at: 0, heard: false, errors: new Set(), rate: style.rate, wake: () => { } };
        const reached = i => { q.heard = true; q.at = Math.max(q.at, i); q.wake(); };
        utterances = texts.map((text, i) => {
            const u = new SpeechSynthesisUtterance(text.replace(/[«»]/g, ''));
            if (voice) u.voice = voice;
            u.lang = voice ? voice.lang.replace('_', '-') : t.speechLang;
            u.rate = style.rate; u.pitch = style.pitch;
            u.onstart = () => reached(i);
            u.onend = () => reached(i + 1);
            u.onerror = () => { q.errors.add(i); q.wake(); };
            return u;
        });
        utterances.forEach(u => synth.speak(u));
        return q;
    }
    // Waits until line i has been read; false if the voice is not working at all
    async function lineRead(q, i, text) {
        const over = () => q.at > i || q.errors.has(i);
        const wait = ms => new Promise(resolve => {
            const timer = setTimeout(resolve, ms);
            q.wake = () => { if (over()) { clearTimeout(timer); resolve(); } };
            q.wake();
        });
        if (!q.heard) {
            await wait(4000);
            if (!q.heard && (q.errors.has(i) || !synth.speaking)) return false;
            // Speaking but without events: go on with an estimate
            if (!q.heard) { await wait(Math.max(0, readingTime(text) / q.rate - 4000)); return true; }
        }
        // The cap only covers a lost event: never cut the voice off
        if (!over()) await wait(6000 + text.length * 160 / q.rate);
        if (q.at <= i && q.errors.has(i)) await sleep(readingTime(text));
        return true;
    }

    // ===================================================================
    // Reading
    // ===================================================================
    let lines = [], run = 0, reading = false;
    const linesBox = $('story-lines'), storyBox = $('story');

    function setReadState(state) { // 'ready' | 'reading' | 'done'
        reading = state === 'reading';
        $('read-title').classList.toggle('hidden', state !== 'ready');
        $('read-btn').classList.toggle('hidden', state !== 'ready');
        $('skip-btn').classList.toggle('hidden', state !== 'reading');
        $('voice-row').classList.toggle('hidden', !synth || state === 'reading');
        $('after').classList.toggle('hidden', state !== 'done');
    }
    function stopReading() { run++; if (synth && (synth.speaking || synth.pending)) synth.cancel(); }

    function openStory(i) {
        stopReading();
        G.story = i;
        lines = tell(G.stories[i]);
        const many = G.stories.length > 1;
        $('read-badge').textContent = many ? fmt(t.storyBadge, { i: i + 1, n: G.stories.length }) : t.readyBadge;
        $('read-title').textContent = t.readyTitle;
        $('next-btn').textContent = i + 1 < G.stories.length ? t.nextStory : t.playAgain;
        $('change-setup').classList.toggle('hidden', i + 1 < G.stories.length);
        linesBox.innerHTML = '';
        setAuthors(false);
        note(synth ? '' : t.noVoice);
        setReadState('ready');
        showScreen('read');
    }
    function setAuthors(on) {
        storyBox.classList.toggle('show-authors', on);
        $('authors-btn').setAttribute('aria-pressed', on);
    }
    function addLine(l) {
        const row = el('div', 'line');
        row.appendChild(el('span', 'q', t.questions[l.q].chip));
        row.appendChild(el('span', 'a', l.text));
        row.appendChild(el('span', 'by', '✍️ ' + l.by));
        linesBox.appendChild(row);
        return row;
    }

    // No await before queueVoice(): it has to run inside the tap
    async function readStory() {
        stopReading();
        const me = run;
        let voice = synth && voiceSel.value !== 'off' ? queueVoice(lines.map(l => l.text)) : null;
        linesBox.innerHTML = '';
        setAuthors(false);
        if (synth) note('');
        setReadState('reading');
        for (let i = 0; i < lines.length; i++) {
            const row = addLine(lines[i]), text = lines[i].text;
            row.classList.add('now');
            row.scrollIntoView({ block: 'center', behavior: 'smooth' });
            if (voice) {
                const ok = await lineRead(voice, i, text);
                if (me !== run) return;
                if (!ok) { voice = null; synth.cancel(); note(t.voiceFailed); }
            }
            if (!voice) await sleep(readingTime(text));
            if (me !== run) return;
            row.classList.remove('now');
        }
        setReadState('done');
    }
    function showAll() {
        stopReading();
        linesBox.innerHTML = '';
        lines.forEach(addLine);
        setReadState('done');
    }

    async function shareStory() {
        const text = `${asText(lines)}\n\n🚬 ${t.gameTitle} · partygamesdrew.com/sigaretta`;
        if (navigator.share) {
            try { await navigator.share({ text }); return; } catch (e) { if (e.name === 'AbortError') return; }
        }
        try {
            await navigator.clipboard.writeText(text);
            $('share-btn').textContent = t.copied;
            setTimeout(() => { $('share-btn').textContent = t.share; }, 1800);
        } catch (e) { /* neither share nor clipboard available */ }
    }

    // ===================================================================
    // Events
    // ===================================================================
    $('start-game').addEventListener('click', startGame);
    $('pass-go').addEventListener('click', () => { renderWrite(); answer.focus(); });
    $('idea-btn').addEventListener('click', giveIdea);
    answer.addEventListener('input', () => { foldBtn.disabled = !answer.value.trim(); });
    answer.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); submitAnswer(); } });
    $('write-form').addEventListener('submit', e => { e.preventDefault(); submitAnswer(); });

    $('read-btn').addEventListener('click', readStory);
    $('again-btn').addEventListener('click', readStory);
    $('skip-btn').addEventListener('click', showAll);
    $('share-btn').addEventListener('click', shareStory);
    $('authors-btn').addEventListener('click', () => setAuthors(!storyBox.classList.contains('show-authors')));
    $('next-btn').addEventListener('click', () => { G.story + 1 < G.stories.length ? openStory(G.story + 1) : (stopReading(), startGame()); });
    $('change-setup').addEventListener('click', () => { stopReading(); showScreen('setup'); });

    // Phone locked or tab changed while reading: back to the rolled-up sheet
    document.addEventListener('visibilitychange', () => { if (document.hidden && reading) openStory(G.story); });
    window.addEventListener('pagehide', stopReading);

    const modal = $('modal');
    const toggleRules = open => {
        modal.classList.toggle('open', open);
        modal.setAttribute('aria-hidden', String(!open));
        (open ? $('rules-close') : $('rules-btn')).focus();
    };
    $('rules-btn').addEventListener('click', () => toggleRules(true));
    $('rules-close').addEventListener('click', () => toggleRules(false));
    modal.addEventListener('click', e => { if (e.target === modal) toggleRules(false); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && modal.classList.contains('open')) toggleRules(false); });
});
