// Reorder the list as front, back, front, back ... The solver splits the list at its middle with
// slow and fast pointers, reverses the second half, then weaves the two halves together.

export const phases = [
  { id: 'start', label: 'Start', description: 'Read the values in their original order. The output alternates between the front and the back.' },
  { id: 'find_mid', label: 'Find middle', description: 'A fast pointer moves two places for every one place of a slow pointer. Slow marks where the first half ends.' },
  { id: 'split', label: 'Split', description: 'The first half ends at the slow pointer; everything after it is the second half.' },
  { id: 'reverse', label: 'Reverse second half', description: 'Reverse the second half one value at a time, so its last value becomes the first one woven in.' },
  { id: 'weave', label: 'Weave halves', description: 'Take one value from the front half, then one from the reversed second half, until both are used.' },
  { id: 'done', label: 'Complete', description: 'The woven sequence is the reordered list.' },
]

// This view accepts 0 to 20 integers from -99 to 99. These are visual limits, not the
// problem's official constraints; the solver itself does not depend on them.
const MAX_VALUES = 20
const MAX_ABS = 99

export function parseInput(input) {
  let values = input
  if (typeof input === 'string') {
    try {
      values = JSON.parse(input)
    } catch {
      throw new Error('Enter a JSON list of integers, for example [1, 2, 3, 4].')
    }
  }
  if (!Array.isArray(values)) throw new Error('The input must be a JSON list.')
  if (values.length > MAX_VALUES) throw new Error(`This view shows up to ${MAX_VALUES} values.`)
  if (!values.every(v => Number.isInteger(v) && Math.abs(v) <= MAX_ABS)) {
    throw new Error(`Each value must be an integer from -${MAX_ABS} to ${MAX_ABS} in this view.`)
  }
  return [...values]
}

export function buildTrace(values) {
  const n = values.length
  const frames = []
  const frame = fields => frames.push({ n, slow: -1, fast: -1, split: null, firstHalf: null, second: null, reversing: null, result: [], compare: null, ...fields })

  frame({ why: `We find the middle, reverse the back half and weave the halves together, and repeat the weave until all ${n} value${n === 1 ? '' : 's'} are placed. The output takes from the front and the back in turn, so the middle of this list is needed first.`, phase: 'start', activeLine: 2, message: `The list has ${n} value${n === 1 ? '' : 's'}.` })
  if (n === 0) {
    frame({ why: 'An empty list has nothing to reorder.', phase: 'done', activeLine: 3, message: 'The list is empty, so the result is empty.' })
    return { input: values, result: [], frames }
  }

  let slow = 0
  let fast = 1
  frame({ why: 'Two pointers find the middle in one pass: the fast one moves twice as far.', phase: 'find_mid', activeLine: 4, slow, fast, message: 'Start slow at index 0 and fast at index 1.' })
  while (fast < n && fast + 1 < n) {
    slow += 1
    fast += 2
    frame({ why: `Slow steps one place to index ${slow}, while fast jumps two places to index ${fast}, so slow stays at the middle of the values seen so far.`, phase: 'find_mid', activeLine: 6, slow, fast, message: `Slow moves to index ${slow}; fast moves to index ${fast}.` })
  }
  frame({ why: `The loop stops here because fast + 1 (${fast + 1}) has reached n (${n}), so no full pair remains past slow.`, compare: { left: { label: 'fast + 1', value: fast + 1 }, right: { label: 'n', value: n }, op: '>=', verdict: 'No node is left after fast, so the search for the middle stops.' }, phase: 'find_mid', activeLine: 5, slow, fast,
    message: `The loop stops here: fast + 1 is ${fast + 1}, which is not less than ${n}.` })

  const split = slow + 1
  const firstHalf = values.slice(0, split)
  frame({ why: `The first half ends at index ${slow} (value ${values[slow]}), so the second half starts at index ${split}.`, phase: 'split', activeLine: 7, slow, fast, split, firstHalf: [...firstHalf], second: [],
    message: `The first half is ${firstHalf.length} value${firstHalf.length === 1 ? '' : 's'}; the second half has ${n - split}.` })

  const rawSecond = values.slice(split)
  const reversed = []
  if (rawSecond.length === 0) {
    frame({ why: 'An empty second half needs no reversal, so the check tests its size.', compare: { left: { label: 'Second half size', value: rawSecond.length }, right: { label: 'Zero', value: 0 }, op: '=', verdict: 'Empty, so there is nothing to reverse.' }, phase: 'reverse', activeLine: 8, split, firstHalf: [...firstHalf], second: [], reversing: [],
      message: 'The second half is empty, so there is nothing to reverse.' })
  }
  for (let k = rawSecond.length - 1; k >= 0; k--) {
    reversed.push(rawSecond[k])
    frame({ why: `Value ${rawSecond[k]} is the last value still in the back half, so it becomes the next value of the reversed part.`, phase: 'reverse', activeLine: 8, split, firstHalf: [...firstHalf], second: [], reversing: [...reversed],
      message: `Reversing: take ${rawSecond[k]} from the end, so the reversed part is [${reversed.join(', ')}].` })
  }

  const result = []
  for (let i = 0; i < split; i++) {
    result.push(values[i])
    frame({ why: `Value ${values[i]} is the next front value at index ${i}, so it goes into the result before its partner from the back.`, phase: 'weave', activeLine: 11, split, firstHalf: [...firstHalf], second: [...reversed], step: i, result: [...result],
      message: `Append ${values[i]} from the front.` })
    if (i < reversed.length) {
      result.push(reversed[i])
      frame({ why: `Value ${reversed[i]} is the next reversed back value, and it follows the front value at index ${i}.`, compare: { left: { label: 'Position i', value: i }, right: { label: 'Reversed length', value: reversed.length }, op: '<', verdict: 'A reversed value is left, so append it.' }, phase: 'weave', activeLine: 12, split, firstHalf: [...firstHalf], second: [...reversed], step: i, result: [...result],
        message: `Append ${reversed[i]} from the reversed back.` })
    }
  }

  frame({ why: `Every value is placed once, so the woven result [${result.join(', ')}] is the reordered list. The loop stops here because index ${split - 1} was the last front index.`, phase: 'done', activeLine: 13, split, firstHalf: [...firstHalf], second: [...reversed], result: [...result],
    message: `Reordered list: ${result.join(', ')}.` })
  return { input: values, result, frames }
}

export const code = [
  'FUNCTION reorderList(values)',
  '  n ← number of values',
  '  IF n = 0 THEN RETURN []',
  '  slow ← 0; fast ← 1',
  '  WHILE fast < n AND fast + 1 < n',
  '    slow ← slow + 1; fast ← fast + 2',
  '  split ← slow + 1',
  '  second ← reverse of values[split..n-1]',
  '  result ← empty list',
  '  FOR i FROM 0 TO split - 1',
  '    APPEND values[i] TO result',
  '    IF i < length(second) THEN APPEND second[i] TO result',
  '  RETURN result',
]
// Note: frames highlight line 8 while reversing; line 11 and 12 while weaving; line 13 when done.

export const python = `def reorder_list(values):
    n = len(values)
    if n == 0:
        return []
    slow, fast = 0, 1
    while fast < n and fast + 1 < n:
        slow += 1
        fast += 2
    split = slow + 1
    second = values[split:][::-1]
    result = []
    for i in range(split):
        result.append(values[i])
        if i < len(second):
            result.append(second[i])
    return result`

export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 5, 5: 6, 6: 7, 7: 9, 8: 10, 9: 11, 10: 12, 11: 13, 12: 15, 13: 16 }
