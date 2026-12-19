// Loaders for each problem's visualizer (problems/<folder>/index.jsx). The loader table is split into 32 generated
// buckets (src/data/loaders, written by npm run gen:catalog). Opening a problem loads only its bucket, not the
// whole table. BUCKET_COUNT and the hash must match scripts/build-problem-catalog.mjs.
const BUCKET_COUNT = 32;
const bucketOf = (folder) => [...folder].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 0) % BUCKET_COUNT;

const buckets = [
  () => import("./loaders/bucket-0.js"), () => import("./loaders/bucket-1.js"), () => import("./loaders/bucket-2.js"),
  () => import("./loaders/bucket-3.js"), () => import("./loaders/bucket-4.js"), () => import("./loaders/bucket-5.js"),
  () => import("./loaders/bucket-6.js"), () => import("./loaders/bucket-7.js"), () => import("./loaders/bucket-8.js"),
  () => import("./loaders/bucket-9.js"), () => import("./loaders/bucket-10.js"), () => import("./loaders/bucket-11.js"),
  () => import("./loaders/bucket-12.js"), () => import("./loaders/bucket-13.js"), () => import("./loaders/bucket-14.js"),
  () => import("./loaders/bucket-15.js"), () => import("./loaders/bucket-16.js"), () => import("./loaders/bucket-17.js"),
  () => import("./loaders/bucket-18.js"), () => import("./loaders/bucket-19.js"), () => import("./loaders/bucket-20.js"),
  () => import("./loaders/bucket-21.js"), () => import("./loaders/bucket-22.js"), () => import("./loaders/bucket-23.js"),
  () => import("./loaders/bucket-24.js"), () => import("./loaders/bucket-25.js"), () => import("./loaders/bucket-26.js"),
  () => import("./loaders/bucket-27.js"), () => import("./loaders/bucket-28.js"), () => import("./loaders/bucket-29.js"),
  () => import("./loaders/bucket-30.js"), () => import("./loaders/bucket-31.js"),
];

export async function loadProblemModule(folder) {
  const table = (await buckets[bucketOf(folder)]()).default;
  const loader = table[folder];
  if (!loader) throw new Error(`No visualizer for ${folder}`);
  return loader();
}
