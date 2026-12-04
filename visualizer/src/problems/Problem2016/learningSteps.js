// Scene-to-frame mapping for the guided story. Pure JS (no JSX) so the node test can import it directly.
import { buildTrace, parseInput } from './algorithm.js'

// Authored teaching inputs. None of them is taken from a problem statement.
export const edgeExamples = {
  strictDecrease: [6, 5, 4, 3, 2],
  allEqual: [5, 5, 5],
  equalThenRise: [2, 2, 5],
  lateMinimum: [4, 9, 1],
  bestNotGlobalMin: [3, 8, 1, 5],
  twoEntries: [1, 1000],
}

// Each edge-case scene: the example it teaches and a sentence about why the answer comes out that way.
const EDGE = {
  'edge-strict-decrease': { example: 'strictDecrease', text: 'Every later value is smaller than the value before it, so no later value can exceed an earlier one.' },
  'edge-all-equal': { example: 'allEqual', text: 'Equal values do not form a positive difference. A pair must have the later value strictly larger.' },
  'edge-equal-then-rise': { example: 'equalThenRise', text: 'The second 2 does not exceed the first 2, so it adds no positive difference. The 5 after them pairs with an earlier 2 for a difference of 3.' },
  'edge-late-minimum': { example: 'lateMinimum', text: 'The 1 is the smallest value but comes last, so it can only be the later value. The only valid pair is 4 then 9.' },
  'edge-best-not-global-min': { example: 'bestNotGlobalMin', text: 'The global minimum 1 gives only 4 with the 5 after it, but the pair 3 then 8 gives 5, so the best pair does not use the global minimum.' },
  'edge-only-candidate': { example: 'twoEntries', text: 'With two values there is exactly one candidate pair. Here it is 1 then 1000, which gives the answer 999.' },
  'edge-value-bounds': { example: 'twoEntries', text: 'Values range from 1 to 1000, so the largest possible answer is 999. The pair 1 then 1000 reaches that bound.' },
  'edge-single-value': null,
}

const IMPLEMENTATION = {
  start: 'Set the best answer to -1 and the minimum to the first value.',
  scan: 'Compare the current value with the smallest earlier value.',
  update: 'Keep the smaller of the two values as the running minimum for the next step.',
  done: 'After the scan, the best difference is the answer.',
}

const TEXT = {
  'input-output': 'The input is a JSON array of 2 to 60 whole numbers from 1 to 1000. The output is the largest value nums[j] - nums[i] with i < j and nums[i] < nums[j], or -1 when no such pair exists.',
  'expected-answer': 'The answer is one number: the best positive difference, or -1 if the array never rises. For the current input, the trace below reports it.',
  'running-minimum': 'A later value can only be the larger end of a pair if something smaller came before it. Keeping the smallest value seen so far gives the best earlier partner for every position.',
  'candidate-per-value': 'For each current value, the only partner that matters is the smallest earlier value. Any other earlier value gives a smaller difference with the same current value.',
  'order-matters': 'Swapping two values changes which pair is valid, because the smaller value must come first. The scan keeps positions in order so this constraint is never lost.',
  'all-pairs': 'Checking every pair i < j is correct and easy to verify. It needs about n squared over two comparisons, so it is slow for long arrays.',
  'suffix-maximum': 'Scanning from the right and tracking the largest value to the right also works. It is equally linear, but it asks the mirror-image question for each value.',
  'sort-values': 'Sorting the values would lose their original positions, so a pair could appear in an order that is not allowed. Sorting is therefore not a valid shortcut here.',
  'chosen-strategy': 'Scan once from left to right, keeping the running minimum and the best difference. This is linear time and needs only two variables.',
}

// Scene-to-frame mapping. Implementation scenes take their beats from the trace frames with the same phase.
export function getLearningSteps({ scene, run }) {
  if (IMPLEMENTATION[scene.id]) {
    if (!run) return []
    const steps = run.frames.filter(frame => frame.phase === scene.id)
    return steps.map(step => ({
      title: scene.title,
      narration: `${IMPLEMENTATION[scene.id]} ${step.message}`,
      step,
    }))
  }
  if (scene.id === 'edge-single-value') {
    let message
    try { parseInput('[5]') } catch (error) { message = error.message }
    return [{ title: scene.title, narration: `A single value has no earlier value to pair with, so there is no difference to report. The input check rejects it with: ${message}` }]
  }
  if (EDGE[scene.id]) {
    const { example, text } = EDGE[scene.id]
    const nums = edgeExamples[example]
    const result = buildTrace(nums).result
    return [{ title: scene.title, narration: `For ${JSON.stringify(nums)} the answer is ${result}. ${text}` }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
