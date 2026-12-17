// Idiomas de la parte de invitados: español, inglés, portugués e italiano.
// El idioma se guarda en el móvil; la primera vez se coge el del dispositivo (si es uno de estos).

export const LANGS = [
  ['es', 'Español'], ['en', 'English'], ['pt', 'Português'], ['it', 'Italiano'],
];

// Banderas en SVG (los emojis de bandera no se ven en Windows).
let fid = 0;
export function flag(code) {
  const box = 'class="flag" viewBox="0 0 30 20" preserveAspectRatio="none" aria-hidden="true"';
  switch (code) {
    case 'es': return `<svg ${box}><rect width="30" height="20" fill="#AA151B"/><rect y="5" width="30" height="10" fill="#F1BF00"/></svg>`;
    case 'it': return `<svg ${box}><rect width="10" height="20" fill="#009246"/><rect x="10" width="10" height="20" fill="#fff"/><rect x="20" width="10" height="20" fill="#CE2B37"/></svg>`;
    case 'pt': return `<svg ${box}><rect width="30" height="20" fill="#FF0000"/><rect width="12" height="20" fill="#006600"/>
      <circle cx="12" cy="10" r="4.2" fill="#FFE000"/><rect x="10.2" y="7.6" width="3.6" height="4.6" rx=".9" fill="#fff" stroke="#D00" stroke-width=".9"/></svg>`;
    case 'en': {
      const id = 'uk' + (fid++);
      return `<svg class="flag" viewBox="0 0 60 40" preserveAspectRatio="none" aria-hidden="true">
        <clipPath id="${id}"><path d="M30,20 h30 v20 z v20 h-30 z h-30 v-20 z v-20 h30 z"/></clipPath>
        <rect width="60" height="40" fill="#012169"/>
        <path d="M0,0 L60,40 M60,0 L0,40" stroke="#fff" stroke-width="8"/>
        <path d="M0,0 L60,40 M60,0 L0,40" clip-path="url(#${id})" stroke="#C8102E" stroke-width="5"/>
        <path d="M30,0 v40 M0,20 h60" stroke="#fff" stroke-width="12"/>
        <path d="M30,0 v40 M0,20 h60" stroke="#C8102E" stroke-width="7"/></svg>`;
    }
  }
  return '';
}

const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;

