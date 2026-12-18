// Quickselect: place the element of rank `index` (0-based, ascending) at that position in place,
// with everything smaller on its left and everything larger on its right. Expected O(n) time.
// Deterministic middle pivot; the arrays used by the visualizer are small, so worst-case inputs
// are not a practical concern here.
export function quickselect(values, index, key = x => x) {
  const a = [...values];
  let lo = 0, hi = a.length - 1;
  while (lo < hi) {
    const pivot = key(a[(lo + hi) >> 1]);
    let i = lo, j = hi;
    while (i <= j) {
      while (key(a[i]) < pivot) i++;
      while (key(a[j]) > pivot) j--;
      if (i <= j) { [a[i], a[j]] = [a[j], a[i]]; i++; j--; }
    }
    if (index <= j) hi = j;
    else if (index >= i) lo = i;
    else break;
  }
  return a;
}

export const quickselectPython = `def quickselect(a, k):
    # k-th smallest (0-based) in expected O(n)
    lo, hi = 0, len(a) - 1
    while lo < hi:
        pivot = a[(lo + hi) // 2]
        i, j = lo, hi
        while i <= j:
            while a[i] < pivot: i += 1
            while a[j] > pivot: j -= 1
            if i <= j:
                a[i], a[j] = a[j], a[i]
                i += 1
                j -= 1
        if k <= j: hi = j
        elif k >= i: lo = i
        else: break
    return a[k]`;
