// Our own problem pages, keyed by problem number, from the generated problem-meta.json
// (npm run gen:problem-data). Used to link similar problems to the visualizer pages we have built.
import PROBLEM_META from '../../generated/problem-meta.json';

const byNumber = new Map();
for (const [number, meta] of Object.entries(PROBLEM_META)) {
  if (meta.number && meta.slug) byNumber.set(String(number), { title: meta.title ?? '', slug: meta.slug });
}

// { title, slug } when the visualizer has this problem, otherwise null.
export function problemLink(number) {
  return byNumber.get(String(number)) ?? null;
}

export function problemPath(slug) {
  // The app routes problems by hash (App.jsx matches `#${slug}`), so links must use the hash too.
  return `#${slug}`;
}

// True when the problem has a solution in the app (a static flag, so cards can check it without loading code).
export function hasSolutionCode(number) {
  return PROBLEM_META[String(number)]?.hasCode === true;
}
