import { createBits, setBit, getBit, mergeBits, toBase64, fromBase64, bitIndex } from './progressBits.js';

// Local-first progress. Every tick is written to localStorage immediately, so the page never waits.
// The account copy is one document, users/{uid}/progress/mastery, written at most once per DEBOUNCE_MS
// and flushed when the page is hidden. Reads happen once, on sign-in, and merge with OR.
const LOCAL_KEY = 'mastery-quest-bits-v1';
const DEBOUNCE_MS = 4000;

export function readLocal(storage = globalThis.localStorage) {
  try { return fromBase64(storage?.getItem(LOCAL_KEY) || ''); } catch { return createBits(0); }
}

export function writeLocal(bytes, storage = globalThis.localStorage) {
  try { storage?.setItem(LOCAL_KEY, toBase64(bytes)); } catch { /* storage full or disabled: progress stays in memory */ }
}

// remote: { load(): Promise<string|null>, save(base64: string): Promise<void> } or null when signed out.
export function createProgressStore({ remote: initialRemote = null, storage = globalThis.localStorage, debounceMs = DEBOUNCE_MS, now = () => Date.now(), timer = globalThis.setTimeout, cancel = globalThis.clearTimeout } = {}) {
  let remote = initialRemote;
  let bytes = readLocal(storage);
  let dirty = false;
  let pending = null;
  const listeners = new Set();
  const emit = () => listeners.forEach(fn => fn(bytes));

  const flush = async () => {
    if (pending) { cancel(pending); pending = null; }
    if (!dirty || !remote) return;
    dirty = false;
    try { await remote.save(toBase64(bytes)); } catch { dirty = true; }
  };
  const schedule = () => {
    dirty = true;
    if (pending) cancel(pending);
    pending = timer(() => { pending = null; flush(); }, debounceMs);
  };

  return {
    has: (problem, order) => getBit(bytes, bitIndex(problem, order)),
    get bytes() { return bytes; },
    set(problem, order, on) {
      bytes = setBit(bytes, bitIndex(problem, order), on);
      writeLocal(bytes, storage);
      emit();
      schedule();
    },
    subscribe(fn) { listeners.add(fn); return () => listeners.delete(fn); },
    // Called on sign-in (remote) and sign-out (null). Signing out keeps the local copy.
    attach(next) { remote = next; },
    // Pull the account copy once and union it with local ticks. Local-only if remote is absent.
    async sync() {
      if (!remote) return;
      const remoteText = await remote.load().catch(() => null);
      const merged = mergeBits(bytes, fromBase64(remoteText || ''));
      const changed = merged.length !== bytes.length || merged.some((b, i) => b !== bytes[i]);
      bytes = merged;
      writeLocal(bytes, storage);
      if (changed) emit();
      // Push back so the account copy includes anything made only on this device.
      if (changed) { dirty = true; await flush(); }
    },
    flush,
    updatedAt: now,
  };
}

// Firebase adapter. Modules load only when a user is signed in, so the anonymous path stays light.
export async function firebaseRemote(uid) {
  const [{ getFirestore, doc, getDoc, setDoc, serverTimestamp }, { firebaseApp }] = await Promise.all([
    import('firebase/firestore'),
    import('../access/firebase'),
  ]);
  const ref = doc(getFirestore(firebaseApp), 'users', uid, 'progress', 'mastery');
  return {
    async load() {
      const snap = await getDoc(ref);
      return snap.exists() ? snap.data()?.bits ?? null : null;
    },
    async save(bits) {
      await setDoc(ref, { bits, version: 1, updatedAt: serverTimestamp() });
    },
  };
}
