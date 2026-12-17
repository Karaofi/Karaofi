// Conexión con Firebase y utilidades compartidas por las tres páginas.
import { initializeApp } from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js';
import {
  getFirestore, collection, doc, query, where, onSnapshot, writeBatch,
  getDoc, getDocs, setDoc, arrayUnion, arrayRemove, serverTimestamp,
} from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js';
import {
  getAuth, signInAnonymously, onAuthStateChanged, GoogleAuthProvider, signInWithPopup, signOut,
} from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js';
import { firebaseConfig } from './firebase-config.js';
import qrcode from './qrcode.mjs';

export const configured = !!firebaseConfig.apiKey;
const app = configured ? initializeApp(firebaseConfig) : null;
export const db = app && getFirestore(app);
export const auth = app && getAuth(app);
const songsCol = () => collection(db, 'songs');

export const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const norm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
export const clean = (s, max = 80) => String(s || '').replace(/\s+/g, ' ').trim().slice(0, max);

// Dirección para la gente (la del QR): la carpeta donde está publicada la web.
export const guestUrl = () => new URL('./', location.href).href;

export function qrSvg(text) {
  const qr = qrcode(0, 'M');
  qr.addData(text);
  qr.make();
  return qr.createSvgTag({ cellSize: 8, margin: 2, scalable: true });
}

export function notConfigured() {
  document.body.innerHTML = `<div style="max-width:520px;margin:80px auto;padding:0 20px;text-align:center">
    <h1>⚙️ Falta configurar Firebase</h1>
    <p class="muted">Rellena <code>firebase-config.js</code> con la configuración de tu proyecto (lo explica LEEME.md).</p></div>`;
}

// ---------- sesión ----------
// Invitados: sesión anónima automática (sirve para votar una sola vez por canción).
export function guestSession() {
  return new Promise((resolve, reject) => {
    const off = onAuthStateChanged(auth, user => {
      if (user) { off(); resolve(user); }
      else signInAnonymously(auth).catch(reject);
    });
  });
}
export const onUser = cb => onAuthStateChanged(auth, cb);
export const googleLogin = () => signInWithPopup(auth, new GoogleAuthProvider());
export const logout = () => signOut(auth);

// ---------- canciones ----------
// 👍 votes = "me gusta" · 🎤 mics = "me apunto a cantarla".
// Solo las que tienen algún 🎤 entran en la lista para cantar; las demás son ideas.
const ts = s => (s.createdAt && s.createdAt.toMillis ? s.createdAt.toMillis() : Date.now());
const byVotes = (a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0) || b.votes.length - a.votes.length || ts(a) - ts(b);
const mics = s => s.mics || [];

// Directo. cb({ lineup, ideas, nowPlaying, all })
export function watchSongs(cb, { all = false } = {}) {
  const q = all ? songsCol() : query(songsCol(), where('status', 'in', ['queue', 'playing']));
  return onSnapshot(q, snap => {
    const songs = snap.docs.map(d => ({ id: d.id, mics: [], ...d.data() }));
    const queued = songs.filter(s => s.status === 'queue');
    cb({
      lineup: queued.filter(s => mics(s).length).sort(byVotes),
      ideas: queued.filter(s => !mics(s).length).sort(byVotes),
      nowPlaying: songs.find(s => s.status === 'playing') || null,
      all: songs,
    });
  }, err => { console.error(err); cb(null, err); });
}

const singerRef = (songId, uid) => doc(db, 'songs', songId, 'singers', uid);

