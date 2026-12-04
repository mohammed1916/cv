// Pure narration for the guided story. No JSX here, so node can test it directly.
import { buildTrace, phases } from './algorithm.js'

// Authored example inputs for the edge scenes. Each is used once across the story.
export const edgeExamples = {
  'only-ones': '1111',
  'zeros-are-free': '90000',
  'single-high-digit': '5',
  'nine-late': '13579',
  'length-limit': '123456789012345678901234567890',
}

const DEFAULT_INPUT = '2046'
const IMPLEMENTATION = new Set(['start', 'scan', 'raise', 'done'])

const TEXT = {
  'input-output': {
    title: 'Input and output',
    narration: run => `The input is the number ${run.input}, written as a string of digits. The output is the fewest deci-binary numbers whose sum is that number. A deci-binary number uses only the digits 0 and 1, so 101 and 11 are both valid addends.`,
  },
  'expected-answer': {
    title: 'The expected answer',
    narration: run => `For ${run.input} the answer is ${run.result}. It is one count, not a list of addends. The walkthrough at the end shows the layers that reach it.`,
  },
  'digit-range': {
    title: 'Only digits',
    narration: () => 'Every character of the input must be a digit from 0 to 9. Signs, decimal points and spaces are rejected by the parser. Only then can each place value be read as a single digit.',
  },
  'no-leading-zero': {
    title: 'No leading zero',
    narration: () => 'The first digit must be 1 to 9, so the text has no leading zero. An input such as 0042 is rejected rather than read as 42. This keeps the digit positions in the trace unambiguous.',
  },
  'length-limit': {
    title: 'Up to 30 digits',
    narration: () => 'The visualization accepts at most 30 digits. Every digit stays visible in the layer rows, so the row width is bounded. The algorithm itself only needs one pass over the digits.',
  },
  'sum-rule': {
    title: 'Addends sum to n',
    narration: run => `The chosen deci-binary numbers must add up to ${run.input} exactly. Each addend can put at most one 1 in each place, so the layers can only build the digits they cover. The final layers in the walkthrough are checked against this sum.`,
  },
  'only-ones': {
    title: 'Edge: only ones',
    narration: () => `If every digit is 0 or 1, the input is already a deci-binary number. The answer is then 1, because one addend can be the whole number. For ${edgeExamples['only-ones']} the single layer is the input itself.`,
  },
  'zeros-are-free': {
    title: 'Edge: zeros',
    narration: () => `A zero digit needs no addend in its place, so zeros never raise the answer. Only the largest nonzero digit matters. In ${edgeExamples['zeros-are-free']} the zeros add nothing, and the answer is 9.`,
  },
  'single-high-digit': {
    title: 'Edge: single high digit',
    narration: () => `A single large digit sets the answer by itself. The input ${edgeExamples['single-high-digit']} needs five addends, each putting a 1 in the only place. Nothing else in the number can raise the count.`,
  },
  'nine-late': {
    title: 'Edge: nine appears late',
    narration: () => `A 9 can appear at the end of the number, after many smaller digits. The scan must keep going to the last digit, because the answer can rise at the final position. In ${edgeExamples['nine-late']} the 9 is last and sets the answer to 9.`,
  },
  'lower-bound': {
    title: 'A digit sets a floor',
    narration: () => 'Each deci-binary number has at most one 1 in each place. Reaching a digit d in some place therefore needs at least d addends. The answer must be at least the largest digit.',
  },
  'layer-build': {
    title: 'Build the layers',
    narration: () => 'Layer j puts a 1 in every place whose digit is at least j, and a 0 elsewhere. Stacking layers from 1 up to the largest digit rebuilds the number. The count of layers is the largest digit.',
  },
  'why-max': {
    title: 'Why the maximum wins',
    narration: () => 'A digit is the sum of the 1s that land in its place, one per addend. No addend can add more than one there, so the largest digit needs that many addends. The layers show the bound is reached, so it is the minimum.',
  },
  'digit-sum': {
    title: 'One number per unit',
    narration: run => `Using one addend per unit of every digit also works, but it is far too many. For ${run.input} the digit sum is a valid count, yet it is not the minimum. This gives an upper bound, not the answer.`,
  },
  'dp-search': {
    title: 'Search over deci-binary numbers',
    narration: () => 'Dynamic programming tries every deci-binary number up to n as the last addend. It is correct, but it needs a table as long as n. That is impossible when n has 30 digits.',
  },
  'max-digit-scan': {
    title: 'Scan for the largest digit',
    narration: () => 'Scan the digits once and keep the largest. This matches the lower bound and the layer construction at the same time. It is the approach this visualization uses.',
  },
  'chosen-approach': {
    title: 'Chosen approach',
    narration: () => 'Use the maximum digit. The intuition shows it is a lower bound, and the layers show it is reachable. One scan costs O(d) time for d digits and O(1) extra space.',
  },
}

// Frames for the implementation scenes are taken from the trace, filtered by phase.
export function getLearningSteps({ scene, run } = {}) {
  const id = scene?.id
  const current = run ?? buildTrace(DEFAULT_INPUT)
  if (IMPLEMENTATION.has(id)) {
    const description = phases.find(p => p.id === id)?.description ?? ''
    const frames = current.frames.filter(frame => frame.phase === id)
    if (frames.length) {
      return frames.map(frame => ({ title: scene.title ?? id, narration: `${description} ${frame.message}`, step: frame }))
    }
    return [{ title: scene.title ?? id, narration: `${description} This input has no frame in this phase, so the step only names it.` }]
  }
  const entry = TEXT[id]
  if (!entry) return [{ title: scene?.title ?? String(id), narration: `${scene?.title ?? String(id)} is part of this problem's story.` }]
  return [{ title: entry.title, narration: entry.narration(current) }]
}
