// Scene-to-frame mapping for the guided story. Pure JS (no JSX) so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Authored teaching inputs. None is copied from a problem statement; the answers are checked in learningSteps.test.mjs.
export const edgeExamples = {
  smallest: [5, 7, 9, 21],
  repeated: [2, 2, 2, 2, 6, 6],
  noTriple: [10, 20, 30, 5],
  laterNotEarlier: [1, 2, 4, 7, 3],
  manyTriples: [1, 1, 2, 2, 4],
  bounds: [1, 1, 1, 3, 100],
}

// Which example each edge-case scene shows.
export const EDGE_EXAMPLE = {
  'edge-smallest-input': 'smallest',
  'edge-repeated-values': 'repeated',
  'edge-no-earlier-triple': 'noTriple',
  'edge-later-not-earlier': 'laterNotEarlier',
  'edge-many-triples': 'manyTriples',
  'edge-domain-bounds': 'bounds',
  'edge-all-equal': 'repeated',
}

export const answerOf = nums => buildTrace(nums).result

// Implementation scenes: the trace phase each one draws from (ids match the trace phases).
export const PHASE_SCENES = ['start', 'target', 'match', 'done']

// Two sentences of reason for each trace phase; the frame's own message follows it in the beat.
const REASON = {
  start: 'The counter begins at zero before any index is examined. No quadruplet has been found yet.',
  target: 'The outer loop fixes the last index d, which starts at 3 because a quadruplet needs three earlier indices. Every earlier triple a < b < c below d is then compared with nums[d].',
  match: 'The three earlier values sum to nums[d], so their index tuple is one special quadruplet. The counter goes up by one for this exact tuple.',
  done: 'Every target index has now been checked, so the counter holds the full count. The function returns that number.',
}

const NO_MATCH = 'No triple sums to its target in this input, so no match step runs. The counter stays at zero until the return step.'

const TEXT = {
  'input-output': 'The input is a JSON array of 4 to 30 whole numbers, each from 1 to 100, in this visualizer. The output is how many index tuples a < b < c < d satisfy nums[a] + nums[b] + nums[c] = nums[d].',
  'expected-answer': 'The answer is a single count, and it depends only on which index tuples match. Values are used only through their sums.',
  'order-rule': 'The four indices must satisfy a < b < c < d, and the last index supplies the target value. Equal values at different indices are different choices, so each distinct tuple counts once.',
  'fix-target': 'Fixing the last index first turns the question into a smaller one about the positions before it. Each target is then checked on its own.',
  'ordered-triples': 'Requiring a < b < c means each set of three positions is visited in exactly one order. Without that rule, the same tuple could be counted several times.',
  'pair-sum-idea': 'A faster idea stores the sums of earlier pairs in a count table, so one lookup replaces a loop over the third index. This visualizer keeps the direct loops so that every triple stays visible.',
  'four-loops': 'Four nested loops check every index tuple directly. The method is simple and correct, but its work grows with the fourth power of the length.',
  'triples-per-target': 'Fix each target d and try every earlier triple against it. This is the method traced here, and it does the same work as four loops grouped around the target.',
  'pair-sum-table': 'Keeping counts of pair sums among earlier positions lets one lookup finish a quadruplet. The work drops toward the square of the length, at the cost of extra memory.',
  'chosen-strategy': 'This visualizer traces the target-first method: fix d, then check each earlier triple. It keeps every index tuple visible, which is what the trace needs to show.',
  'edge-short-input': 'Inputs shorter than four values are rejected before any step runs. The input check asks for at least four values, so no answer is computed.',
}

const EDGE_LEAD = {
  'edge-smallest-input': 'The smallest valid input has four values, so only one index tuple exists. Its three earlier values must sum to the fourth.',
  'edge-repeated-values': 'Equal values at different positions are different index choices, so each one counts. Repeated values can produce many tuples for a single target.',
  'edge-no-earlier-triple': 'Sometimes no earlier triple reaches a later value, and then nothing is counted. A target smaller than every possible triple sum gives zero.',
  'edge-later-not-earlier': 'Only indices before d can supply the three summands, so a later value is never one of them. Here the final value is only a target and cannot be built from the values before it.',
  'edge-many-triples': 'Several different triples can hit the same target, and each one is a separate quadruplet. Each matching triple adds one to the count.',
  'edge-domain-bounds': 'Values at the edges of the allowed range, 1 and 100, follow the same sum rule as any other values. Here the sums are small, so only one target is reached.',
  'edge-all-equal': 'Copies of one value make many triples share a single sum, so each matching target multiplies the count.',
}

const sentenceText = nums => `For ${JSON.stringify(nums)} the answer is ${answerOf(nums)}.`

// One beat for a trace frame: the phase's reason, then the frame's own message.
function frameBeat(scene, frame) {
  return { title: scene.title, narration: `${REASON[frame.phase]} ${frame.message}`, step: frame };
}

// Scene-to-beat mapping used by the guided story.
export function getLearningSteps({ scene, run }) {
  if (scene.source === 'algorithm-trace') {
    return run ? run.frames.map(frame => frameBeat(scene, frame)) : [];
  }
  if (PHASE_SCENES.includes(scene.id)) {
    const steps = run ? run.frames.filter(frame => frame.phase === scene.id) : [];
    if (steps.length) return steps.map(frame => frameBeat(scene, frame));
    return [{ title: scene.title, narration: scene.id === 'match' ? NO_MATCH : scene.title }];
  }
  if (EDGE_LEAD[scene.id]) {
    const nums = edgeExamples[EDGE_EXAMPLE[scene.id]];
    return [{ title: scene.title, narration: `${EDGE_LEAD[scene.id]} ${sentenceText(nums)}` }];
  }
  if (scene.id === 'expected-answer' && run) {
    return [{ title: scene.title, narration: `For the current input the answer is ${run.result}. ${TEXT[scene.id]}` }];
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }];
}
