import { quickselectRun, QUICKSELECT_PHASES } from '../families/quickselect/quickselect.js';

// Alternate method: quickselect on squared distance, then keep the first k. Only the k smallest
// need to be in order relative to the rest, so a full sort is unnecessary.
export const alternate = {
  id: 'quickselect',
  method: 'Quickselect',
  time: 'O(n) expected',
  space: 'O(n)',
  summary: 'Compare squared distances, partition so the k closest points come first, and return that prefix. Ties at the boundary may be any valid choice.',
  python: `def k_closest(points, k):
    d = lambda p: p[0] * p[0] + p[1] * p[1]
    a = list(points)
    lo, hi = 0, len(a) - 1
    target = k - 1
    while lo < hi:
        pivot = d(a[(lo + hi) // 2])
        i, j = lo, hi
        while i <= j:
            while d(a[i]) < pivot: i += 1
            while d(a[j]) > pivot: j -= 1
            if i <= j:
                a[i], a[j] = a[j], a[i]
                i += 1
                j -= 1
        if target <= j: hi = j
        elif target >= i: lo = i
        else: break
    return a[:k]`,
};

export const phases = QUICKSELECT_PHASES;
export function trace({ points, k }) {
  const d = p => p[0] * p[0] + p[1] * p[1];
  const run = quickselectRun(points, k - 1, d, {
    start: `Find the ${k} closest points by squared distance.`,
    done: sorted => sorted[k - 1],
  });
  const top = run.frames.at(-1).array.slice(0, k).sort((x, y) => d(x) - d(y));
  return { result: top, frames: [...run.frames.slice(0, -1), { phase: 'done', result: top, message: `${k} closest points kept.` }] };
}

export function solveAlternate(input) {
  return trace(input).result;
}
