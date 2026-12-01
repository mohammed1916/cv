export const phases = [
  { id: 'start', label: 'Read copies', description: 'One copy is the array; k copies are placed end to end.' },
  { id: 'one-copy', label: 'Inside one copy', description: 'Kadane-style running sums find the best run that stays inside one copy, allowing empty.' },
  { id: 'totals', label: 'Edges and total', description: 'Best prefix and best suffix (both allowed empty), plus the sum of one copy.' },
  { id: 'combine', label: 'Combine copies', description: 'A run that crosses the boundary uses a suffix, complete middle copies, and a prefix. Middle copies help only when the total is positive.' },
  { id: 'done', label: 'Answer', description: 'Return the largest of the candidates.' },
]

export function parseInput(text) {
  const data = JSON.parse(text)
  const { arr, k } = data ?? {}
  if (!Array.isArray(arr) || arr.length < 1 || arr.length > 200) throw new Error('arr must be an array of 1 to 200 integers.')
  if (arr.some(v => !Number.isInteger(v) || Math.abs(v) > 10000)) throw new Error('Each value must be an integer with absolute value at most 10000.')
  if (!Number.isInteger(k) || k < 1 || k > 1000) throw new Error('k must be an integer from 1 to 1000.')
  return { arr, k }
}

export function buildTrace({ arr, k }) {
  const frames = []
  const snap = extra => ({ arr, k, ...extra })
  let single = 0
  let cur = 0
  frames.push({ phase: 'start', activeLine: 2, pythonLine: 2, why: `Idea: the best run is either inside one copy, or it crosses a copy boundary. We scan one copy, keep the larger candidate, and repeat only what the totals allow. Here nothing is scanned yet and the empty run is worth 0.`, compare: null, message: `Start with ${k} cop${k === 1 ? 'y' : 'ies'} of the array. The empty run gives 0 so far.`, snapshot: snap({ index: -1, single, cur }) })
  for (let i = 0; i < arr.length; i++) {
    const raw = cur + arr[i]
    cur = Math.max(0, raw)
    single = Math.max(single, cur)
    frames.push({ phase: 'one-copy', activeLine: 5, pythonLine: 4,
      why: `Element ${arr[i]} at index ${i} either extends the run before it or starts a fresh run. The run before plus ${arr[i]} is ${raw}, and a run below 0 is never kept, so the run ending here is ${cur}.`,
      compare: { left: { label: 'Run before plus this element', value: raw }, right: { label: 'Empty run', value: 0 }, op: raw > 0 ? '>' : '<=', verdict: raw > 0 ? 'Keep extending the run.' : 'Drop the run and restart from empty.' },
      message: `Element ${arr[i]} at ${i}: the best run ending here is ${cur} (empty allowed), and the best inside one copy is ${single}.`, snapshot: snap({ index: i, single, cur }) })
  }
  const total = arr.reduce((a, b) => a + b, 0)
  let run = 0
  let prefix = 0
  for (const x of arr) { run += x; prefix = Math.max(prefix, run) }
  run = 0
  let suffix = 0
  for (let i = arr.length - 1; i >= 0; i--) { run += arr[i]; suffix = Math.max(suffix, run) }
  frames.push({ phase: 'totals', activeLine: 8, pythonLine: 6, why: `Across k copies, the boundary pieces are the best suffix of one copy and the best prefix of the next. The total ${total} tells us whether whole middle copies can help. The prefix is ${prefix} and the suffix is ${suffix}, both allowed to be empty.`, compare: null, message: `One copy sums to ${total}. The best prefix is ${prefix} and the best suffix is ${suffix}, both allowed to be empty.`, snapshot: snap({ single, total, prefix, suffix }) })

  let result
  if (k === 1) {
    result = single
    frames.push({ phase: 'combine', activeLine: 21, pythonLine: 16, why: `With k = 1 the array is not repeated, so no run can cross a copy boundary. The loop stops here with the inside-one-copy answer ${single}.`, compare: null, message: 'With one copy there is no boundary to cross, so the inside-copy answer is final.', snapshot: snap({ single, total, prefix, suffix, result }) })
  } else if (total > 0) {
    result = Math.max(single, prefix + suffix + (k - 2) * total)
    frames.push({ phase: 'combine', activeLine: 22, pythonLine: 17, why: `The total is ${total}, which is above 0, so each middle copy adds ${total}. Use ${k - 2} middle copies on top of the boundary pieces.`, compare: { left: { label: 'Total of one copy', value: total }, right: { label: 'Zero', value: 0 }, op: '>', verdict: 'Positive, so middle copies help.' }, message: `The total is positive, so every middle copy helps. Candidate: ${prefix} + ${suffix} + ${k - 2} × ${total} = ${prefix + suffix + (k - 2) * total}.`, snapshot: snap({ single, total, prefix, suffix, result: null }) })
  } else {
    result = Math.max(single, prefix + suffix)
    frames.push({ phase: 'combine', activeLine: 23, pythonLine: 19, why: `The total is ${total}, which is not above 0, so adding middle copies never helps. The loop does not repeat; the answer uses only the two boundary pieces, ${prefix} and ${suffix}.`, compare: { left: { label: 'Total of one copy', value: total }, right: { label: 'Zero', value: 0 }, op: '<=', verdict: 'Not positive, so middle copies are skipped.' }, message: `The total is not positive, so only the two boundary pieces are combined: ${prefix} + ${suffix}.`, snapshot: snap({ single, total, prefix, suffix, result: null }) })
  }
  frames.push({ phase: 'done', activeLine: 24, pythonLine: 19, why: `Every candidate is compared and the largest wins: the answer is ${result}.`, compare: null, message: `The largest candidate is ${result}.`, snapshot: snap({ single, total, prefix, suffix, result }) })
  return { input: { arr, k }, result, frames }
}

export const code = `function kConcatenationMaxSum(arr, k) {
  let single = 0
  let cur = 0
  for (const x of arr) {
    cur = Math.max(0, cur + x)
    single = Math.max(single, cur)
  }
  const total = arr.reduce((a, b) => a + b, 0)
  let prefix = 0
  let run = 0
  for (const x of arr) {
    run += x
    prefix = Math.max(prefix, run)
  }
  let suffix = 0
  run = 0
  for (const x of [...arr].reverse()) {
    run += x
    suffix = Math.max(suffix, run)
  }
  if (k === 1) return single
  if (total > 0) return Math.max(single, prefix + suffix + (k - 2) * total)
  return Math.max(single, prefix + suffix)
}`.split('\n').map((text, index) => ({ line: index + 1, text }))

export const python = `def k_concatenation_max(arr, k):
    single = cur = 0
    for x in arr:
        cur = max(0, cur + x)
        single = max(single, cur)
    total = sum(arr)
    prefix = run = 0
    for x in arr:
        run += x
        prefix = max(prefix, run)
    suffix = run = 0
    for x in reversed(arr):
        run += x
        suffix = max(suffix, run)
    if k == 1:
        return single
    if total > 0:
        return max(single, prefix + suffix + (k - 2) * total)
    return max(single, prefix + suffix)`

export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 6, 5: 15, 6: 17, 7: 19 }
