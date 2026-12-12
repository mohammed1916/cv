// Our own problem pages, keyed by problem number, from each problems/ProblemNNN/meta.js.
// Used to link similar problems to the visualizer pages we have built.
const metaModules = import.meta.glob('../../problems/Problem*/meta.js', { eager: true });

const byNumber = new Map();
for (const mod of Object.values(metaModules)) {
  const meta = mod.meta ?? mod.default ?? {};
  if (meta.number && meta.slug) byNumber.set(String(meta.number), { title: meta.title ?? '', slug: meta.slug });
}

// { title, slug } when the visualizer has this problem, otherwise null.
export function problemLink(number) {
  return byNumber.get(String(number)) ?? null;
}

export function problemPath(slug) {
  // The app routes problems by hash (App.jsx matches `#${slug}`), so links must use the hash too.
  return `#${slug}`;
}
