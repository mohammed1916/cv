/* Metadata-only implementedProblems. No eager visualizer imports here.
   Each entry includes `folder` which the app will use to lazily load
   the visualizer from `src/problems/<folder>/index.jsx` via React.lazy. */

export { TRACKS } from "./tracks.js";

// Build IMPLEMENTED_PROBLEMS from each problem's lightweight meta.js automatically.
// Each meta.js exports `meta` (preferred). If absent, infer values from folder name.
// Globbing meta.js (not index.jsx) keeps the heavy visualizers out of this eager
// import so they can be code-split via the dynamic import in App.jsx.
// Same shape as the glob this replaces ({ path: { meta } }), read from the generated JSON
// (npm run gen:problem-data), so no per-problem module is imported at startup.
const problemModules = Object.fromEntries(
  Object.entries(PROBLEM_META).map(([number, meta]) => [`../problems/Problem${number}/meta.js`, { meta }]),
);

import PROBLEM_META from "../generated/problem-meta.json";
import { getProblemSummary } from "./problemSummaries.js";
import { mergeCatalog } from './catalogCoverage.js';

function slugFromPath(path) {
  const parts = path.split("/").filter(Boolean);
  const folder = parts[parts.length - 2];
  return (
    folder && folder.replace(/([a-z0-9])([A-Z])/g, "$1-$2")
  ).toLowerCase();
}

function inferFromModule(path, mod) {
  const folder = path.split("/").filter(Boolean).slice(-2, -1)[0];
  const meta = mod?.meta || {};
  const slug = meta.slug || slugFromPath(path);
  const title =
    meta.title || (folder && folder.replace(/([a-z0-9])([A-Z])/g, "$1 $2"));
  return {
    id: meta.id || `auto-${slug}`,
    number: meta.number || "",
    title,
    slug,
    description: meta.description || getProblemSummary(slug),
    difficulty: meta.difficulty || "Medium",
    tags: meta.tags || [],
    accent: meta.accent || "#64748b",
    folder: folder,
    implemented: true,
  };
}

const IMPLEMENTED_PROBLEMS = Object.keys(problemModules).map((path) => {
  const mod = problemModules[path];
  return inferFromModule(path, mod);
});

export { IMPLEMENTED_PROBLEMS };

export const IMPLEMENTED_BY_NUMBER = new Map(
  IMPLEMENTED_PROBLEMS.map((problem) => [problem.number, problem]),
);

export { BASICS_PROBLEMS } from './basicsCatalog.js';

export function buildCatalogProblems(catalogProblems) {
  return mergeCatalog(catalogProblems, IMPLEMENTED_PROBLEMS);
}
