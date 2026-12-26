// Translations for the Drewlength game
const gameTranslations = {
    'it': {
        'pageTitleDesc': "Drewlength - Siete sulla stessa lunghezza d'onda? | DrewGames",
        'home': 'Home',
        'gameTitle': 'Drewlength',
        'gameSubtitle': "Siete sulla stessa lunghezza d'onda?",
        'cardsFile': 'spettri_it.txt',

        'setupTitle': 'Impostazioni del Gioco',
        'modeLabel': 'Modalità:',
        'modeTeams': 'Squadre',
        'modeFfa': 'Tutti contro tutti',
        'teamCountLabel': 'Numero di Squadre:',
        'playerCountLabel': 'Numero di Giocatori:',
        'teams': 'Squadre',
        'players': 'Giocatori',
        'player': 'Giocatore',
        'targetLabel': 'Punti per Vincere:',
        'points': 'punti',
        'lapsLabel': 'Durata:',
        'lap': 'giro (ognuno fa il Sensitivo 1 volta)',
        'laps': 'giri (ognuno fa il Sensitivo {n} volte)',
        'packsLabel': 'Categorie:',
        'packs': { cazzate: '🤪 Cazzate', alcol: '🍺 Alcol e serate', piccante: '🌶️ Piccante 18+', amici: '👯 Noi del gruppo', cibo: '🍕 Cibo', vita: '🫠 Vita vera', vip: '📺 VIP e TV' },
        'errNoPack': 'Scegli almeno una categoria!',
        'errLoad': 'Non riesco a caricare le carte. Controlla la connessione e riprova.',
        'startGame': 'Inizia Gioco',
        'rulesBtn': 'Come si gioca',
        'teamNames': ['I Disagiati', 'Gli Astemi', 'Quelli del Negroni', 'I Senza Speranza'],

        'psychic': 'Sensitivo',
        'introTeams': "Scegliete chi fa il Sensitivo in questo turno e passategli il telefono. Gli altri non devono sbirciare!",
        'introFfa': 'Passate il telefono al Sensitivo. Gli altri non devono sbirciare!',
        'introGo': 'Sono il Sensitivo',
        'introAgain': 'Centro pieno, ma siete ancora sotto: rigiocate!',

        'pClosedTitle': 'Leggi la carta',
        'pClosedSub': 'Assicurati che nessuno guardi, poi scopri il bersaglio.',
        'showTarget': 'Scopri il bersaglio',
        'changeCard': 'Cambia carta',
        'pOpenTitle': 'Dai un indizio',
        'pOpenSub': 'Di\' una cosa che, tra i due estremi, sta proprio dove c\'è il 4. Niente numeri e niente gesti!',
        'cluePlaceholder': 'Scrivi l\'indizio (facoltativo)',
        'coverTarget': 'Copri e passa il telefono',

        'gTeamTitle': 'Tocca a: {name}',
        'gTeamSub': 'Parlatene e trascinate la lancetta. Sensitivo, muto!',
        'gFfaSub': 'Trascina la lancetta dove pensi sia il bersaglio.',
        'lock': 'Blocca la lancetta',
        'moveFirst': 'Muovi la lancetta',

        'cTitle': 'Ora tocca a: {name}',
        'cSub': 'Secondo voi il bersaglio è più a sinistra o più a destra? Se ci prendete, +1.',
        'left': '◀ Sinistra',
        'right': 'Destra ▶',

        'readyTitle': 'Avete puntato tutti',
        'readySub': 'Vediamo chi ci capisce qualcosa.',
        'reveal': 'Rivela il bersaglio',
        'revealing': 'Rullo di tamburi...',

        'resultTitle': 'Risultato',
        'verdicts': {
            4: ['Vi leggete nel pensiero. Fa quasi paura.', 'Centro! Ma vi siete parlati prima?', 'Sposatevi.', 'Un cervello in due, ma funziona.'],
            3: ['A un pelo dal centro!', 'Quasi perfetti. Quasi.', 'Bella lì, ci siete quasi.'],
            2: ['Presi per i capelli.', 'Due punti di pura elemosina.', 'Poteva andare peggio.'],
            0: ['Ma che indizio era?!', 'Zero. Bevete e non parlatene più.', 'Siete su due pianeti diversi.', 'Il Sensitivo va licenziato.', 'Imbarazzante per tutti.']
        },
        'stealYes': 'Lato giusto: +1 per {name}!',
        'stealNo': 'Lato sbagliato: niente punto per {name}.',
        'stealBull': 'Centro pieno: niente punto per {name}.',
        'psychicGain': 'Il Sensitivo prende gli stessi punti del migliore.',
        'next': 'Prossimo turno',
        'toEnd': 'Vai alla classifica',

        'overBadge': 'Vittoria',
        'overBadgeTie': 'Pareggio',
        'overText': 'Lunghezza d\'onda perfetta. Gli altri offrono da bere!',
        'overTextTie': 'Nessuno vuole mollare. Spareggio?',
        'playAgain': 'Gioca di Nuovo',
        'changeSetup': 'Cambia impostazioni',

        'rulesTitle': 'Come si gioca',
        'rulesClose': 'Ho capito',
        'rules': [
            'Ogni carta ha due estremi, per esempio "Alcolico schifoso" e "Alcolico buonissimo".',
            'Il Sensitivo guarda di nascosto dove sta il bersaglio e dà un solo indizio che, secondo lui, sta in quel punto. Bersaglio quasi tutto a sinistra? "Sambuca calda".',
            'Gli altri trascinano la lancetta dove pensano sia il bersaglio.',
            'Più vicini al centro, più punti: 4, 3 o 2. Fuori dagli spicchi, zero.',
            'A squadre: prima di rivelare, la squadra dopo dice se il bersaglio è più a sinistra o più a destra. Se ci prende fa 1 punto, a meno che non sia centro pieno.',
            'Tutti contro tutti: ognuno punta la sua lancetta, e il Sensitivo prende i punti del migliore.'
        ]
    },
    'en': {
        'pageTitleDesc': 'Drewlength - Are you on the same wavelength? | DrewGames',
        'home': 'Home',
        'gameTitle': 'Drewlength',
        'gameSubtitle': 'Are you on the same wavelength?',
        'cardsFile': 'spectrums_en.txt',

        'setupTitle': 'Game Settings',
        'modeLabel': 'Mode:',
        'modeTeams': 'Teams',
        'modeFfa': 'Free for all',
        'teamCountLabel': 'Number of Teams:',
        'playerCountLabel': 'Number of Players:',
        'teams': 'Teams',
        'players': 'Players',
        'player': 'Player',
        'targetLabel': 'Points to Win:',
        'points': 'points',
        'lapsLabel': 'Length:',
        'lap': 'lap (everyone is the Psychic once)',
        'laps': 'laps (everyone is the Psychic {n} times)',
        'packsLabel': 'Categories:',
        'packs': { cazzate: '🤪 Nonsense', alcol: '🍺 Booze & nights out', piccante: '🌶️ Spicy 18+', amici: '👯 Our group', cibo: '🍕 Food', vita: '🫠 Real life', vip: '📺 Celebs & TV' },
        'errNoPack': 'Pick at least one category!',
        'errLoad': "Couldn't load the cards. Check your connection and try again.",
        'startGame': 'Start Game',
        'rulesBtn': 'How to play',
        'teamNames': ['The Misfits', 'The Teetotallers', 'Team Negroni', 'The Hopeless'],

        'psychic': 'Psychic',
        'introTeams': 'Choose who is the Psychic this turn and hand them the phone. No peeking!',
        'introFfa': 'Hand the phone to the Psychic. No peeking!',
        'introGo': "I'm the Psychic",
        'introAgain': "Bullseye, but you're still behind: play again!",

        'pClosedTitle': 'Read the card',
        'pClosedSub': 'Make sure nobody is looking, then uncover the target.',
        'showTarget': 'Uncover the target',
        'changeCard': 'Change card',
        'pOpenTitle': 'Give a clue',
        'pOpenSub': 'Name something that sits between the two ends right where the 4 is. No numbers, no gestures!',
        'cluePlaceholder': 'Type the clue (optional)',
        'coverTarget': 'Cover and pass the phone',

        'gTeamTitle': 'Up now: {name}',
        'gTeamSub': 'Talk it out and drag the needle. Psychic, not a word!',
        'gFfaSub': 'Drag the needle where you think the target is.',
        'lock': 'Lock the needle',
        'moveFirst': 'Move the needle',

        'cTitle': 'Now: {name}',
        'cSub': 'Is the target further left or further right? Get it right for +1.',
        'left': '◀ Left',
        'right': 'Right ▶',

        'readyTitle': 'Everyone is locked in',
        'readySub': "Let's see who has a clue.",
        'reveal': 'Reveal the target',
        'revealing': 'Drum roll...',

        'resultTitle': 'Result',
        'verdicts': {
            4: ['You read minds. Slightly scary.', 'Bullseye! Did you plan this?', 'Get married already.', 'One brain between you, but it works.'],
            3: ['A hair away from the centre!', 'Almost perfect. Almost.', 'Nice one, so close.'],
            2: ['By the skin of your teeth.', 'Two pity points.', 'Could have been worse.'],
            0: ['What kind of clue was that?!', 'Zero. Drink and never speak of it again.', 'You live on different planets.', 'Fire the Psychic.', 'Embarrassing for everyone.']
        },
        'stealYes': '{name} got it right: +1!',
        'stealNo': '{name} picked the wrong side. No point.',
        'stealBull': 'Bullseye: no point for {name}.',
        'psychicGain': 'The Psychic scores the same as the best guesser.',
        'next': 'Next turn',
        'toEnd': 'Final standings',

        'overBadge': 'Winner',
        'overBadgeTie': "It's a tie",
        'overText': 'Perfect wavelength. Everyone else buys the drinks!',
        'overTextTie': 'Nobody gives up. Tie-breaker?',
        'playAgain': 'Play Again',
        'changeSetup': 'Change settings',

        'rulesTitle': 'How to play',
        'rulesClose': 'Got it',
        'rules': [
            'Every card has two ends, for example "Disgusting drink" and "Delicious drink".',
            'The Psychic secretly looks at the target and gives a single clue that belongs in that spot. Target almost all the way left? "Warm sambuca".',
            'Everyone else drags the needle where they think the target is.',
            'The closer to the centre, the more points: 4, 3 or 2. Outside the wedges, zero.',
            'Teams: before the reveal, the next team says whether the target is further left or right. If they are right they score 1, unless it is a bullseye.',
            'Free for all: everyone sets their own needle, and the Psychic scores the same as the best guesser.'
        ]
    }
};

