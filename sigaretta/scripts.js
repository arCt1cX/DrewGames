document.addEventListener('DOMContentLoaded', () => {
    // ===================================================================
    // Config
    // ===================================================================
    const QUESTIONS = ['chi', 'conchi', 'dove', 'quando', 'cosa', 'perche', 'disse', 'rispose', 'gente', 'finale'];
    const LOCKED = ['chi', 'conchi']; // every other piece of the story refers to them
    const MIN_QUESTIONS = 4;
    const MIN_PLAYERS = 2, MAX_PLAYERS = 12;
    const VOICES = {
        normal: { rate: .8, pitch: 1 },
        helium: { rate: .95, pitch: 2 },
        demon: { rate: .65, pitch: .1 },
        drunk: { rate: .5, pitch: .8 }
    };
    const SPEEDS = { slow: .75, normal: 1, fast: 1.3 };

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
            names, sheets, questions, queue, step: 0, story: 0, ideas: {}, ai: [],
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
        conchi: /^(con|cn|insieme a)\s+/i,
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
    let utterance = null; // kept referenced: browsers may drop events of a collected one
    Object.keys(t.voices).forEach(k => { const o = el('option', '', t.voices[k]); o.value = k; voiceSel.appendChild(o); });
    const savedVoice = store.get('sigaretta_voice', 'normal');
    voiceSel.value = t.voices[savedVoice] ? savedVoice : 'normal';
    voiceSel.addEventListener('change', () => store.set('sigaretta_voice', voiceSel.value));
    const speedSel = $('speed-select');
    Object.keys(SPEEDS).forEach(k => { const o = el('option', '', t.speeds[k]); o.value = k; speedSel.appendChild(o); });
    const savedSpeed = store.get('sigaretta_speed', 'normal');
    speedSel.value = SPEEDS[savedSpeed] ? savedSpeed : 'normal';
    speedSel.addEventListener('change', () => store.set('sigaretta_speed', speedSel.value));
    if (synth) synth.getVoices(); // some browsers only load the list once asked
    function note(msg) { $('voice-note').textContent = msg || ''; $('voice-note').classList.toggle('hidden', !msg); }

    function findVoice() {
        const base = t.speechLang.slice(0, 2);
        const all = synth.getVoices().filter(v => v.lang.toLowerCase().startsWith(base))
            .sort((a, b) => (b.localService === true) - (a.localService === true)); // online voices stop after ~15 seconds
        return all.find(v => v.lang.replace('_', '-') === t.speechLang && v.default) || all.find(v => v.lang.replace('_', '-') === t.speechLang) || all[0] || null;
    }
    const readingTime = text => 900 + text.length * 45;

    // Speaks everything as ONE utterance, right inside the tap: several phones only ever
    // play the first one, so neither chaining nor queueing separate lines is reliable.
    // q.pos() tells roughly which character is being read.
    function speak(text) {
        const style = VOICES[voiceSel.value], voice = findVoice(), rate = style.rate * SPEEDS[speedSel.value];
        const q = { heard: false, ended: false, failed: false, begun: Date.now() };
        let marks = 0, mark = 0, spoke = false;
        const u = utterance = new SpeechSynthesisUtterance(text.replace(/[«»]/g, ''));
        if (voice) u.voice = voice;
        u.lang = voice ? voice.lang.replace('_', '-') : t.speechLang;
        u.rate = rate; u.pitch = style.pitch;
        const hear = () => { if (!q.heard) { q.heard = true; q.begun = Date.now(); } };
        u.onstart = hear;
        u.onboundary = e => { hear(); marks++; mark = Math.max(mark, e.charIndex || 0); };
        u.onend = () => { q.ended = true; };
        u.onerror = () => { q.failed = true; };
        const elapsed = () => Date.now() - q.begun;
        const cap = 15000 + text.length * 200 / rate; // only covers a lost "end" event
        // Word events when the phone sends them, otherwise an estimate from the clock
        q.pos = () => marks > 2 ? mark : elapsed() / 1000 * 13 * rate;
        // No events at all: trust the engine's own "speaking" flag
        const silentEnd = () => { if (synth.speaking) spoke = true; return !q.heard && spoke && !synth.speaking; };
        q.over = () => q.ended || silentEnd() || elapsed() > cap || (q.pos() > text.length * 1.3 && !synth.speaking);
        q.dead = () => (q.failed && !q.heard) || (!q.heard && !spoke && !q.ended && !synth.speaking && elapsed() > 4000);
        synth.speak(u);
        return q;
    }

    // ===================================================================
    // Reading
    // ===================================================================
    const voiceOn = () => !!synth && voiceSel.value !== 'off';
    let lines = [], run = 0, reading = false;
    const linesBox = $('story-lines'), storyBox = $('story');

    let state = 'ready';

    // 'ready' = choose how to read it, 'reading' / 'done' = piece by piece, 'ai' = the AI version
    function setReadState(next, error) {
        state = next;
        reading = state === 'reading';
        const show = (id, on) => $(id).classList.toggle('hidden', !on);
        show('read-title', state === 'ready');
        show('story', state !== 'ai');
        show('ai-box', state === 'ai');
        show('voice-row', synth && !reading);
        show('read-btn', state === 'ready' || state === 'ai');
        show('ai-btn', !reading);
        show('ai-note', !reading);
        show('skip-btn', reading);
        show('after', state === 'done' || state === 'ai');
        show('again-btn', state === 'done');
        show('authors-btn', state === 'done');
        renderAi(error);
    }
    function stopReading() { run++; if (synth && (synth.speaking || synth.pending)) synth.cancel(); }

    function openStory(i) {
        stopReading();
        dropAiCall();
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

    // No await before speak(): it has to run inside the tap
    async function readStory() {
        stopReading();
        dropAiCall();
        const me = run;
        // ends[i] = where line i finishes inside the spoken text
        const ends = [];
        let full = '';
        lines.forEach(l => {
            // Every piece is spoken as its own sentence: that is what makes the voice pause
            full += cap(l.text.replace(/[«»]/g, ''));
            full += /[.!?]$/.test(full) ? ' ' : '. ';
            ends.push(full.length);
        });
        let voice = voiceOn() ? speak(full) : null;
        linesBox.innerHTML = '';
        setAuthors(false);
        if (synth) note('');
        setReadState('reading');
        for (let i = 0; i < lines.length; i++) {
            const row = addLine(lines[i]), last = i === lines.length - 1;
            row.classList.add('now');
            row.scrollIntoView({ block: 'center', behavior: 'smooth' });
            await sleep(250);
            while (voice && me === run && !voice.over() && (last || voice.pos() < ends[i])) {
                if (voice.dead()) { voice = null; note(t.voiceFailed); }
                else if (voice.failed) voice = null;
                else await sleep(80);
            }
            if (me !== run) return;
            if (!voice) await sleep(readingTime(lines[i].text));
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

    // ===================================================================
    // The AI version: Pollinations' free tier, no key (100 replies a day per network)
    // ===================================================================
    const AI_URL = 'https://text.pollinations.ai/openai';
    const REFUSAL = /^(mi dispiace|mi spiace|scusa|spiacente|non posso|i'?m sorry|sorry|i can(no|')?t|i can’t)[\s,.;:]/i;
    let aiCall = null, aiVoice = 0;

    function cleanAi(text) {
        return String(text || '')
            .replace(/<think>[\s\S]*?<\/think>/gi, '')
            .replace(/\n\s*(-{3,}|\*{3,})[\s\S]*pollinations[\s\S]*$/i, '') // the free tier may append an ad
            .replace(/[*_#`]+/g, '')
            .replace(/\s+/g, ' ')
            .trim();
    }
    function renderAi(error) {
        const text = G.ai[G.story], busy = !!aiCall;
        aiVoice++;
        $('ai-text').textContent = text || '';
        $('ai-read').textContent = t.aiRead;
        $('ai-read').classList.toggle('hidden', !synth);
        $('ai-btn').textContent = busy ? t.aiBusy : state === 'ai' ? t.aiAgain : t.aiMake;
        $('ai-btn').disabled = busy;
        $('ai-btn').classList.toggle('busy', busy);
        $('ai-note').textContent = error || t.aiNote;
        $('ai-note').classList.toggle('error', !!error);
    }
    function dropAiCall() { if (aiCall) { aiCall.abort(); aiCall = null; } }

    async function makeAiStory() {
        stopReading();
        dropAiCall();
        const call = aiCall = new AbortController(), game = G, index = G.story;
        const timer = setTimeout(() => call.abort(), 45000);
        renderAi();
        let error = '';
        try {
            const res = await fetch(AI_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                signal: call.signal,
                body: JSON.stringify({
                    model: 'openai',
                    private: true, // keep it out of the service's public feed
                    seed: Math.floor(Math.random() * 1e6),
                    messages: [
                        { role: 'system', content: t.aiPrompt },
                        { role: 'user', content: lines.map(l => `${t.questions[l.q].chip} ${l.text}`).join('\n') }
                    ]
                })
            });
            if (!res.ok) throw new Error(res.status === 402 || res.status === 429 ? 'limit' : res.status === 400 ? 'refused' : 'HTTP ' + res.status);
            const body = await res.text();
            let story = body;
            try { story = JSON.parse(body).choices[0].message.content; } catch (e) { if (/^\s*[{[<]/.test(body)) throw e; }
            story = cleanAi(story);
            if (REFUSAL.test(story)) throw new Error('refused');
            if (story.length < 40) throw new Error('empty');
            game.ai[index] = story;
        } catch (e) {
            error = { limit: t.aiLimit, refused: t.aiRefused }[e.message] || t.aiError;
        }
        clearTimeout(timer);
        if (aiCall !== call) return; // the players moved on
        aiCall = null;
        if (error) renderAi(error);
        else openAi();
    }
    function openAi() {
        stopReading();
        note(synth ? '' : t.noVoice);
        setReadState('ai');
        window.scrollTo(0, 0);
    }
    async function readAi() {
        const wasReading = $('ai-read').textContent === t.aiStop;
        stopReading();
        renderAi();
        if (wasReading) return;
        if (voiceSel.value === 'off') voiceSel.value = 'normal';
        const me = aiVoice, q = speak(G.ai[G.story]);
        $('ai-read').textContent = t.aiStop;
        while (me === aiVoice && !q.over() && !q.failed && !q.dead()) await sleep(150);
        if (me !== aiVoice) return;
        renderAi(q.dead() ? t.voiceFailed : '');
    }

    async function shareStory() {
        const text = `${state === 'ai' ? G.ai[G.story] : asText(lines)}\n\n🚬 ${t.gameTitle} · partygamesdrew.com/sigaretta`;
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
    $('next-btn').addEventListener('click', () => { G.story + 1 < G.stories.length ? openStory(G.story + 1) : (stopReading(), dropAiCall(), startGame()); });
    $('change-setup').addEventListener('click', () => { stopReading(); dropAiCall(); showScreen('setup'); });
    $('ai-btn').addEventListener('click', () => { state !== 'ai' && G.ai[G.story] ? openAi() : makeAiStory(); });
    $('ai-read').addEventListener('click', readAi);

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
