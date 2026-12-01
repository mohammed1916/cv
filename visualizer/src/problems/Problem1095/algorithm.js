export function parseInput(text) {
  const input = JSON.parse(text)
  if (!input || typeof input !== 'object' || !Array.isArray(input.mountain)) throw new Error('Use an object with a "mountain" array and a "target".')
  const { mountain, target } = input
  if (mountain.length < 3 || mountain.length > 40) throw new Error('mountain holds 3 to 40 integers.')
  if (mountain.some(v => !Number.isInteger(v) || v < 0 || v > 100)) throw new Error('Each value is an integer from 0 to 100.')
  if (!Number.isInteger(target) || target < 0 || target > 100) throw new Error('target is an integer from 0 to 100.')
  let peak = 0
  while (peak + 1 < mountain.length && mountain[peak] < mountain[peak + 1]) peak++
  if (peak === 0 || peak === mountain.length - 1) throw new Error('A mountain must rise to a peak strictly inside the array.')
  for (let i = peak; i + 1 < mountain.length; i++) {
    if (mountain[i] <= mountain[i + 1]) throw new Error('A mountain must strictly decrease after its peak.')
  }
  return { mountain, target }
}

// Each line of JavaScript is paired with the Python line on the same row.
const LINES = [
  ['function findInMountain(mountain, target) {', 'def find_in_mountain(mountain, target):'],
  ['  const n = mountain.length', '    n = len(mountain)'],
  ['  let lo = 0, hi = n - 1', '    lo, hi = 0, n - 1'],
  ['  while (lo < hi) {', '    while lo < hi:'],
  ['    const mid = (lo + hi) >> 1', '        mid = (lo + hi) // 2'],
  ['    if (mountain[mid] < mountain[mid + 1]) lo = mid + 1', '        if mountain[mid] < mountain[mid + 1]: lo = mid + 1'],
  ['    else hi = mid', '        else: hi = mid'],
  ['  }', ''],
  ['  const peak = lo', '    peak = lo'],
  ['  lo = 0; hi = peak', '    lo, hi = 0, peak'],
  ['  while (lo <= hi) {', '    while lo <= hi:'],
  ['    const mid = (lo + hi) >> 1', '        mid = (lo + hi) // 2'],
  ['    if (mountain[mid] === target) return mid', '        if mountain[mid] == target: return mid'],
  ['    if (mountain[mid] < target) lo = mid + 1', '        if mountain[mid] < target: lo = mid + 1'],
  ['    else hi = mid - 1', '        else: hi = mid - 1'],
  ['  }', ''],
  ['  lo = peak + 1; hi = n - 1', '    lo, hi = peak + 1, n - 1'],
  ['  while (lo <= hi) {', '    while lo <= hi:'],
  ['    const mid = (lo + hi) >> 1', '        mid = (lo + hi) // 2'],
  ['    if (mountain[mid] === target) return mid', '        if mountain[mid] == target: return mid'],
  ['    if (mountain[mid] > target) lo = mid + 1', '        if mountain[mid] > target: lo = mid + 1'],
  ['    else hi = mid - 1', '        else: hi = mid - 1'],
  ['  }', ''],
  ['  return -1', '    return -1'],
  ['}', ''],
]
const codeLines = LINES.map(([js]) => js)
export const code = codeLines.map((text, index) => ({ line: index + 1, text }))
const L = s => codeLines.findIndex(c => c.includes(s)) + 1
export const python = LINES.map(([, py]) => py).join('\n')
const P = s => python.split('\n').findIndex(l => l.includes(s)) + 1

