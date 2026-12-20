// Our own problem pages, keyed by problem number, from the generated problem-links.json
// (npm run gen:problem-data). Loaded on first use as its own chunk; rows gain their links when it arrives.
import { useEffect, useState } from 'react';

let table = null;
let pending = null;

export function loadProblemLinks() {
  if (table) return Promise.resolve(table);
  if (!pending) {
    pending = import('../../generated/problem-links.json')
      .then(module => { table = module.default; return table; })
      .catch(error => { pending = null; throw error; });
  }
  return pending;
}

export function useProblemLinks() {
  const [data, setData] = useState(table);
  useEffect(() => {
    if (data) return undefined;
    let live = true;
    loadProblemLinks().then(loaded => { if (live) setData(loaded); }, () => {});
    return () => { live = false; };
  }, [data]);
  return data;
}

// { title, slug } when the visualizer has this problem, otherwise null. `links` comes from useProblemLinks().
export function problemLink(links, number) {
  const link = links?.[String(number)];
  return link?.slug ? { title: link.title, slug: link.slug } : null;
}

export function problemPath(slug) {
  // The app routes problems by hash (App.jsx matches `#${slug}`), so links must use the hash too.
  return `#${slug}`;
}

// True when the problem has a solution in the app (a static flag, so cards can check it without loading code).
export function hasSolutionCode(links, number) {
  return links?.[String(number)]?.hasCode === true;
}
