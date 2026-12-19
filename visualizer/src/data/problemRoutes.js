import React from 'react';
import { PROBLEM_CATALOG_HEAD } from './problemCatalog.head.generated.js';

// Problem code stays lazy: only a folder's index.jsx is fetched when that problem opens.
// The catalog comes from scripts/build-problem-catalog.mjs (run before dev and build).
// Only the first batch is needed for the first screen. The rest is merged in the
// background by loadFullCatalog(), which then fires PROBLEM_CATALOG_READY_EVENT.
const lazyModules = import.meta.glob("../problems/*/index.jsx");

export const PROBLEM_CATALOG_READY_EVENT = "problem-catalog-ready";

function toProblem([folder, number, title, slug, difficulty, tags, accent, idOverride]) {
  const loader = lazyModules[`../problems/${folder}/index.jsx`];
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
    component: loader ? React.lazy(() => loader()) : null,
    implemented: !!loader,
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
