// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.

// Authored teaching inputs. None of them is copied from a problem statement.
export const edgeExamples = {
  smallestPair: [7, 7],
  manyPairs: [4, 4, 4, 4, 4, 4],
  oddCount: [1, 1, 2, 3, 3, 3],
  allDistinct: [2, 6, 9, 3],
  bounds: [9, 1, 9, 1],
  twoOdd: [1, 1, 1, 2, 2, 2],
}

// Count each value, and report the first value whose count is odd (if any).
export function tally(nums) {
  const counts = new Map()
  nums.forEach(x => counts.set(x, (counts.get(x) ?? 0) + 1))
  const odd = [...counts].find(([, c]) => c % 2 === 1) ?? null
  return { counts: [...counts], odd: odd ? { value: odd[0], count: odd[1] } : null, unique: !odd }
}

// Each trace phase is one implementation scene.
const PHASE_OF_SCENE = {
  'count-values': 'count',
  'check-parity': 'check',
  'return-result': 'done',
}

const TEXT = {
  'input-output': 'The input is a JSON array of an even number of integers. In this visualizer each value is from 1 to 9, and there are at most 16 values. The output is true when the values can be split into pairs of equal values, and false otherwise.',
  'expected-answer': 'The answer depends only on how many times each value occurs. For the current input, the result is shown below, and the trace shows how it is reached.',
  'pair-rule': 'A pair is two positions whose values are equal. Every position belongs to exactly one pair, so a value can only be paired with copies of itself.',
  'edge-smallest-pair': 'The smallest valid input has two values. If they are equal, they form one pair and the answer is true.',
  'edge-many-pairs-one-value': 'One value can form several pairs by itself. Six copies of the same value make three pairs, so the answer is true.',
  'edge-even-length-odd-count': 'An even total length does not guarantee an even count for each value. Here the length is six, but the value 3 occurs three times, which leaves one copy without a partner.',
  'edge-all-distinct': 'When every value is different, each count is one. An odd count means no pair exists, so the answer is false.',
  'edge-value-bounds': 'The smallest and largest values are ordinary keys in the count. Each value still needs an even count, and here both 1 and 9 occur twice.',
  'edge-two-odd-counts': 'Two different values can both have odd counts. One odd count is enough to make the answer false, so the scan stops at the first one.',
  'edge-maximum-length': 'The visualizer accepts up to 16 values, which is up to eight pairs. The same parity rule applies to a long array, so the trace stays readable.',
  'edge-odd-length-rejected': 'An odd number of values cannot be split into pairs at all. The input check rejects it before any step runs, so no count is taken.',
  'pairs-share-values': 'A pair is made of two equal values, so a pair never mixes two different values. This means each value must be able to pair up on its own.',
  'count-then-parity': 'Counting every value first gives the total for each one. Only then can the parity of each total be checked.',
  'leftover-blocks-pairing': 'A count that is odd always leaves one copy with no partner. A single leftover is enough to make the whole array impossible to pair.',
  'pairwise-scan': 'Comparing every two positions finds all matches directly. It is correct, but the number of comparisons grows with the square of the array length.',
  'sort-and-pair': 'After sorting, equal values sit next to each other. Checking neighbours in steps of two then finds the pairs, at the cost of the sort.',
  'count-parity': 'Counting each value once gives every count directly. Checking that each count is even then answers the question in one pass over the counts.',
  'chosen-strategy': 'Count with a map, then check each count for parity. The counting pass reads every value once, and the check reads every distinct value once.',
}

function countNarration(step) {
  if (step.index < 0) return `${step.message} Every value starts with no occurrences, because nothing has been read yet. The counts are not final until the last position is read.`
  return `${step.message} Each copy adds one to the running count for its value, because a pair needs two copies of the same value. The parity check depends on this total, so every position must be counted first.`
}

function checkNarration(step) {
  const verdict = step.odd
    ? 'This value cannot be fully paired, so the answer is false and the check stops here.'
    : 'This value pairs up completely, so the check moves on to the next value.'
  return `${step.message} An even count splits entirely into pairs of that value. ${verdict}`
}

function doneNarration(step) {
  return step.result
    ? 'Every value passed the parity check, so every copy has a partner. The array can be divided into equal pairs, so the answer is true.'
    : 'A value with an odd count was found, so one copy has to be left over. The answer is false.'
}

function narrate(step) {
  if (step.phase === 'count') return countNarration(step)
  if (step.phase === 'check') return checkNarration(step)
  return doneNarration(step)
}

// One beat per frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const phase = PHASE_OF_SCENE[scene.id]
  if (phase) {
    if (!run) return []
    const frames = run.frames.filter(frame => frame.phase === phase)
    if (frames.length) return frames.map(step => ({ title: scene.title, narration: narrate(step), step }))
    return [{ title: scene.title, narration: `${scene.title}. This phase has no step for the current input.` }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