// Proponer canción. sing = true → "Me apunto a cantarla" (con nombre, que solo ve el presentador).
export async function requestSong({ title, artist, sing, name }, songs, uid) {
  title = clean(title); artist = clean(artist); name = clean(name, 60);
  const err = (code, msg) => Object.assign(new Error(msg), { code });
  if (!title) throw err('no-title', 'Falta la canción');
  const key = norm(title + ' ' + artist).slice(0, 170);
  const dup = songs.find(s => s.status === 'queue' && s.key === key);
  if (dup) {
    await setVoteMic(dup, uid, { vote: true, mic: sing ? true : undefined, name });
    return { duplicate: true };
  }
  if (songs.filter(s => s.status === 'queue' && s.by === uid).length >= 5)
    throw err('limit', 'Ya has propuesto 5 canciones. ¡Vota y apúntate a las de los demás!');
  if (songs.filter(s => s.status === 'queue').length >= 150)
    throw err('full', 'La lista está llena. ¡Vota las que ya hay!');
  const ref = doc(songsCol());
  const batch = writeBatch(db);
  batch.set(ref, {
    title, artist, key, by: uid, votes: [uid], mics: sing ? [uid] : [],
    createdAt: serverTimestamp(), pinned: false, status: 'queue',
  });
  if (sing && name) batch.set(singerRef(ref.id, uid), { name }); // el nombre es opcional
  await batch.commit();
  return { duplicate: false };
}

// Pone/quita tu 👍 y/o tu 🎤. Apuntarte a cantar también cuenta como 👍. El nombre es opcional.
export async function setVoteMic(song, uid, { vote, mic, name }) {
  const has = { vote: song.votes.includes(uid), mic: mics(song).includes(uid) };
  if (mic === true) vote = true;
  const change = {};
  if (vote !== undefined && vote !== has.vote) change.votes = vote ? arrayUnion(uid) : arrayRemove(uid);
  if (mic !== undefined && mic !== has.mic) change.mics = mic ? arrayUnion(uid) : arrayRemove(uid);
  if (!Object.keys(change).length) return;
  const batch = writeBatch(db);
  batch.update(doc(db, 'songs', song.id), change);
  if (mic === true && !has.mic && clean(name, 60)) batch.set(singerRef(song.id, uid), { name: clean(name, 60) });
  if (mic === false && has.mic) batch.delete(singerRef(song.id, uid));
  await batch.commit();
}

// Quien la propuso puede quitarla mientras nadie más la haya votado ni se haya apuntado.
export const canDelete = (s, uid) => s.by === uid && s.status === 'queue'
  && s.votes.every(v => v === uid) && mics(s).every(v => v === uid);

export async function deleteMine(song, uid) {
  const batch = writeBatch(db);
  if (mics(song).includes(uid)) batch.delete(singerRef(song.id, uid));
  batch.delete(doc(db, 'songs', song.id));
  await batch.commit();
}

// ---------- presentador ----------
const ownerRef = () => doc(db, 'config', 'owner');
export async function hostStatus(uid) {
  const snap = await getDoc(ownerRef());
  if (!snap.exists()) return 'unclaimed';
  return snap.data().uid === uid ? 'host' : 'other';
}
export const claimHost = uid => setDoc(ownerRef(), { uid });

export async function singerNames(id) {
  const snap = await getDocs(collection(db, 'songs', id, 'singers'));
  return snap.docs.map(d => d.data().name);
}

async function deleteSongDeep(songId, batch) {
  for (const d of (await getDocs(collection(db, 'songs', songId, 'singers'))).docs) batch.delete(d.ref);
  batch.delete(doc(db, 'songs', songId));
}

export async function hostAction(action, song, all) {
  const batch = writeBatch(db);
  const ref = id => doc(db, 'songs', id);
  const playing = all.filter(s => s.status === 'playing');
  switch (action) {
    case 'play':
      playing.forEach(p => batch.update(ref(p.id), { status: 'played' }));
      batch.update(ref(song.id), { status: 'playing' });
      break;
    case 'finish':
      playing.forEach(p => batch.update(ref(p.id), { status: 'played' }));
      break;
    case 'pin':
      batch.update(ref(song.id), { pinned: !song.pinned });
      break;
    case 'delete':
      await deleteSongDeep(song.id, batch);
      break;
    case 'reset': {
      // Borra todo, en tandas de una canción con sus cantantes.
      for (const s of (await getDocs(songsCol())).docs) {
        const b = writeBatch(db);
        await deleteSongDeep(s.id, b);
        await b.commit();
      }
      return;
    }
  }
  await batch.commit();
}
