// Guided-story beats for Problem 1711. Pure JS: no JSX here, so the node tests can import it directly.
import { buildTrace, parseInput } from './algorithm.js'

// Edge scenes each run their own small input. Authored for this visualizer; none is a statement example.
export const edgeExamples = {
  'zero-pair-rule': '[0,0,5]',
  'self-complement': '[4,4,6]',
  'repeated-values': '[3,5,3,5,5]',
  'no-valid-pair': '[1,2,9]',
  'single-meal': '[1024]',
  'largest-value': '[1048576,1048575,1]',
}

export function edgeRun(sceneId) {
  const input = edgeExamples[sceneId]
  return input ? buildTrace(parseInput(input)) : null
}

const sentence = (id, run) => {
  const r = run
  const answer = r ? r.result : 0
  return {
    'meal-list': 'The input is a list of meal values, and each value is a whole number from 0 to 2^20. Each list position is its own meal, even when two meals have the same value. The visualizer caps the list at 20 meals so the trace stays readable.',
    'pair-target': 'A pair is two different positions in the list. The pair is good when its two values add up to a positive power of two such as 1, 2, 4 or 8. The answer is the number of good pairs, reported modulo 1000000007.',
    'pair-needs-power': 'A sum counts only when it is exactly a power of two. Sums such as 6 or 10 do not count, even though they sit close to powers. The trace checks each candidate sum against the powers it can reach.',
    'zero-pair-rule': `In [0,0,5] the two zeros sum to 0, which is not a positive power of two, so that pair is never counted. The other sums are 5, and neither is a power of two. The answer for this input is ${answer}.`,
    'self-complement': `In [4,4,6] the two fours are different meals, and 4 + 4 = 8 is a power of two, so that pair counts once. The later four is the meal that finds the earlier one. The answer for this input is ${answer}.`,
    'repeated-values': `In [3,5,3,5,5] every 3 pairs with every 5, because 3 + 5 = 8. Two threes and three fives give 2 times 3 pairs. The answer for this input is ${answer}.`,
    'no-valid-pair': `In [1,2,9] the sums are 3, 10 and 11, and none is a power of two. The trace therefore reports nothing for any meal. The answer for this input is ${answer}.`,
    'single-meal': `The input [1024] has one meal, and a pair needs two positions. The trace only inspects the meal and records it for later meals. The answer for this input is ${answer}.`,
    'largest-value': `Values can reach 2^20, so a sum can reach 2^21, which is why the trace checks powers up to 2^21. In [1048576,1048575,1] the last two values sum to 1048576, which is 2^20. The answer for this input is ${answer}.`,
    'each-pair-once': 'Each pair is counted once, by its later meal. When the later meal arrives, every earlier meal is already in the count table. Counting only earlier meals means the same pair is never counted again from the other side.',
    'modulo-result': 'The count can grow large, so the final answer is reduced modulo 1000000007. The running total is kept as a plain number during the trace. For the small inputs in this visualizer the reduction does not change the value.',
    'complement-lookup': 'For a current value v, the partner must be 2^p minus v for some power 2^p. Instead of scanning every earlier meal, the trace asks the count table for each of those partners. Each lookup is a single map read.',
    'earlier-only': 'The count table holds only meals that came before the current one. A meal therefore never pairs with itself, and a copy of the same value pairs only with an earlier copy. The current meal joins the table after its lookups.',
    'twenty-two-powers': 'Two values up to 2^20 sum to at most 2^21, so the possible targets are the powers 1 up to 2^21. That is 22 targets, so every meal makes at most 22 lookups. The cost per meal is a fixed small number.',
    'all-pairs': 'The direct approach checks every pair of positions and tests each sum. That is O(n^2) checks, which is correct but grows quickly with the list length. The test file uses this direct count as a reference.',
    'value-table': 'A table indexed directly by value could store a count for every number up to 2^21. Lookups would be fast, but one small input would still need millions of slots. A hash map stores only the values that actually appear.',
    'sort-and-scan': 'Sorting does not give one simple pointer walk here, because each value needs 22 different partners rather than one. Two pointers work for a single target sum, not for many power-of-two targets. Sorting would add work without removing the lookups.',
    'chosen-hash-count': 'The chosen method streams the list once, keeps counts of earlier values in a map, and checks 22 partners per meal. The work is O(n times 22) and the memory grows with the distinct values seen. This is the method the visualizer implements.',
  }[id]
}

// One line per trace phase. Each implementation beat adds its frame message after this sentence.
const PHASE_LINES = {
  meal: 'Take the next meal value v and make it the current meal. The count table still holds only the meals before it.',
  powers: 'For each power 2^p from 1 up to 2^21, compute the partner 2^p minus v and read how many earlier meals have that value. Every count found is added to the running total.',
  record: 'Add v to the count table so that later meals can pair with it. The table now includes this meal and all the earlier ones.',
  done: 'Every good pair has been counted by its later meal, so the running total is final. The answer is reduced modulo 1000000007.',
}

const IMPLEMENTATION_PHASE = { meal: 'meal', powers: 'powers', record: 'record', result: 'done' }

export function getLearningSteps({ scene, run }) {
  if (edgeExamples[scene.id]) {
    const own = edgeRun(scene.id)
    return [{ title: scene.title, narration: sentence(scene.id, own), run: own }]
  }
  const phase = IMPLEMENTATION_PHASE[scene.id]
  if (phase) {
    if (!run) return []
    const frames = run.frames.filter(frame => frame.phase === phase)
    return frames.map(frame => ({
      title: scene.title,
      narration: `${PHASE_LINES[phase]} ${frame.message}`,
      step: frame,
    }))
  }
  const text = sentence(scene.id, run)
  return [{ title: scene.title, narration: text ?? scene.title }]
}
