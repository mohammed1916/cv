// Pure JavaScript: scene narration and fixed edge-case inputs. No JSX here.
import { buildTrace } from './algorithm.js'

const ten = Array.from({ length: 30 }, () => 1)
const twenty = Array.from({ length: 20 }, () => 2)
const thirty = Array.from({ length: 10 }, () => 3)

// Each requirement scene owns one fixed input. The last sentence states the answer the solver must return.
export const EDGE_CASES = {
  'minimal-input': {
    input: { arr: [4], k: 1 }, answer: 0,
    sentences: ['The smallest legal array holds one value, and k can still be 1.', 'Removing that single copy leaves no value behind.'],
  },
  'no-removals': {
    input: { arr: [1, 2, 3], k: 0 }, answer: 3,
    sentences: ['When k is 0, nothing is deleted, so every distinct value stays.', 'The removal loop never subtracts anything from the budget.'],
  },
  'remove-everything': {
    input: { arr: [6, 6, 6], k: 3 }, answer: 0,
    sentences: ['When k equals the length of arr, every element is deleted.', 'The only value is then removed in full, so nothing is left.'],
  },
  'partial-group': {
    input: { arr: [5, 5, 5, 9, 9], k: 1 }, answer: 2,
    sentences: ['The smallest group has two copies, but the budget is only one.', 'A single copy cannot make its value vanish, so both values stay.'],
  },
  'exact-group': {
    input: { arr: [2, 2, 8, 8, 8], k: 2 }, answer: 1,
    sentences: ['Here k matches the smallest group exactly: two removals delete both copies of 2.', 'Nothing is left for the group of three, so the value 8 stays.'],
  },
  'equal-counts': {
    input: { arr: [1, 1, 2, 2, 3, 3], k: 3 }, answer: 2,
    sentences: ['Three values each have two copies, so each one is an equally cheap choice.', 'The budget removes one whole group, and the single removal left cannot cover another.'],
  },
  'all-distinct': {
    input: { arr: [10, 20, 30, 40, 50], k: 3 }, answer: 2,
    sentences: ['Every value appears once, so each removal deletes a whole value.', 'Three removals therefore take out three values from the five.'],
  },
  'dominant-value': {
    input: { arr: [1, 2, 3, 4, 4, 4, 4, 4], k: 4 }, answer: 1,
    sentences: ['One value has five copies, and three singletons sit beside it.', 'The three singletons use three of the four removals, and the last removal cannot reach the group of five.'],
  },
  'negative-and-zero': {
    input: { arr: [-1, -1, 0, 0, 0, 3], k: 2 }, answer: 2,
    sentences: ['Negative numbers and zero are ordinary values in the count map.', 'The lone 3 is removed with one deletion, and the two copies of -1 are too many for the one that remains.'],
  },
  'largest-input': {
    input: { arr: [...ten, ...twenty, ...thirty], k: 25 }, answer: 2,
    sentences: ['The largest accepted array has 60 values, with 30 ones, 20 twos and 10 threes.', 'The budget of 25 clears the 10 threes and leaves 15, which is not enough for the 20 twos.'],
  },
}

// Text scenes. Each entry returns 2 to 4 full sentences and may read the run it is given.
const TEXT = {
  'input-output': run => [
    `The input is an object with arr, a list of ${run.input.arr.length} values, and k, the number of removals.`,
    `For this run k is ${run.input.k}, and the output is one integer: how many distinct values remain.`,
    'Exactly k elements must be deleted, so the budget is spent in full.',
  ],
  goal: () => [
    'The goal is to leave as few distinct values as possible.',
    'A value is gone only when every one of its copies is deleted.',
    'So the real choice is which whole values to erase within the budget k.',
  ],
  'why-count-first': () => [
    'Before deciding anything, the method needs to know how many copies each value has.',
    'A value disappears only when its count reaches zero, so that count is the price of erasing the value.',
    'Counting therefore turns the array into a list of prices.',
  ],
  'why-smallest-first': () => [
    'Each fully erased value lowers the distinct count by exactly one, whatever its group size.',
    'Since every erase is worth the same, cheap groups let the budget remove more values.',
    'Sorting the counts puts the cheapest groups first.',
  ],
  'why-stop-at-first-miss': () => [
    'The counts are sorted from smallest to largest, so after a group fails, every later group is at least as large.',
    'A partial delete cannot reduce the distinct count, so the leftover budget gains nothing.',
    'That is why the loop may stop at the first group that does not fit.',
  ],
  'alt-brute-force': () => [
    'Brute force tries every choice of exactly k positions to delete and keeps the smallest distinct count.',
    'There are C(n, k) such choices, and each one needs a pass to count what remains.',
    'It is correct but grows far too fast once n reaches the largest allowed size.',
  ],
  'alt-min-heap': () => [
    'A min-heap of group counts can pop the smallest group, spend its copies, and repeat until the budget runs out.',
    'It makes the same greedy choices as sorting, with the heap doing the ordering.',
    'Building and popping cost O(d log d) for d distinct values, which is no better than sorting here.',
  ],
  'alt-bucket-count': () => [
    'Bucket the values by count, with slot c listing every value that has c copies.',
    'Scanning the slots from one copy upward needs no comparison sort, so the time is O(n).',
    'It needs an array of length n + 1 and is less direct to read, so it is a sensible upgrade rather than the first version.',
  ],
  'choose-sort-counts': () => [
    'The chosen method sorts the counts and scans them once, which is O(n log n) and easy to follow.',
    'The sorted list is exactly what the walkthrough displays, so each decision is visible.',
    'The bucket version is faster on paper, but sorting keeps the reasoning short and clear.',
  ],
}

