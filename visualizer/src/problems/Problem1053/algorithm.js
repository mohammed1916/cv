export const phases = [
  { id: 'start', label: 'Start', description: 'Read the arrangement. We want the largest arrangement that is still smaller, using at most one swap.' },
  { id: 'scan', label: 'Find pivot', description: 'Scan from the right for the first position whose value is larger than the value after it.' },
  { id: 'pivot', label: 'Pivot found', description: 'This position is the rightmost place where a smaller arrangement can start.' },
  { id: 'partner', label: 'Pick partner', description: 'In the suffix, take the largest value that is still smaller than the pivot value.' },
  { id: 'duplicate', label: 'Leftmost copy', description: 'If that value repeats, use its leftmost copy so the larger value moves as far left as possible.' },
  { id: 'swap', label: 'Swap', description: 'Swap the pivot with the chosen partner.' },
  { id: 'done', label: 'Complete', description: 'The arrangement after the swap is the answer, or the input itself when no smaller one exists.' },
]

export function parseInput(text) {
  const data = JSON.parse(text)
  if (!data || typeof data !== 'object' || !Array.isArray(data.arr)) {
    throw new Error('Use an object with an arr array, for example {"arr":[3,1,2]}.')
  }
  const { arr } = data
  if (arr.length < 1 || arr.length > 40) throw new Error('arr must have 1 to 40 values.')
  if (!arr.every(v => Number.isInteger(v) && v >= 1 && v <= 100)) throw new Error('Each value must be an integer from 1 to 100.')
  return { arr }
}

// Each line of JavaScript is paired with the Python line on the same row.
const LINES = [
  ['function previousPermutationWithOneSwap(arr) {', 'def previous_permutation(arr):'],
  ['  let i = arr.length - 2', '    i = len(arr) - 2'],
  ['  while (i >= 0 && arr[i] <= arr[i + 1]) i--', '    while i >= 0 and arr[i] <= arr[i + 1]: i -= 1'],
  ['  if (i < 0) return arr', '    if i < 0: return arr'],
  ['  let j = arr.length - 1', '    j = len(arr) - 1'],
  ['  while (arr[j] >= arr[i]) j--', '    while arr[j] >= arr[i]: j -= 1'],
  ['  let k = j', '    k = j'],
  ['  while (arr[k - 1] === arr[j]) k--', '    while arr[k - 1] == arr[j]: k -= 1'],
  ['  ;[arr[i], arr[k]] = [arr[k], arr[i]]', '    arr[i], arr[k] = arr[k], arr[i]'],
  ['  return arr', '    return arr'],
  ['}', ''],
]
const codeLines = LINES.map(([js]) => js)
export const code = codeLines.map((text, index) => ({ line: index + 1, text }))
const L = s => codeLines.findIndex(c => c.includes(s)) + 1
export const python = LINES.map(([, py]) => py).join('\n')
const P = s => python.split('\n').findIndex(l => l.includes(s)) + 1

