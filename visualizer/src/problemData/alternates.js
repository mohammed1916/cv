import { useEffect, useState } from 'react';

// Alternate methods for a problem, read from src/problems/ProblemN/alternate.js.
// Each file exports `alternate` { id, method, summary, time, space, python } and `solveAlternate(parsedInput)`.
// The guided pipeline reads the same shape as its `alternatives` prop (name, intuition, time, space, python),
// so the alternates appear in the Alternatives stage and the approach drum with no per-problem wiring.
// Only the problems that have an alternate.js file load one: which files exist is known without loading them.
const alternateLoaders = import.meta.glob('../problems/Problem*/alternate.js');
const EMPTY = [];
const cache = new Map();

const fileKey = number => `../problems/Problem${String(number)}/alternate.js`;
export function hasAlternateFile(number) { return fileKey(number) in alternateLoaders; }

export function loadAlternatives(number) {
  if (!hasAlternateFile(number)) return Promise.resolve(EMPTY);
  if (!cache.has(number)) {
    cache.set(number, alternateLoaders[fileKey(number)]()
      .then(toAlternatives)
      .catch(error => { cache.delete(number); throw error; }));
  }
  return cache.get(number);
}

// The alternates for a problem: [] for problems without a file, and the list once its file has loaded.
export function useAlternatives(number) {
  const [loaded, setLoaded] = useState({ number: null, list: EMPTY });
  useEffect(() => {
    if (!hasAlternateFile(number)) return undefined;
    let live = true;
    loadAlternatives(number).then(list => { if (live) setLoaded({ number, list }); }, () => {});
    return () => { live = false; };
  }, [number]);
  if (!hasAlternateFile(number)) return EMPTY;
  return loaded.number === number ? loaded.list : EMPTY;
}

function toAlternatives(mod) {
  if (!mod?.alternate) return [];
  const { alternate, solveAlternate, trace, phases } = mod;
  return [{
    id: alternate.id,
    name: alternate.method,
    intuition: alternate.summary,
    time: alternate.time,
    space: alternate.space,
    python: alternate.python,
    solve: solveAlternate,
    // Stages and a frame-by-frame trace for the interactive view: trace(parsedInput) -> { result, frames }.
    phases: phases ?? [],
    trace: trace ?? null,
  }];
}

// Merge alternatives a problem already passes (by id) with the ones found on disk. Explicit entries win.
export function mergeAlternatives(explicit = [], fromFiles = []) {
  const ids = new Set(explicit.map(item => item.id));
  return [...explicit, ...fromFiles.filter(item => !ids.has(item.id))];
}
