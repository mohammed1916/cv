// Scene content for the guided story. Pure JS: no JSX here.
import { buildTrace } from './algorithm.js'

// Fixed inputs for the requirement scenes. Each one shows a different rule or edge case.
export const EDGE_EXAMPLES = {
  'two-values': { arr: [3, 8], answer: true },
  'constant-run': { arr: [5, 5, 5], answer: true },
  'repeats-break-progression': { arr: [1, 1, 2], answer: false },
  'negative-values': { arr: [9, 3, -3, -9], answer: true },
  'value-extremes': { arr: [100, -50, -100, 0, 50], answer: true },
  'early-mismatch': { arr: [10, 2, 7, 4], answer: false },
  'late-mismatch': { arr: [8, 1, 3, 5, 7], answer: false },
  'maximum-length': { arr: [0, -70, 10, -100, -40, -10, -90, -20, -50, -80, -30, -60], answer: true },
  'shuffled-input': { arr: [14, -6, 6, 2, 10, -2], answer: true },
}

const fmt = values => `[${values.join(', ')}]`
const gapsOf = sorted => sorted.slice(1).map((v, i) => v - sorted[i])

function exampleFacts(arr) {
  const sorted = [...arr].sort((a, b) => a - b)
  const gaps = gapsOf(sorted)
  const run = buildTrace({ arr })
  return { arr, sorted, gaps, step: sorted[1] - sorted[0], answer: run.result, run }
}

// Requirement lines: the rule first, then the example's sorted values and gaps, then the answer.
const EDGE_LINES = {
  'two-values': ex => ['With two values there is exactly one gap, and a single gap always matches itself.', `Sorted, ${fmt(ex.arr)} becomes ${fmt(ex.sorted)} with the one gap ${ex.step}.`],
  'constant-run': ex => ['When every value is equal, every gap is zero, so the zero step matches everywhere.', `Sorted, ${fmt(ex.arr)} stays ${fmt(ex.sorted)} and every gap is ${ex.step}.`],
  'repeats-break-progression': ex => ['A repeated value still produces a gap, and a zero gap must match every other gap.', `Sorted, ${fmt(ex.arr)} becomes ${fmt(ex.sorted)} with gaps ${fmt(ex.gaps)}.`],
  'negative-values': ex => ['Negative values sort below zero, and the gaps are still plain differences between neighbours.', `Sorted, ${fmt(ex.arr)} becomes ${fmt(ex.sorted)} with gaps ${fmt(ex.gaps)}.`],
  'value-extremes': ex => ['Values at the limits of the range give large gaps, but the same comparison applies.', `Sorted, ${fmt(ex.arr)} becomes ${fmt(ex.sorted)} with every gap ${ex.step}.`],
  'early-mismatch': ex => ['A mismatch at the first comparison ends the check at once, so later values are not needed.', `Sorted, ${fmt(ex.arr)} becomes ${fmt(ex.sorted)}; the gap ${ex.gaps[1]} differs from the first gap ${ex.step}.`],
  'late-mismatch': ex => ['Most gaps can match, and one later mismatch still rules the sequence out.', `Sorted, ${fmt(ex.arr)} becomes ${fmt(ex.sorted)} with gaps ${fmt(ex.gaps)}, and the last gap differs.`],
  'maximum-length': ex => ['Twelve values is the largest input the visual accepts, and the same single pass covers all of them.', `Sorted, the values step up by ${ex.step} from ${ex.sorted[0]} to ${ex.sorted.at(-1)}.`],
  'shuffled-input': ex => ['The order in the input does not matter, because sorting puts the values in order first.', `Given as ${fmt(ex.arr)}, the values sort to ${fmt(ex.sorted)} with every gap ${ex.step}.`],
}

const INTUITION = {
  'sorted-order-is-forced': 'Before any check, the method sorts the values. If the values form a progression with a positive step, reading them in increasing order gives that progression. So the sorted order is the only order worth testing, up to reversal, and sorting loses no possibility.',
  'first-gap-sets-target': 'The first two sorted values fix the step, because every neighbouring pair in a progression differs by that same amount. One number is therefore learned before the check begins. Each later gap is then compared against it.',
  'one-mismatch-decides': 'A progression needs every neighbouring gap equal to the step, so a single different gap is enough to refute it. There is no need to look for a second problem. Passing every comparison is what proves the answer is true.',
}