const DEFAULT_INPUT = { arr: [5, 5, 4, 3, 3, 3], k: 2 }

// Implementation scenes: each maps to one trace phase.
const IMPLEMENTATION = {
  setup: 'start',
  tally: 'count',
  'sort-counts': 'sort',
  'remove-group': 'remove',
  'stop-early': 'stop',
  'return-count': 'done',
}

const FALLBACK = {
  remove: 'No whole group fits the budget for this input, so nothing is removed. The remove step is skipped here. The stop step shows why the loop ends.',
  stop: 'This input never stops early, because every group fits in the budget. The stop step is skipped here. Try a smaller k to see the loop stop.',
}

function narrate(id, frame, group, run) {
  const s = frame.snapshot
  switch (id) {
    case 'start': return `The removal budget starts at ${run.input.k}. The value-to-count map is empty before the array is read. Nothing has been removed yet.`
    case 'count': return `Read each value and add one to its count. This pass found ${s.counts.length} distinct value(s), with counts ${s.counts.map(c => c.count).join(', ')}. The counts describe the price of each value.`
    case 'sort': return `Sort the counts from smallest to largest. The sorted order is ${s.sorted.join(', ')}, so the cheapest groups come first.`
    case 'remove': return `Delete every copy of the group with ${group} copies. ${s.left} removal(s) are left. The distinct count drops to ${s.unique}.`
    case 'stop': return `The next group has ${group} copies, but only ${s.left} removal(s) are left. A partial delete would leave that value present, so the loop stops. ${s.unique} distinct value(s) remain.`
    case 'done': {
      const stopped = run.frames.some(f => f.phase === 'stop')
      return `The function returns ${frame.result}. ${stopped ? 'The loop stopped before every group was removed.' : 'Every group was removed, so nothing is left.'} That number is the answer.`
    }
    default: return frame.message
  }
}

function implementationBeats(scene, run) {
  const kind = IMPLEMENTATION[scene.id]
  const sorted = run.frames.find(f => f.phase === 'sort')?.snapshot.sorted ?? []
  const beats = []
  let removedBefore = 0
  for (const frame of run.frames) {
    const group = frame.phase === 'remove' || frame.phase === 'stop' ? sorted[removedBefore] : undefined
    if (frame.phase === 'remove') removedBefore++
    if (frame.phase !== kind) continue
    beats.push({ title: scene.title, narration: narrate(frame.phase === 'done' ? 'done' : frame.phase, frame, group, run), step: frame })
  }
  if (!beats.length) beats.push({ title: scene.title, narration: FALLBACK[kind], fallback: true })
  return beats
}

export function getLearningSteps({ scene, run }) {
  const edge = EDGE_CASES[scene.id]
  if (edge) {
    return [{ title: scene.title, narration: [...edge.sentences, `The answer is ${edge.answer}.`].join(' '), input: edge.input }]
  }
  const current = run ?? buildTrace(DEFAULT_INPUT)
  if (IMPLEMENTATION[scene.id]) return implementationBeats(scene, current)
  if (TEXT[scene.id]) return [{ title: scene.title, narration: TEXT[scene.id](current).join(' ') }]
  return []
}

export { DEFAULT_INPUT }
