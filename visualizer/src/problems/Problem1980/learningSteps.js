// Scene-to-beat mapping for the guided story. Pure JS (no JSX) so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Authored teaching inputs for the edge-case scenes. Each is written for this visualizer, not copied from a statement.
export const edgeExamples = {
  oneBit: ['0'],
  twoRows: ['11', '00'],
  sharedPrefix: ['0010', '0011', '0110', '0111'],
  allOnes: ['100', '010', '001'],
  allZeros: ['011', '101', '110'],
  largest: Array.from({ length: 16 }, (_, i) => '0'.repeat(i) + '1' + '0'.repeat(15 - i)),
}

// The answer for one input, using the same diagonal flip as the visualizer.
export function solve(nums) {
  return buildTrace(nums).result
}

const IMPLEMENTATION = ['start', 'flip', 'done']

const PHASE_NOTE = {
  start: 'The answer starts empty and grows by one bit per row.',
  flip: 'Each step reads one diagonal bit and writes the opposite bit.',
  done: 'The finished string is returned as the answer.',
}

const TEXT = {
  'input-output': 'The input is a list of n distinct binary strings, each of length n. The output is one binary string of length n that is not in the list. Several answers can be valid, and any one of them is accepted.',
  'expected-answer': 'The answer is built one bit at a time from the diagonal of the list. The result shown here is the string the visualizer produces for the current input.',
  'answer-rule': 'The answer has exactly n bits, one per row. It must differ from every row in the list. A string that matches any row is not allowed.',
  'edge-one-bit': 'With one row of length one, the only row is either 0 or 1. The answer is the opposite bit, so one answer is always forced.',
  'edge-two-rows': 'With rows 11 and 00, the diagonal bits are 1 and 0, so the flip gives 01. The string 10 is also valid, so two answers exist here.',
  'edge-shared-prefix': 'Rows that begin with the same bits still differ somewhere, and the diagonal only looks at one bit per row. The flip still avoids every row, because each row differs from the answer at its own position.',
  'edge-all-ones': 'When every diagonal bit is 1, every flipped bit becomes 0. The answer is then all zeros, and it can match no row because each row has a 1 at its own diagonal position.',
  'edge-all-zeros': 'When every diagonal bit is 0, every flipped bit becomes 1. The answer is then all ones, which is absent because each row has a 0 at its own diagonal position.',
  'edge-largest': 'With n equal to 16, the answer still has 16 bits and one flip per row. This input is the largest the visualizer accepts, so each row holds a single 1 and the answer is all zeros.',
  'edge-avoid-rows': 'The answer must not equal either row. The diagonal flip gives 01 for rows 11 and 00, and neither row is 01.',
  'edge-duplicates': 'Duplicate rows are outside the problem rules. The input check rejects repeated strings before any step runs, so no answer is built.',
  'diagonal-idea': 'Row i has a bit at position i, and that bit is the diagonal entry. Taking the diagonal gives one bit from every row.',
  'differs-at-diagonal': 'Writing the opposite of row i at position i makes the answer disagree with row i. Because this happens for every row, the answer cannot equal any row.',
  'no-search': 'Because the diagonal flip is guaranteed to avoid every row, the method never needs to search the list. It only reads n bits and writes n bits.',
  'exhaustive': 'One approach lists every binary string of length n and returns the first one not in the list. It is correct, but it can look at up to 2 to the power n candidates.',
  'random-candidate': 'Another approach picks random strings of length n until one is not in the list. Each try is cheap, but the number of tries is random and has no fixed bound.',
  'diagonal-flip': 'The diagonal flip reads each row once and writes one bit per row. It makes one pass and uses an answer string of length n.',
  'chosen-strategy': 'The visualizer uses the diagonal flip. It is correct for every valid input, and it reads n bits, the least work of the three approaches shown.',
}

// One beat per frame for the implementation scenes, drawn from run.frames filtered by frame.phase.
// A text beat otherwise. Every beat carries two to four sentences.
export function getLearningSteps({ scene, run }) {
  if (IMPLEMENTATION.includes(scene.id)) {
    if (!run) return []
    return run.frames
      .filter(frame => frame.phase === scene.id)
      .map(step => {
        const { answer, nums } = step.snapshot
        const detail = scene.id === 'done'
          ? `Every row differs from ${answer} at its own position, so the answer is valid.`
          : `The answer so far is ${answer || 'empty'}, with ${answer.length} of ${nums.length} bits written.`
        return { title: scene.title, narration: `${PHASE_NOTE[scene.id]} ${step.message} ${detail}`, step }
      })
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