const ALTERNATIVES = {
  'brute-force-orders': 'Try every order of the n values and test each one for equal gaps. There are n factorial orders, so the cost is O(n × n!) time, practical only for tiny inputs. It is the simplest idea to state and the slowest to run.',
  'min-max-set': 'A progression from the smallest to the largest value has step (max − min) ÷ (n − 1), which must be a whole number. Then every min + k × step must appear in a set of the values. This takes O(n) expected time and O(n) space, but it needs a special case when all values are equal.',
  'sort-then-gaps': 'Sort the values, then compare each neighbouring gap with the first one. Sorting costs O(n log n) time and the check is one pass, with O(n) space for the sorted copy. It is short to write and its reason is one sentence.',
}

const SELECTION = 'Sorting and comparing gaps is the chosen approach. It is simple to explain, its reason follows directly from the intuition, and repeats and negatives need no extra rules. The min-max set method is asymptotically faster but needs more care, while brute force is useful only as a check on tiny inputs.'

const STEP_KINDS = { 'set-up': 'start', 'sort-values': 'sort', 'compare-gaps': 'compare', 'report-answer': 'done' }

const DEFAULT_RUN = () => buildTrace({ arr: [7, 1, 5, 9, 3] })

export function getLearningSteps({ scene, run }) {
  const current = run?.frames ? run : DEFAULT_RUN()
  const id = scene.id

  if (EDGE_EXAMPLES[id]) {
    const ex = exampleFacts(EDGE_EXAMPLES[id].arr)
    const lines = EDGE_LINES[id](ex)
    const narration = [...lines, `The answer is ${ex.answer}.`].join(' ')
    return [{ title: scene.title, narration, example: { arr: ex.arr, sorted: ex.sorted, gaps: ex.gaps, answer: ex.answer } }]
  }
  if (INTUITION[id]) return [{ title: scene.title, narration: INTUITION[id] }]
  if (ALTERNATIVES[id]) return [{ title: scene.title, narration: ALTERNATIVES[id] }]
  if (id === 'chosen-approach') return [{ title: scene.title, narration: SELECTION }]
  if (id === 'input-output') return [{
    title: scene.title, arr: current.input.arr,
    narration: `The input is an object with arr, a list of 2 to 12 integers from -100 to 100. For this run arr is ${fmt(current.input.arr)}. The output is true when the values can be arranged with equal gaps, and false otherwise.`,
  }]
  if (id === 'expected-answer') return [{
    title: scene.title, arr: current.input.arr,
    narration: `The task is a yes or no decision, not the arrangement itself. For this run the answer is ${current.result}. A true answer means the sorted values share one common gap.`,
  }]

  if (STEP_KINDS[id]) {
    const kind = STEP_KINDS[id]
    const frames = current.frames.filter(f => f.kind === kind)
    if (kind === 'compare' && frames.length === 0) return [{ title: scene.title, narration: 'No gap needs comparing for this input. Two values have a single gap, so this operation is skipped.' }]
    return frames.map(frame => {
      const snap = frame.snapshot
      let narration
      if (kind === 'start') narration = `${frame.message} The solver works on a sorted copy, so this order is not used directly.`
      else if (kind === 'sort') narration = `${frame.message} Sorting puts neighbours next to each other, so each gap is one subtraction.`
      else if (kind === 'compare') {
        const prev = snap.sorted[snap.pos - 1], cur = snap.sorted[snap.pos]
        narration = `The gap between ${prev} and ${cur} is ${snap.gap}, and the required step is ${snap.step}. ${snap.ok ? 'They match, so the check continues.' : 'They differ, so the check stops and the answer is false.'}`
      } else narration = `${frame.message} The answer is ${snap.ok}.`
      return { title: scene.title, narration, step: frame, sorted: snap.sorted }
    })
  }
  return [{ title: scene.title, narration: scene.title }]
}