function getGameTranslations() {
    const lang = (typeof getUserLanguage === 'function') ? getUserLanguage() : 'it';
    return gameTranslations[lang] || gameTranslations['en'];
}

function applyGameTranslations() {
    const t = getGameTranslations();
    document.title = t.pageTitleDesc;
    document.documentElement.lang = (typeof getUserLanguage === 'function') ? getUserLanguage() : 'it';

    const languageToggle = document.getElementById('languageToggle');
    if (languageToggle) languageToggle.style.display = 'none';

    const set = (id, value) => { const el = document.getElementById(id); if (el) el.textContent = value; };
    ['gameTitle', 'gameSubtitle', 'setupTitle', 'modeLabel', 'modeTeams', 'modeFfa', 'packsLabel'].forEach(k => set(k, t[k]));
    set('homeText', t.home);
    set('start-game', t.startGame);
    set('rules-btn', t.rulesBtn);
    set('intro-go', t.introGo);
    set('play-again', t.playAgain);
    set('change-setup', t.changeSetup);
    set('rules-title', t.rulesTitle);
    set('rules-close', t.rulesClose);
    const list = document.getElementById('rules-list');
    list.innerHTML = '';
    t.rules.forEach(r => { const li = document.createElement('li'); li.textContent = r; list.appendChild(li); });
}

document.addEventListener('DOMContentLoaded', applyGameTranslations);
