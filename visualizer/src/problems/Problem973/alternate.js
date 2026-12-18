import { quickselect } from '../families/quickselect/quickselect.js';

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

export function solveAlternate({ points, k }) {
  const d = p => p[0] * p[0] + p[1] * p[1];
  const top = quickselect(points, k - 1, d).slice(0, k);
  return top.sort((x, y) => d(x) - d(y));
}
