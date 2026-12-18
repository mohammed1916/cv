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

// Same algorithm, recording one frame per partition pass: the window, the pivot, and the array after the pass.
export function quickselectTrace(values, index, key = x => x) {
  const a = [...values];
  const frames = [];
  let lo = 0, hi = a.length - 1;
  while (lo < hi) {
    const pivot = key(a[(lo + hi) >> 1]);
    let i = lo, j = hi;
    while (i <= j) {
      while (key(a[i]) < pivot) i++;
      while (key(a[j]) > pivot) j--;
      if (i <= j) { [a[i], a[j]] = [a[j], a[i]]; i++; j--; }
    }
    frames.push({ phase: 'partition', lo, hi, pivot: a[(lo + hi) >> 1], array: [...a], boundary: j });
    if (index <= j) { hi = j; frames.push({ phase: 'narrow', lo, hi, index, message: `Target rank ${index} is on the left: keep [${lo}..${hi}].` }); }
    else if (index >= i) { lo = i; frames.push({ phase: 'narrow', lo, hi, index, message: `Target rank ${index} is on the right: keep [${lo}..${hi}].` }); }
    else { frames.push({ phase: 'narrow', lo, hi, index, message: `Target rank ${index} sits between the two sides: it is in place.` }); break; }
  }
  return { sorted: a, frames };
}

export const QUICKSELECT_PHASES = [
  { id: 'start', label: 'Set up', description: 'Pick the rank we need: the kth largest is ascending rank length − k.' },
  { id: 'partition', label: 'Partition', description: 'Choose a pivot and move smaller values left and larger values right.' },
  { id: 'narrow', label: 'Narrow', description: 'Keep only the side that contains the target rank.' },
  { id: 'done', label: 'Answer', description: 'The target rank now holds its value.' },
];

// Wrap quickselectTrace with a start frame and a done frame, and return the result.
export function quickselectRun(values, index, key, { start, done }) {
  const { sorted, frames } = quickselectTrace(values, index, key);
  const result = done(sorted, index);
  return {
    result,
    frames: [{ phase: 'start', message: start }, ...frames, { phase: 'done', array: sorted, result, message: `Answer ${JSON.stringify(result)}.` }],
  };
}

export const quickselectPython =`def quickselect(a, k):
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
