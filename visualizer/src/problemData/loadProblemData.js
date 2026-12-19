// Per-problem guided data, fetched when a problem opens (public/problem-data/<N>.json).
// The files come from src/problems/Problem<N>/similar.json and patterns.json by `npm run gen:problem-data`.
// Each file is { similar, patterns, mastery }. When it has entries it replaces the matching part of the template;
// a problem without a file falls back to templates.js. Nothing is computed in the browser.

const cache = new Map();

// Resolves to { similar, patterns, mastery } for a problem, with empty arrays when it has no file.
export function loadProblemData(number) {
  const key = String(number);
  if (!cache.has(key)) {
    const request = fetch(`/problem-data/${key}.json`)
      .then(r => (r.ok ? r.json() : null))
      .catch(() => null)
      .then(data => ({
        similar: data?.similar ?? [],
        patterns: data?.patterns ?? [],
        mastery: data?.mastery ?? [],
        python: data?.python ?? null,
      }));
    cache.set(key, request);
  }
  return cache.get(key);
}

// Returns the template with the problem's JSON-provided similar problems, patterns and mastery when present.
export function applyProblemData(template, data) {
  if (!data || (!data.similar.length && !data.patterns.length && !data.mastery.length)) return template;
  return {
    ...(template ?? {}),
    ...(data.similar.length ? { similarProblems: data.similar } : {}),
    ...(data.patterns.length ? { patterns: data.patterns } : {}),
    ...(data.mastery.length ? { mastery: data.mastery } : {}),
  };
}
