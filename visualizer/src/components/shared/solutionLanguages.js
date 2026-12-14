// The languages a problem can carry its solution in. A problem's `solutions` object maps these ids to source text;
// a language the problem has not written yet is simply absent, and the UI says so instead of showing another language.
// Each language also needs its own line map (`lineMaps[id]`: trace line -> source line), so highlighting stays exact.
export const LANGUAGES = [
  { id: 'python', label: 'Python' },
  { id: 'javascript', label: 'JavaScript' },
  { id: 'java', label: 'Java' },
  { id: 'c', label: 'C' },
  { id: 'cpp', label: 'C++' },
];

// The source for one language, or null when the problem has not written it.
export function solutionFor(solutions = {}, languageId) {
  return solutions[languageId] ?? null;
}

// The languages a problem has, in display order.
export function availableLanguages(solutions = {}) {
  return LANGUAGES.filter(language => solutionFor(solutions, language.id) !== null);
}
