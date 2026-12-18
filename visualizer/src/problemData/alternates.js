// Alternate methods for a problem, read from src/problems/ProblemN/alternate.js.
// Each file exports `alternate` { id, method, summary, time, space, python } and `solveAlternate(parsedInput)`.
// The guided pipeline reads the same shape as its `alternatives` prop (name, intuition, time, space, python),
// so the alternates appear in the Alternatives stage and the approach drum with no per-problem wiring.
const alternateFiles = import.meta.glob('../problems/Problem*/alternate.js', { eager: true });

export function getAlternatives(number) {
  const mod = alternateFiles[`../problems/Problem${String(number)}/alternate.js`];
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
