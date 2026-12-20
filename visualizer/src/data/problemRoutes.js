import React from 'react';
import { PROBLEM_CATALOG_HEAD } from './problemCatalog.head.generated.js';

// Problem code stays lazy: only a folder's index.jsx is fetched when that problem opens.
// The catalog comes from scripts/build-problem-catalog.mjs (npm run gen:catalog, run by hand).
// Only the first batch is needed for the first screen. The rest is merged in the
// background by loadFullCatalog(), which then fires PROBLEM_CATALOG_READY_EVENT.
export const PROBLEM_CATALOG_READY_EVENT = "problem-catalog-ready";

// Row: [folder, number, title, slug, difficulty, tags, accent, idOverride|null, implemented 0|1].
function toProblem([folder, number, title, slug, difficulty, tags, accent, idOverride, implemented]) {
  return {
    id: idOverride || `prob-${slug || number}`,
    number,
    title,
    slug,
    // Descriptions are not in the catalog to keep the first load small.
    description: "",
    difficulty,
    tags,
    accent,
    // The visualizer loads only when the problem is shown; the loader map is a separate module.
    component: implemented ? React.lazy(() => import("./problemModuleLoaders.js").then(m => m.loadProblemModule(folder))) : null,
    implemented: implemented === 1,
  };
}

// Same array object for the life of the page; the background load appends to it.
export const ALL_PROBLEMS = PROBLEM_CATALOG_HEAD.map(toProblem);

let fullCatalogPromise = null;
let fullCatalogReady = false;
// True once the background batch has been merged into ALL_PROBLEMS.
export function isFullCatalogLoaded() {
  return fullCatalogReady;
}
export function loadFullCatalog() {
  if (!fullCatalogPromise) {
    fullCatalogPromise = import("./problemCatalog.tail.generated.js").then(({ PROBLEM_CATALOG_TAIL }) => {
      for (const row of PROBLEM_CATALOG_TAIL) ALL_PROBLEMS.push(toProblem(row));
      fullCatalogReady = true;
      window.dispatchEvent(new Event(PROBLEM_CATALOG_READY_EVENT));
    });
  }
  return fullCatalogPromise;
}

// One problem by slug, for deep links to problems outside the first batch. Its row comes from the slug bucket
// (src/data/slugBuckets, npm run gen:catalog), so opening it does not wait for the whole catalogue.
const SLUG_BUCKET_COUNT = 32;
const slugBucketLoaders = Array.from({ length: SLUG_BUCKET_COUNT }, (_, k) => () => import(`./slugBuckets/bucket-${k}.js`));
const slugBucketOf = slug => [...slug].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 0) % SLUG_BUCKET_COUNT;
const bySlugCache = new Map();
export function loadProblemBySlug(slug) {
  const known = ALL_PROBLEMS.find(p => p.slug === slug);
  if (known) return Promise.resolve(known);
  if (!bySlugCache.has(slug)) {
    bySlugCache.set(slug, slugBucketLoaders[slugBucketOf(slug)]().then(module => {
      const row = module.default[slug];
      return row ? toProblem(row) : null;
    }).catch(error => { bySlugCache.delete(slug); throw error; }));
  }
  return bySlugCache.get(slug);
}
