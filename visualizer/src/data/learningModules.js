import { useEffect, useState } from 'react';

// Shared loader for the learning taxonomy and graph. Nothing imports these two modules statically:
// a consumer calls useLearningModules(enabled), and with the Prerequisites switch off it never starts a load.
let loaded = null;
let pending = null;

export function loadLearningModules() {
  if (loaded) return Promise.resolve(loaded);
  if (!pending) {
    pending = Promise.all([import('./learningTaxonomy.js'), import('./learningGraph.js')])
      .then(([taxonomy, graph]) => { loaded = { taxonomy, graph }; return loaded; })
      .catch(error => { pending = null; throw error; }); // a failed import can be retried
  }
  return pending;
}

export function useLearningModules(enabled) {
  const [state, setState] = useState(() => ({ modules: loaded, error: null, attempt: 0 }));
  useEffect(() => {
    if (!enabled || state.modules) return undefined;
    let alive = true;
    loadLearningModules().then(
      modules => { if (alive) setState(current => ({ ...current, modules, error: null })); },
      error => { if (alive) setState(current => ({ ...current, error })); },
    );
    return () => { alive = false; };
  }, [enabled, state.modules, state.attempt]);
  const retry = () => setState(current => ({ ...current, error: null, attempt: current.attempt + 1 }));
  return { modules: enabled ? state.modules : null, error: enabled ? state.error : null, retry };
}
