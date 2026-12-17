// Per-problem guided data, filled in as plain JSON files inside each problem folder:
//   similar.json  { schemaVersion, similar: [{ number, title, relation, pattern }] }
//   patterns.json { schemaVersion, patterns: [{ name, text, subpatterns?: [{ name, text }] }],
//                   mastery?: [{ name, text }] }  mastery is ordered, naive first (e.g. recursion tree -> memoised tree -> table)
// When a file has entries it replaces the matching part of the template; empty or missing files fall back to templates.js.
const similarFiles = import.meta.glob('../problems/Problem*/similar.json', { eager: true, import: 'default' });
const patternFiles = import.meta.glob('../problems/Problem*/patterns.json', { eager: true, import: 'default' });

export function getProblemData(number) {
  const key = String(number);
  const similar = similarFiles[`../problems/Problem${key}/similar.json`]?.similar ?? [];
  const patternFile = patternFiles[`../problems/Problem${key}/patterns.json`];
  return { similar, patterns: patternFile?.patterns ?? [], mastery: patternFile?.mastery ?? [] };
}

// Returns the template with JSON-provided similar problems and patterns when present.
export function withProblemData(template, number) {
  const { similar, patterns, mastery } = getProblemData(number);
  if (!similar.length && !patterns.length && !mastery.length) return template;
  return {
    ...(template ?? {}),
    ...(similar.length ? { similarProblems: similar } : {}),
    ...(patterns.length ? { patterns } : {}),
    ...(mastery.length ? { mastery } : {}),
  };
}