export function buildTrace(input) {
  const frames = []
  const arr = [...input.arr]
  const snap = (extra = {}) => ({ arr: [...arr], i: -1, j: -1, k: -1, swapped: null, ...extra })
  const at = (phase, pythonLine, activeLine, message, extra, opts = {}) => frames.push({ phase, pythonLine, activeLine, message, snapshot: snap(extra), ...opts })

  at('start', P('i = len(arr) - 2'), L('let i = arr.length - 2'), `Start with [${arr.join(', ')}]. The goal is the largest arrangement that is still smaller, using at most one swap.`, undefined, {
    why: `We do this step and repeat it, moving left from the end, until the first descent is found or the start is reached. The goal is the largest arrangement that is still smaller, using one swap at most.`,
  })

  // The suffix after the pivot is nondecreasing, so scanning from the right finds the pivot first.
  let i = arr.length - 2
  while (i >= 0) {
    at('scan', P('while i >= 0 and'), L('while (i >= 0'), `Compare arr[${i}] = ${arr[i]} with arr[${i + 1}] = ${arr[i + 1]}. ${arr[i] > arr[i + 1] ? 'The left value is larger, so this is the pivot.' : 'The left value is not larger, so move left.'}`, { i }, {
      why: `The scan checks the pair at positions ${i} and ${i + 1}. A smaller arrangement must change the rightmost position that can be made smaller, so we look for a left value larger than its right neighbour.`,
      compare: { left: { label: `arr[${i}]`, value: arr[i] }, right: { label: `arr[${i + 1}]`, value: arr[i + 1] }, op: arr[i] > arr[i + 1] ? '>' : '<=', verdict: arr[i] > arr[i + 1] ? 'The left value is larger, so this is the pivot.' : 'Not larger, so keep moving left.' },
    })
    if (arr[i] > arr[i + 1]) break
    i -= 1
  }

  if (i < 0) {
    at('pivot', P('if i < 0'), L('if (i < 0)'), 'No position has a larger value before a smaller one. The arrangement is already the smallest, so it is returned unchanged.', undefined, {
      why: 'The loop stops here because the scan reached the start without finding a larger value before a smaller one. No pivot exists, so no swap can make the arrangement smaller.',
    })
    at('done', P('return arr'), L('return arr'), 'No single swap makes it smaller, so the answer is the input itself.', undefined, {
      why: 'With no pivot there is nothing to change, so the input is returned as it is.',
    })
    return { input, result: [...arr], frames }
  }
  at('pivot', P('j = len(arr) - 1'), L('let j = arr.length - 1'), `Position ${i} (value ${arr[i]}) is the pivot. Everything after it is nondecreasing.`, { i }, {
    why: `The scan stops at position ${i}, because it is larger than the value after it. The swap must start here, since it is the rightmost position that can be made smaller.`,
  })

  let j = arr.length - 1
  while (arr[j] >= arr[i]) {
    at('partner', P('while arr[j] >= arr[i]'), L('while (arr[j] >= arr[i])'), `arr[${j}] = ${arr[j]} is not below the pivot ${arr[i]}, so look further left.`, { i, j }, {
      why: `The partner must be smaller than the pivot. We move left from the end and skip values that are not below ${arr[i]}.`,
      compare: { left: { label: `arr[${j}]`, value: arr[j] }, right: { label: 'Pivot', value: arr[i] }, op: '>=', verdict: 'Not below the pivot, so look further left.' },
    })
    j -= 1
  }
  at('partner', P('while arr[j] >= arr[i]'), L('while (arr[j] >= arr[i])'), `arr[${j}] = ${arr[j]} is the largest value below the pivot ${arr[i]}. It is the best partner.`, { i, j }, {
    why: `The first value below the pivot, found from the right, is the largest such value in the suffix. Swapping in the largest smaller value gives the greatest smaller arrangement.`,
    compare: { left: { label: `arr[${j}]`, value: arr[j] }, right: { label: 'Pivot', value: arr[i] }, op: '<', verdict: 'Below the pivot, so it is the partner.' },
  })

  let k = j
  while (arr[k - 1] === arr[j]) {
    k -= 1
    at('duplicate', P('while arr[k - 1]'), L('while (arr[k - 1]'), `arr[${k}] also holds ${arr[j]}. Keep moving to its leftmost copy.`, { i, j, k }, {
      why: `The partner value ${arr[j]} repeats to its left. Using the leftmost copy keeps the larger value as far left as possible, so the arrangement is as large as it can be.`,
      compare: { left: { label: `arr[${k}]`, value: arr[k] }, right: { label: 'Partner value', value: arr[j] }, op: '==', verdict: 'Equal, so this copy belongs to the run. Check the position to its left.' },
    })
  }
  at('duplicate', P('k = j'), L('let k = j'), `Use the leftmost copy of ${arr[j]}, at position ${k}.`, { i, j, k }, {
    why: `The loop stops here because the value to the left of position ${k} is no longer ${arr[j]}, so position ${k} is the leftmost copy.`,
  })

  ;[arr[i], arr[k]] = [arr[k], arr[i]]
  at('swap', P('arr[i], arr[k] = arr[k]'), L('[arr[i], arr[k]]'), `Swap positions ${i} and ${k}. Now [${arr.join(', ')}].`, { i, j, k, swapped: [i, k] }, {
    why: `We do this step once: swap the pivot at position ${i} with the partner at position ${k}. Only these two values move, and the rest of the arrangement stays as it was.`,
  })
  at('done', P('return arr'), L('return arr'), `The arrangement [${arr.join(', ')}] is the answer.`, { i, j, k, swapped: [i, k] }, {
    why: 'The loop stops here because the one allowed swap has been made. The arrangement is returned.',
  })
  return { input, result: arr, frames }
}