const T = {
  es: {
    lang: 'Idioma', toDark: 'Cambiar a modo oscuro', toLight: 'Cambiar a modo claro',
    sub: 'Elige la tuya o vota cuál quieres que salga', tabQueue: 'Lista y votos', tabPick: 'Elegir canción',
    search: '🔎 Busca canción o artista', other: '✍️ ¿No está la tuya? Escríbela',
    intro: 'Vota tus favoritas con 👍: no hace falta registrarse ni cantar.', goPick: '➕ Pedir una canción',
    legLike: '👍 = me gusta', legMic: '🎤 = me apunto (solo o en grupo)',
    lineupT: '🎤 Lista para cantar', lineupH: 'Las más votadas 👍 suenan antes.',
    ideasT: '💡 Propuestas', ideasH: 'Gustan a la gente. Si te apetece cantar alguna, pulsa 🎤.',
    freeH: 'Escribe tu canción', fTitle: 'Canción', fTitlePh: 'Ej.: Corazón contento', fArtist: 'Artista (opcional)', fArtistPh: 'Ej.: Marisol',
    name: 'Tu nombre o apodo', opt: '(opcional)', namePh: 'Puedes dejarlo en blanco',
    hint1: '🔒 Nadie más lo verá. Sin nombre también vale: te avisaremos aquí, en tu móvil, cuando te toque.',
    hint2: '🎶 Si alguien más pulsa 🎤, la cantáis juntos. Nadie sabrá que te has apuntado hasta que suene.',
    sing: '🎤 Me apunto a cantarla', like: '👍 Solo la propongo',
    fAll: 'Todas', f: '🔥 Para animar', n: '🆕 Actuales', e: '🗣️ En español', i: '🌍 Internacional', c: '🕺 Clásicos',
    d: '👯 A dúo', r: '🎸 Rock', b: '💔 Baladas', dice: '🎲 Sorpréndeme',
    noResults: 'No la tenemos en la lista… ¡pero puedes añadirla tú!', writeIt: q => `✍️ Escribir «${q}»`,
    inList: 'Ya está en la lista', proposal: '💡 Propuesta', lyrics: '📝 Letra', lyricsWord: 'letra', listen: '▶ Escuchar', pick: 'Pedir',
    ariaLike: 'Me gusta', ariaMic: 'Me apunto a cantarla', remove: 'Quitar tu canción',
    youAnd: n => `🎤 Tú y ${n} más`, youIn: '🎤 Te has apuntado', people: n => '🎤 ' + plural(n, 'persona', 'personas'),
    pinned: 'El presentador la ha subido',
    emptyLineup: 'Todavía no hay canciones en la lista.<br>Propón la primera 🎶', emptyIdeas: 'Todavía no hay propuestas.',
    yourTurn: '🎤 ¡Te toca! Acércate al micro', upNext: '⏭️ ¡Eres el siguiente! Ve preparándote', nowPlaying: '🔴 Cantando ahora',
    connecting: 'Conectando… prueba en un segundo', signedUp: '🎤 ¡Apuntado! Te avisaremos aquí cuando te toque',
    dupSing: '¡Ya estaba! Te hemos apuntado a cantarla 🎤', dupLike: '¡Ya estaba! Te hemos sumado un 👍', added: '👍 ¡Propuesta añadida!',
    voted: '👍 ¡Voto registrado!', unsignQ: '¿Te desapuntas de cantar esta canción?', unsigned: 'Te has desapuntado',
    delQ: '¿Quitar tu canción?', allTaken: '¡Ya están todas pedidas! Vota las de la lista 👍',
    namePrompt: 'Tu nombre o apodo (opcional, solo lo ve el presentador)',
    noConnect: 'No se ha podido conectar 😕', noSave: 'No se ha podido guardar 😕', oops: 'Algo ha fallado', typeSong: 'Escribe la canción',
    limit: 'Ya has propuesto 5 canciones. ¡Vota y apúntate a las de los demás!', full: 'La lista está llena. ¡Vota las que ya hay!',
  },
  en: {
    lang: 'Language', toDark: 'Switch to dark mode', toLight: 'Switch to light mode',
    sub: 'Pick yours or vote for the one you want next', tabQueue: 'List & votes', tabPick: 'Pick a song',
    search: '🔎 Search song or artist', other: "✍️ Can't find yours? Type it in",
    intro: 'Vote for your favourites with 👍: no sign-up, and no need to sing.', goPick: '➕ Request a song',
    legLike: '👍 = I like it', legMic: "🎤 = I'll sing it (solo or in a group)",
    lineupT: '🎤 Singing list', lineupH: 'The most voted 👍 play first.',
    ideasT: '💡 Suggestions', ideasH: 'People like these. Fancy singing one? Tap 🎤.',
    freeH: 'Type your song', fTitle: 'Song', fTitlePh: 'E.g. Dancing Queen', fArtist: 'Artist (optional)', fArtistPh: 'E.g. ABBA',
    name: 'Your name or nickname', opt: '(optional)', namePh: 'You can leave it blank',
    hint1: "🔒 Nobody else will see it. No name is fine too: we'll let you know here, on your phone, when it's your turn.",
    hint2: '🎶 If someone else taps 🎤, you sing it together. Nobody will know you signed up until it plays.',
    sing: "🎤 I'll sing it", like: '👍 Just suggest it',
    fAll: 'All', f: '🔥 Party starters', n: '🆕 Recent hits', e: '🗣️ In Spanish', i: '🌍 International', c: '🕺 Classics',
    d: '👯 Duets', r: '🎸 Rock', b: '💔 Ballads', dice: '🎲 Surprise me',
    noResults: "It's not on our list… but you can add it!", writeIt: q => `✍️ Add “${q}”`,
    inList: 'Already on the list', proposal: '💡 Suggested', lyrics: '📝 Lyrics', lyricsWord: 'lyrics', listen: '▶ Listen', pick: 'Request',
    ariaLike: 'I like it', ariaMic: "I'll sing it", remove: 'Remove your song',
    youAnd: n => `🎤 You + ${n} more`, youIn: "🎤 You're in", people: n => '🎤 ' + plural(n, 'person', 'people'),
    pinned: 'Moved up by the host',
    emptyLineup: 'No songs on the list yet.<br>Suggest the first one 🎶', emptyIdeas: 'No suggestions yet.',
    yourTurn: "🎤 It's your turn! Head to the mic", upNext: "⏭️ You're up next! Get ready", nowPlaying: '🔴 Now singing',
    connecting: 'Connecting… try again in a second', signedUp: "🎤 You're in! We'll let you know here when it's your turn",
    dupSing: "It was already there! You're signed up to sing it 🎤", dupLike: 'It was already there! We added your 👍', added: '👍 Suggestion added!',
    voted: '👍 Vote counted!', unsignQ: 'Drop out of singing this song?', unsigned: "You've dropped out",
    delQ: 'Remove your song?', allTaken: "They've all been requested! Vote on the list 👍",
    namePrompt: 'Your name or nickname (optional, only the host sees it)',
    noConnect: "Couldn't connect 😕", noSave: "Couldn't save 😕", oops: 'Something went wrong', typeSong: 'Type the song',
    limit: "You've already suggested 5 songs. Vote and join other people's!", full: 'The list is full. Vote for the ones already there!',
  },
  pt: {
    lang: 'Idioma', toDark: 'Mudar para modo escuro', toLight: 'Mudar para modo claro',
    sub: 'Escolhe a tua ou vota na que queres que toque', tabQueue: 'Lista e votos', tabPick: 'Escolher música',
    search: '🔎 Procura música ou artista', other: '✍️ Não encontras a tua? Escreve-a',
    intro: 'Vota nas tuas favoritas com 👍: sem registo e sem teres de cantar.', goPick: '➕ Pedir uma música',
    legLike: '👍 = gosto', legMic: '🎤 = eu canto (sozinho ou em grupo)',
    lineupT: '🎤 Lista para cantar', lineupH: 'As mais votadas 👍 tocam primeiro.',
    ideasT: '💡 Sugestões', ideasH: 'O pessoal gosta destas. Se te apetecer cantar alguma, toca em 🎤.',
    freeH: 'Escreve a tua música', fTitle: 'Música', fTitlePh: 'Ex.: Garota de Ipanema', fArtist: 'Artista (opcional)', fArtistPh: 'Ex.: Tom Jobim',
    name: 'O teu nome ou alcunha', opt: '(opcional)', namePh: 'Podes deixar em branco',
    hint1: '🔒 Mais ninguém o vai ver. Sem nome também serve: avisamos-te aqui, no telemóvel, quando for a tua vez.',
    hint2: '🎶 Se mais alguém tocar em 🎤, cantam juntos. Ninguém vai saber que te inscreveste até a música tocar.',
    sing: '🎤 Quero cantá-la', like: '👍 Só a sugiro',
    fAll: 'Todas', f: '🔥 Para animar', n: '🆕 Atuais', e: '🗣️ Em espanhol', i: '🌍 Internacional', c: '🕺 Clássicos',
    d: '👯 Duetos', r: '🎸 Rock', b: '💔 Baladas', dice: '🎲 Surpreende-me',
    noResults: 'Não está na nossa lista… mas podes adicioná-la!', writeIt: q => `✍️ Escrever «${q}»`,
    inList: 'Já está na lista', proposal: '💡 Sugerida', lyrics: '📝 Letra', lyricsWord: 'letra', listen: '▶ Ouvir', pick: 'Pedir',
    ariaLike: 'Gosto', ariaMic: 'Quero cantá-la', remove: 'Remover a tua música',
    youAnd: n => `🎤 Tu e mais ${n}`, youIn: '🎤 Estás na lista', people: n => '🎤 ' + plural(n, 'pessoa', 'pessoas'),
    pinned: 'O apresentador pô-la em primeiro',
    emptyLineup: 'Ainda não há músicas na lista.<br>Sugere a primeira 🎶', emptyIdeas: 'Ainda não há sugestões.',
    yourTurn: '🎤 É a tua vez! Vai ao microfone', upNext: '⏭️ És o próximo! Prepara-te', nowPlaying: '🔴 A cantar agora',
    connecting: 'A ligar… tenta daqui a um segundo', signedUp: '🎤 Feito! Avisamos-te aqui quando for a tua vez',
    dupSing: 'Já lá estava! Ficaste na lista para a cantar 🎤', dupLike: 'Já lá estava! Juntámos o teu 👍', added: '👍 Sugestão adicionada!',
    voted: '👍 Voto registado!', unsignQ: 'Queres deixar de cantar esta música?', unsigned: 'Saíste da lista',
    delQ: 'Remover a tua música?', allTaken: 'Já foram todas pedidas! Vota nas da lista 👍',
    namePrompt: 'O teu nome ou alcunha (opcional, só o apresentador o vê)',
    noConnect: 'Não foi possível ligar 😕', noSave: 'Não foi possível guardar 😕', oops: 'Algo correu mal', typeSong: 'Escreve a música',
    limit: 'Já sugeriste 5 músicas. Vota e junta-te às dos outros!', full: 'A lista está cheia. Vota nas que já lá estão!',
  },
  it: {
    lang: 'Lingua', toDark: 'Passa alla modalità scura', toLight: 'Passa alla modalità chiara',
    sub: 'Scegli la tua o vota quella che vuoi sentire', tabQueue: 'Lista e voti', tabPick: 'Scegli canzone',
    search: '🔎 Cerca canzone o artista', other: '✍️ Non trovi la tua? Scrivila',
    intro: 'Vota le tue preferite con 👍: niente registrazione e non devi cantare.', goPick: '➕ Richiedi una canzone',
    legLike: '👍 = mi piace', legMic: '🎤 = la canto io (da solo o in gruppo)',
    lineupT: '🎤 Scaletta', lineupH: 'Le più votate 👍 suonano prima.',
    ideasT: '💡 Proposte', ideasH: 'Piacciono alla gente. Se ti va di cantarne una, tocca 🎤.',
    freeH: 'Scrivi la tua canzone', fTitle: 'Canzone', fTitlePh: 'Es.: Volare', fArtist: 'Artista (facoltativo)', fArtistPh: 'Es.: Domenico Modugno',
    name: 'Il tuo nome o soprannome', opt: '(facoltativo)', namePh: 'Puoi lasciarlo vuoto',
    hint1: '🔒 Nessun altro lo vedrà. Va bene anche senza nome: ti avviseremo qui, sul telefono, quando tocca a te.',
    hint2: '🎶 Se qualcun altro tocca 🎤, la cantate insieme. Nessuno saprà che ti sei iscritto finché non suona.',
    sing: '🎤 La voglio cantare', like: '👍 La propongo e basta',
    fAll: 'Tutte', f: '🔥 Per scatenarsi', n: '🆕 Attuali', e: '🗣️ In spagnolo', i: '🌍 Internazionali', c: '🕺 Classici',
    d: '👯 Duetti', r: '🎸 Rock', b: '💔 Ballate', dice: '🎲 Sorprendimi',
    noResults: 'Non è nella nostra lista… ma puoi aggiungerla tu!', writeIt: q => `✍️ Scrivi «${q}»`,
    inList: 'Già in lista', proposal: '💡 Proposta', lyrics: '📝 Testo', lyricsWord: 'testo', listen: '▶ Ascolta', pick: 'Richiedi',
    ariaLike: 'Mi piace', ariaMic: 'La voglio cantare', remove: 'Togli la tua canzone',
    youAnd: n => `🎤 Tu e altri ${n}`, youIn: '🎤 Sei in lista', people: n => '🎤 ' + plural(n, 'persona', 'persone'),
    pinned: 'Spostata in alto dal presentatore',
    emptyLineup: 'Ancora nessuna canzone in lista.<br>Proponi la prima 🎶', emptyIdeas: 'Ancora nessuna proposta.',
    yourTurn: '🎤 Tocca a te! Vai al microfono', upNext: '⏭️ Sei il prossimo! Preparati', nowPlaying: '🔴 Si canta ora',
    connecting: 'Connessione… riprova tra un secondo', signedUp: '🎤 Fatto! Ti avviseremo qui quando tocca a te',
    dupSing: "C'era già! Ti abbiamo messo in lista per cantarla 🎤", dupLike: "C'era già! Abbiamo aggiunto il tuo 👍", added: '👍 Proposta aggiunta!',
    voted: '👍 Voto registrato!', unsignQ: 'Vuoi rinunciare a cantare questa canzone?', unsigned: 'Iscrizione annullata',
    delQ: 'Togliere la tua canzone?', allTaken: 'Sono già state tutte richieste! Vota quelle in lista 👍',
    namePrompt: 'Il tuo nome o soprannome (facoltativo, lo vede solo il presentatore)',
    noConnect: 'Impossibile connettersi 😕', noSave: 'Impossibile salvare 😕', oops: 'Qualcosa è andato storto', typeSong: 'Scrivi la canzone',
    limit: 'Hai già proposto 5 canzoni. Vota e unisciti a quelle degli altri!', full: 'La lista è piena. Vota quelle che ci sono già!',
  },
};

function detect() {
  try { const s = localStorage.getItem('lang'); if (T[s]) return s; } catch (e) {}
  for (const l of navigator.languages || [navigator.language || '']) {
    const c = String(l).slice(0, 2).toLowerCase();
    if (T[c]) return c;
  }
  return 'es';
}

export let lang = detect();
export const t = (key, ...args) => { const v = T[lang][key] ?? T.es[key] ?? key; return typeof v === 'function' ? v(...args) : v; };

export function setLang(code) {
  if (!T[code]) return;
  lang = code;
  try { localStorage.setItem('lang', code); } catch (e) {}
  applyStatic();
}

// Textos fijos de la página: data-t (texto), data-t-ph (placeholder), data-t-html (con marcado).
export function applyStatic() {
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-t]').forEach(el => { el.textContent = t(el.dataset.t); });
  document.querySelectorAll('[data-t-ph]').forEach(el => { el.placeholder = t(el.dataset.tPh); });
  window.themeLabels?.({ dark: t('toDark'), light: t('toLight') });
}
