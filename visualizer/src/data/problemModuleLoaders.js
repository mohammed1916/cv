// Loaders for each problem's visualizer (problems/ProblemN/index.jsx). Kept out of problemRoutes.js so the
// map of every loader is not part of the startup bundle: this module loads the first time a problem opens.
const lazyModules = import.meta.glob("../problems/*/index.jsx");

export function loadProblemModule(folder) {
  const loader = lazyModules[`../problems/${folder}/index.jsx`];
  if (!loader) throw new Error(`No visualizer for ${folder}`);
  return loader();
}
