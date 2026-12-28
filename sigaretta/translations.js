// Translations for Sigaretta (Consequences).
// questions: q = what the writer reads, pre = fixed start shown next to the input,
// ph = placeholder, ideas = suggestions for whoever is out of inspiration.
const gameTranslations = {
    'it': {
        'pageTitleDesc': 'Sigaretta - Chi? Con chi? Dove? Il gioco delle storie assurde | DrewGames',
        'speechLang': 'it-IT',
        'home': 'Home',
        'gameTitle': 'Sigaretta',
        'gameSubtitle': 'Chi? Con chi? Dove? E poi si legge.',

        'setupTitle': 'Impostazioni del Gioco',
        'countLabel': 'Numero di Giocatori:',
        'players': 'Giocatori',
        'player': 'Giocatore',
        'modeLabel': 'Modalità:',
        'modeSingle': 'Una storia sola',
        'modeSheets': 'Un foglietto a testa',
        'hintSingle': 'Una domanda a testa e si passa il telefono. {q} domande, una storia.',
        'hintSheets': 'Il telefono fa un giro solo: ognuno risponde a tutte le {q} domande, ma ogni risposta finisce in una storia diversa. Alla fine avete {n} storie.',
        'questionsLabel': 'Domande:',
        'errQuestions': 'Scegli almeno 4 domande!',
        'startGame': 'Inizia Gioco',
        'rulesBtn': 'Come si gioca',

        'passBadge': 'Passa il telefono a',
        'passText': 'Rispondi a {q} domande di fila. Finiranno tutte in storie diverse, quindi non cercare di dargli un senso!',
        'passGo': 'Sono io, vai!',
        'turnOf': 'Tocca a',
        'progress': 'Domanda {i} di {n}',
        'secret': 'Non far vedere agli altri cosa scrivi!',
        'idea': '🎲 Dammi un\'idea',
        'fold': 'Piega e passa',
        'foldNext': 'Piega e continua',
        'foldLast': 'Piega e arrotola',

        'readyBadge': 'Sigaretta pronta',
        'storyBadge': 'Storia {i} di {n}',
        'readyTitle': 'Come la leggiamo?',
        'read': '📜 Pezzo per pezzo',
        'skip': 'Mostra tutto',
        'voiceLabel': 'Voce:',
        'voices': { normal: '🔊 Normale', helium: '🐿️ Elio', demon: '😈 Demone', drunk: '🥴 Ubriaca', off: '🔇 Senza voce' },
        'speedLabel': 'Velocità',
        'speeds': { slow: '🐢 Lenta', normal: '🚶 Media', fast: '🐇 Veloce' },
        'noVoice': 'Su questo browser la lettura vocale non c\'è: leggete voi, magari con la voce drammatica.',
        'voiceFailed': 'La voce non è partita: tocca a voi leggere!',
        'again': '🔁 Rileggi',
        'authors': '🕵️ Chi ha scritto cosa?',
        'share': '📤 Condividi',
        'copied': '✅ Copiata!',
        'aiMake': '✨ Storia dell\'IA',
        'aiAgain': '✨ Scrivine un\'altra',
        'aiBusy': '✨ L\'IA sta scrivendo...',
        'aiTitle': '✨ La versione dell\'IA',
        'aiRead': '🔊 Leggi ad alta voce',
        'aiStop': '⏹ Ferma la voce',
        'aiNote': 'Le risposte vengono inviate a un\'IA esterna (Pollinations).',
        'aiLimit': 'Storie gratis finite per oggi su questa rete: riprovate domani o cambiate connessione.',
        'aiError': 'L\'IA non risponde. Riprovate tra poco!',
        'aiRefused': 'L\'IA si è scandalizzata e non vuole scriverla. Riprovate, o tenetevi la vostra!',
        'aiPrompt': 'Sei un comico italiano che racconta storielle a una festa tra amici. Ricevi le risposte scritte a caso da persone diverse al gioco della sigaretta (chi, con chi, dove...). Trasformale in un\'unica storiella breve, scorrevole e divertente, in italiano corretto e parlato: da 5 a 7 frasi, massimo 110 parole. Usa tutti gli elementi, lascia i nomi e le battute come sono e inventa solo i collegamenti che servono perché la storia abbia un filo logico. Chiudi con il finale che ti viene dato. L\'umorismo sfacciato, volgare e demenziale va benissimo. Se una risposta ha errori di scrittura, correggila; se è troppo pesante, non fermarti: rendila più leggera con ironia e continua la storia. Rispondi solo con la storiella: niente titolo, elenchi, emoji, asterischi o commenti.',
        'nextStory': 'Prossima storia',
        'playAgain': 'Gioca ancora',
        'changeSetup': 'Cambia impostazioni',

        'rulesTitle': 'Come si gioca',
        'rulesClose': 'Ho capito',
        'rules': [
            'A turno rispondete a una domanda: chi? con chi? dove? e così via.',
            'Nessuno vede le risposte degli altri: scrivi, pieghi e passi il telefono.',
            'Le parole già stampate davanti alla casella ("con...", "stavano...") fanno parte della frase: continuate da lì.',
            'Alla fine scegliete: la storia letta pezzo per pezzo, o riscritta dall\'IA in una storiella vera.',
            'Con "Un foglietto a testa" il telefono gira una volta sola e vengono fuori tante storie quanti siete.',
            'Non si vince niente: chi ride per primo beve.'
        ],

        'questions': {
            chi: { chip: 'Chi?', q: 'Chi?', pre: '', ph: 'es. il prof di matematica', ideas: ['Un carabiniere in borghese', 'Mia nonna', 'Il cugino di Gigi D\'Alessio', 'Un pensionato di Rovigo', 'Il parroco', 'Un influencer fallito', 'Il barista sotto casa', 'Un piccione', 'Alberto Angela', 'L\'amministratore di condominio', 'Un personal trainer', 'Quello che non paga mai'] },
            conchi: { chip: 'Con chi?', q: 'Con chi?', pre: 'con...', ph: 'es. la sua ex', ideas: ['un nano da giardino', 'la suocera', 'tutta la curva sud', 'il suo commercialista', 'una badante moldava', 'tre alpini ubriachi', 'il Papa', 'un cinghiale', 'l\'ex del suo migliore amico', 'il gatto del vicino', 'Maria De Filippi', 'un testimone di Geova'] },
            dove: { chip: 'Dove?', q: 'Dove?', pre: '', ph: 'es. in un autogrill', ideas: ['in un autogrill sulla A1', 'nel bagno del treno', 'al reparto surgelati', 'sul tetto del municipio', 'in confessionale', 'dietro un cassonetto', 'alla sagra della porchetta', 'in sala d\'attesa dal dentista', 'nel letto dei suoi', 'in un ascensore bloccato', 'all\'IKEA, zona materassi', 'in fila alle Poste'] },
            quando: { chip: 'Quando?', q: 'Quando?', pre: '', ph: 'es. alle 4 di notte', ideas: ['alle 4 di notte', 'il giorno della laurea', 'durante la messa di Natale', 'a Ferragosto', 'subito dopo il quinto spritz', 'nel 1997', 'durante un funerale', 'mentre tutti dormivano', 'in pausa pranzo', 'la notte prima degli esami', 'durante la finale dei Mondiali', 'ogni martedì'] },
            cosa: { chip: 'Cosa facevano?', q: 'Cosa stavano facendo?', pre: 'stavano...', ph: 'es. ballando la macarena', ideas: ['ballando la macarena nudi', 'rubando un tagliaerba', 'litigando per un kebab', 'facendo un massaggio ai piedi', 'cercando di vendere un rene', 'girando un TikTok', 'nascondendo un cadavere', 'leccando un palo', 'mangiando la pasta con le mani', 'aprendo un OnlyFans', 'giocando a strip burraco', 'facendo karaoke di Tiziano Ferro'] },
            perche: { chip: 'Perché?', q: 'Perché?', pre: 'perché...', ph: 'es. avevano perso una scommessa', ideas: ['avevano perso una scommessa', 'era finita la birra', 'glielo aveva detto l\'oroscopo', 'il medico glielo aveva prescritto', 'dovevano pagare il mutuo', 'si erano sbagliati di citofono', 'lo fanno tutti a Bergamo', 'nessuno li aveva mai amati', 'volevano finire al telegiornale', 'faceva troppo caldo', 'l\'avevano visto in un film', 'era venerdì'] },
            disse: { chip: 'Cosa disse?', q: 'Cosa ha detto il primo?', pre: 'disse:', ph: 'es. tranquillo, l\'ho già fatto', ideas: ['Tranquillo, l\'ho già fatto mille volte', 'Senti anche tu questa puzza?', 'Non dirlo a mia madre', 'Tieni, reggimi la birra', 'Accettate Satispay?', 'Giuro che di solito è più grande', 'Ho sempre sognato questo momento', 'Ma tu non eri morto?', 'Mi si è incastrato', 'Facciamo finta di niente', 'Chiamate un prete', 'Ti amo, credo'] },
            rispose: { chip: 'Cosa rispose?', q: 'Cosa ha risposto l\'altro?', pre: 'rispose:', ph: 'es. fai pure, tanto pago io', ideas: ['Fai pure, tanto pago io', 'Ne parliamo davanti al mio avvocato', 'Hai le mani freddissime', 'Shalla', 'Io però sono celiaco', 'Lo sapevo, me l\'aveva detto tua sorella', 'Ancora? Ma sono le tre', 'Mettici più olio', 'Va bene, ma niente foto', 'Bella domanda. Prossima?', 'Se lo dici tu, dottore', 'A me lo dici adesso?'] },
            gente: { chip: 'La gente?', q: 'Cosa ha detto la gente?', pre: 'la gente disse:', ph: 'es. ai miei tempi non succedeva', ideas: ['Ai miei tempi non succedeva', 'Prendetevi una stanza!', 'Ancora loro?', 'Speriamo che ci scappi il morto', 'Bis! Bis! Bis!', 'E noi paghiamo', 'Si vede che si amano', 'Qualcuno chiami Barbara D\'Urso', 'Io li avevo votati', 'Belli, eh, ma non ci vivrei', 'Che schifo. Posso unirmi?', 'Sono ragazzi'] },
            finale: { chip: 'Come finì?', q: 'Com\'è andata a finire?', pre: 'alla fine...', ph: 'es. si sono sposati a Las Vegas', ideas: ['si sono sposati a Las Vegas', 'è arrivata la Finanza', 'sono ancora incastrati lì', 'hanno aperto un agriturismo', 'uno dei due è rimasto incinto', 'li hanno bannati da tutti gli autogrill', 'hanno vomitato sul prete', 'si sono svegliati a Tirana', 'ha pagato tutto la nonna', 'non se n\'è accorto nessuno', 'sono finiti a Forum', 'hanno dato la colpa al cane'] }
        }
    },

    'en': {
        'pageTitleDesc': 'Consequences - Who? With who? Where? The absurd story game | DrewGames',
        'speechLang': 'en-GB',
        'home': 'Home',
        'gameTitle': 'Consequences',
        'gameSubtitle': 'Who? With who? Where? Then read it out.',

        'setupTitle': 'Game Setup',
        'countLabel': 'Number of Players:',
        'players': 'Players',
        'player': 'Player',
        'modeLabel': 'Mode:',
        'modeSingle': 'One single story',
        'modeSheets': 'A sheet each',
        'hintSingle': 'One question each, then pass the phone. {q} questions, one story.',
        'hintSheets': 'The phone goes round once: everyone answers all {q} questions, but each answer lands in a different story. You end up with {n} stories.',
        'questionsLabel': 'Questions:',
        'errQuestions': 'Pick at least 4 questions!',
        'startGame': 'Start Game',
        'rulesBtn': 'How to play',

        'passBadge': 'Pass the phone to',
        'passText': 'Answer {q} questions in a row. They all end up in different stories, so don\'t try to make sense!',
        'passGo': 'That\'s me, go!',
        'turnOf': 'It\'s the turn of',
        'progress': 'Question {i} of {n}',
        'secret': 'Don\'t let the others see what you write!',
        'idea': '🎲 Give me an idea',
        'fold': 'Fold and pass',
        'foldNext': 'Fold and carry on',
        'foldLast': 'Fold and roll it up',

        'readyBadge': 'Story ready',
        'storyBadge': 'Story {i} of {n}',
        'readyTitle': 'How shall we read it?',
        'read': '📜 Piece by piece',
        'skip': 'Show everything',
        'voiceLabel': 'Voice:',
        'voices': { normal: '🔊 Normal', helium: '🐿️ Helium', demon: '😈 Demon', drunk: '🥴 Drunk', off: '🔇 No voice' },
        'speedLabel': 'Speed',
        'speeds': { slow: '🐢 Slow', normal: '🚶 Medium', fast: '🐇 Fast' },
        'noVoice': 'This browser can\'t read aloud: do it yourselves, ideally in a dramatic voice.',
        'voiceFailed': 'The voice didn\'t start: you\'ll have to read it yourselves!',
        'again': '🔁 Read again',
        'authors': '🕵️ Who wrote what?',
        'share': '📤 Share',
        'copied': '✅ Copied!',
        'aiMake': '✨ AI story',
        'aiAgain': '✨ Write another one',
        'aiBusy': '✨ The AI is writing...',
        'aiTitle': '✨ The AI version',
        'aiRead': '🔊 Read aloud',
        'aiStop': '⏹ Stop the voice',
        'aiNote': 'Your answers are sent to an external AI (Pollinations).',
        'aiLimit': 'No free stories left today on this network: try tomorrow or switch connection.',
        'aiError': 'The AI is not answering. Try again in a moment!',
        'aiRefused': 'The AI is shocked and refuses to write it. Try again, or keep yours!',
        'aiPrompt': 'You are a comedian telling short stories at a party with friends. You receive answers written at random by different people in the game Consequences (who, with who, where...). Turn them into one short, flowing, funny story in natural spoken English: 5 to 7 sentences, 110 words at most. Use every element, keep names and quotes as they are and only invent the links needed for the story to make sense. Close with the ending you are given. Cheeky, crude and silly humour is fine. If an answer has spelling mistakes, fix them; if it goes too far, don\'t stop: tone it down with irony and carry on with the story. Reply with the story only: no title, lists, emojis, asterisks or comments.',
        'nextStory': 'Next story',
        'playAgain': 'Play again',
        'changeSetup': 'Change setup',

        'rulesTitle': 'How to play',
        'rulesClose': 'Got it',
        'rules': [
            'Take turns answering a question: who? with who? where? and so on.',
            'Nobody sees the other answers: write, fold and pass the phone.',
            'The words already printed before the box ("with...", "they were...") are part of the sentence: carry on from there.',
            'At the end you choose: the story read piece by piece, or rewritten by the AI into a proper tale.',
            'With "A sheet each" the phone goes round just once and you get as many stories as there are players.',
            'There is nothing to win: first to laugh drinks.'
        ],

        'questions': {
            chi: { chip: 'Who?', q: 'Who?', pre: '', ph: 'e.g. the maths teacher', ideas: ['An undercover cop', 'My grandma', 'A retired plumber', 'The vicar', 'A failed influencer', 'A very angry pigeon', 'David Attenborough', 'The landlord', 'A personal trainer', 'The one who never pays', 'A magician', 'Your favourite barista'] },
            conchi: { chip: 'With who?', q: 'With who?', pre: 'with...', ph: 'e.g. their ex', ideas: ['a garden gnome', 'the mother-in-law', 'an entire football crowd', 'their accountant', 'three drunk Vikings', 'the Pope', 'a wild boar', 'their best friend\'s ex', 'next door\'s cat', 'Gordon Ramsay', 'a door-to-door salesman', 'a mannequin'] },
            dove: { chip: 'Where?', q: 'Where?', pre: '', ph: 'e.g. in a petrol station', ideas: ['in a motorway service station', 'in the train toilet', 'in the frozen food aisle', 'on the town hall roof', 'in a confession booth', 'behind a skip', 'at a sausage festival', 'in the dentist\'s waiting room', 'in their parents\' bed', 'in a broken lift', 'at IKEA, mattress section', 'in the post office queue'] },
            quando: { chip: 'When?', q: 'When?', pre: '', ph: 'e.g. at 4 in the morning', ideas: ['at 4 in the morning', 'on graduation day', 'during midnight mass', 'right after the fifth pint', 'in 1997', 'in the middle of a funeral', 'while everyone was asleep', 'on their lunch break', 'the night before the exam', 'during the World Cup final', 'every Tuesday', 'on Christmas Eve'] },
            cosa: { chip: 'Doing what?', q: 'What were they doing?', pre: 'they were...', ph: 'e.g. dancing the macarena', ideas: ['dancing the macarena naked', 'stealing a lawnmower', 'fighting over a kebab', 'giving each other foot massages', 'trying to sell a kidney', 'filming a TikTok', 'hiding a body', 'licking a lamp post', 'eating spaghetti with their hands', 'starting an OnlyFans', 'playing strip Scrabble', 'singing ABBA karaoke'] },
            perche: { chip: 'Why?', q: 'Why?', pre: 'because...', ph: 'e.g. they had lost a bet', ideas: ['they had lost a bet', 'the beer had run out', 'their horoscope said so', 'the doctor had prescribed it', 'they had a mortgage to pay', 'they had rung the wrong doorbell', 'nobody had ever loved them', 'they wanted to be on the news', 'it was too hot', 'they had seen it in a film', 'it was Friday', 'the voices told them to'] },
            disse: { chip: 'What was said?', q: 'What did the first one say?', pre: 'said:', ph: 'e.g. relax, I\'ve done this before', ideas: ['Relax, I\'ve done this a thousand times', 'Can you smell that too?', 'Don\'t tell my mum', 'Here, hold my beer', 'Do you take card?', 'It\'s usually bigger, I swear', 'I\'ve always dreamt of this moment', 'Weren\'t you dead?', 'It\'s stuck', 'Let\'s pretend nothing happened', 'Somebody call a priest', 'I love you, I think'] },
            rispose: { chip: 'The reply?', q: 'What did the other one reply?', pre: 'replied:', ph: 'e.g. go ahead, I\'m paying', ideas: ['Go ahead, I\'m paying', 'Talk to my lawyer', 'Your hands are freezing', 'No worries', 'I\'m gluten free though', 'I knew it, your sister told me', 'Again? It\'s three in the morning', 'Use more oil', 'Fine, but no photos', 'Good question. Next?', 'If you say so, doctor', 'And you tell me now?'] },
            gente: { chip: 'The people?', q: 'What did people say?', pre: 'people said:', ph: 'e.g. not in my day', ideas: ['Not in my day', 'Get a room!', 'Them again?', 'Encore! Encore!', 'And we pay taxes for this', 'You can tell they\'re in love', 'I voted for them', 'Nice, but I wouldn\'t live there', 'Disgusting. Can I join?', 'Kids will be kids', 'Has anyone got popcorn?', 'I\'m calling the council'] },
            finale: { chip: 'The ending?', q: 'How did it end?', pre: 'in the end...', ph: 'e.g. they got married in Vegas', ideas: ['they got married in Vegas', 'the tax office turned up', 'they are still stuck there', 'they opened a bed and breakfast', 'one of them got pregnant', 'they got banned from every service station', 'they threw up on the priest', 'they woke up in Albania', 'grandma paid for everything', 'nobody noticed', 'they ended up on daytime TV', 'they blamed the dog'] }
        }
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
    ['gameTitle', 'gameSubtitle', 'setupTitle', 'countLabel', 'modeLabel', 'modeSingle', 'modeSheets', 'questionsLabel', 'voiceLabel'].forEach(k => set(k, t[k]));
    const speed = document.getElementById('speed-select');
    if (speed) speed.setAttribute('aria-label', t.speedLabel);
    set('homeText', t.home);
    set('start-game', t.startGame);
    set('rules-btn', t.rulesBtn);
    set('pass-badge', t.passBadge);
    set('pass-go', t.passGo);
    set('turn-label', t.turnOf);
    set('secret', t.secret);
    set('idea-btn', t.idea);
    set('read-btn', t.read);
    set('skip-btn', t.skip);
    set('again-btn', t.again);
    set('authors-btn', t.authors);
    set('share-btn', t.share);
    set('ai-title', t.aiTitle);
    set('change-setup', t.changeSetup);
    set('rules-title', t.rulesTitle);
    set('rules-close', t.rulesClose);
    const list = document.getElementById('rules-list');
    list.innerHTML = '';
    t.rules.forEach(r => { const li = document.createElement('li'); li.textContent = r; list.appendChild(li); });
}

document.addEventListener('DOMContentLoaded', applyGameTranslations);