export function buildTrace(input) {
  const { mountain: arr, target } = input
  const frames = []
  let lo = 0
  let hi = arr.length - 1
  frames.push({ phase: 'start', pythonLine: P('n = len'), activeLine: L('const n = mountain.length'), lo, hi, mid: -1, peak: -1, found: -1, why: `We binary search for the peak, then binary search one slope for ${target}. The loop repeats until the range is empty or the target is found. The peak search starts with the whole array, indices 0 to ${arr.length - 1}.`, compare: null, message: `Search the whole array of length ${arr.length} for the peak.` })
  while (lo < hi) {
    const mid = (lo + hi) >> 1
    const rising = arr[mid] < arr[mid + 1]
    frames.push({ phase: 'peak', pythonLine: P('if mountain[mid] < mountain[mid + 1]'), activeLine: L('if (mountain[mid] < mountain[mid + 1])'), lo, hi, mid, peak: -1, found: -1,
      why: rising ? `Index ${mid} is still on the rising side, because ${arr[mid]} is below its right neighbor ${arr[mid + 1]}. The peak lies strictly to the right, so lo moves past ${mid}.` : `Index ${mid} is on the falling side or at the peak, because ${arr[mid]} is not below its right neighbor ${arr[mid + 1]}. The peak is at ${mid} or to its left, so hi moves to ${mid}.`,
      compare: { left: { label: 'Value at mid', value: arr[mid] }, right: { label: 'Right neighbor', value: arr[mid + 1] }, op: rising ? '<' : '>=', verdict: rising ? 'Still rising, so search right.' : 'Not rising, so search left.' },
      message: `Middle ${mid} has value ${arr[mid]} and its right neighbor ${arr[mid + 1]}.` })
    if (arr[mid] < arr[mid + 1]) lo = mid + 1
    else hi = mid
  }
  const peak = lo
  frames.push({ phase: 'peak', pythonLine: P('peak = lo'), activeLine: L('const peak = lo'), lo, hi, mid: -1, peak, found: -1, why: `The loop stops here because lo and hi have met. Every index before ${peak} rises and every index after falls, so ${peak} is the peak.`, compare: null, message: `The peak is at index ${peak}.` })
  let found = -1
  lo = 0
  hi = peak
  while (lo <= hi && found === -1) {
    const mid = (lo + hi) >> 1
    const v = arr[mid]
    frames.push({ phase: 'ascending', pythonLine: P('while lo <= hi'), activeLine: L('while (lo <= hi)'), lo, hi, mid, peak, found: -1,
      why: v === target ? `Index ${mid} holds ${target}, so this is a match on the rising side.` : v < target ? `The rising side is increasing, and ${v} at index ${mid} is below ${target}. The answer must lie to the right, so lo moves to ${mid + 1}.` : `The rising side is increasing, and ${v} at index ${mid} is above ${target}. The answer must lie to the left, so hi moves to ${mid - 1}.`,
      compare: { left: { label: 'Value at mid', value: v }, right: { label: 'Target', value: target }, op: v === target ? '=' : v < target ? '<' : '>', verdict: v === target ? 'Match, so the search stops.' : v < target ? 'Too small, so search right.' : 'Too large, so search left.' },
      message: `Ascending part: compare index ${mid} (value ${arr[mid]}) with ${target}.` })
    if (arr[mid] === target) found = mid
    else if (arr[mid] < target) lo = mid + 1
    else hi = mid - 1
  }
  if (found === -1) {
    lo = peak + 1
    hi = arr.length - 1
    while (lo <= hi && found === -1) {
      const mid = (lo + hi) >> 1
      const v = arr[mid]
      frames.push({ phase: 'descending', pythonLine: P('lo, hi = peak + 1'), activeLine: L('lo = peak + 1'), lo, hi, mid, peak, found: -1,
        why: `The ascending search ended with no match, so ${target} is not on the rising side. The falling side is searched next, from index ${peak + 1} to ${arr.length - 1}. Index ${mid} holds ${v}.`,
        compare: { left: { label: 'Value at mid', value: v }, right: { label: 'Target', value: target }, op: v === target ? '=' : v > target ? '>' : '<', verdict: v === target ? 'Match, so the search stops.' : v > target ? 'Still too large on the falling side, so search right.' : 'Too small on the falling side, so search left.' },
        message: `Descending part: compare index ${mid} (value ${arr[mid]}) with ${target}.` })
      if (arr[mid] === target) found = mid
      else if (arr[mid] > target) lo = mid + 1
      else hi = mid - 1
    }
  }
  frames.push({ phase: 'done', pythonLine: found === -1 ? P('return -1') : P('if mountain[mid] == target: return mid'), activeLine: found === -1 ? L('return -1') : L('if (mountain[mid] === target) return mid'), lo: -1, hi: -1, mid: -1, peak, found,
    why: found === -1 ? `The loop stops here because both binary searches ran out of range without a match. ${target} is not in the mountain, so the answer is -1.` : `The loop stops here because index ${found} holds ${target}. The rising side is searched before the falling side, so an earlier match there is always the smaller index.`,
    compare: null, message: found === -1 ? `${target} is not in the mountain.` : `${target} first appears at index ${found}.` })
  return { input, result: found, frames }
}
