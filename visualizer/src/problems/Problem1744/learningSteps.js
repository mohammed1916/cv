// Scene-to-frame mapping for the guided story. Pure JS (no JSX) so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Authored teaching inputs for the requirement edge scenes. None is copied from a problem statement.
export const edgeExamples = {
  'edge-first-day': { candies: [3, 2], queries: [[0, 0, 1]] },
  'edge-cap-one': { candies: [4, 2], queries: [[1, 2, 1]] },
  'edge-single-type': { candies: [5], queries: [[0, 4, 2]] },
  'edge-too-late': { candies: [2, 3], queries: [[0, 2, 5]] },
  'edge-too-slow': { candies: [5, 1], queries: [[1, 0, 2]] },
  'edge-large-cap': { candies: [6, 3, 9], queries: [[2, 3, 4]] },
}

// Expected answers the edge scenes describe, checked by the node test against buildTrace.
export const edgeAnswers = {
  'edge-first-day': true,
  'edge-cap-one': false,
  'edge-single-type': true,
  'edge-too-late': false,
  'edge-too-slow': false,
  'edge-large-cap': true,
}

const EDGE_TEXT = {
  'edge-first-day': 'On day zero you eat between one and cap candies. Type 0 starts at candy number 1, so one candy is enough to reach it.',
  'edge-cap-one': 'With a cap of one you eat exactly one candy per day, so on day 2 you have eaten exactly 3. Type 1 starts after candy 4 and needs candy numbers 5 or 6, which 3 cannot reach.',
  'edge-single-type': 'With one type, every candy is the favorite, so candy numbers 1 to 5 all belong to it. By day 4 you have eaten between 5 and 10 candies, which overlaps candy number 5.',
  'edge-too-late': 'The favorite type ends at candy number 2, but by day 2 you must have eaten at least 3 candies. Every favorite candy is already behind you, so the answer is false.',
  'edge-too-slow': 'On day 0 you eat at most 2 candies, but type 1 only begins at candy number 6. The pace is too slow to reach it.',
  'edge-large-cap': 'On day 3 you have eaten between 4 and 16 candies. Type 2 covers candy numbers 10 to 18, and the two ranges overlap at 10 to 16.',
}

const RULE_TEXT = {
  'daily-limit': 'Each day you eat at least one candy and at most cap candies. After day d you have therefore eaten between d+1 and (d+1) times cap candies.',
  'candy-order': 'You eat candies in the order of their types, so type t occupies a fixed block of candy numbers. The favorite type is answered by whether that block meets your eaten total.',
  'input-output': 'The input is candy counts per type and a list of queries, each with a type, a day and a cap. The output is one true or false per query, in order.',
  'expected-answer': 'Each query is answered on its own from the same prefix sums. The answer is true when the favorite type can be reached on the chosen day.',
  'prefix-ranges': 'A running total of the counts gives the last candy number of every type. Type t therefore starts right after the total of the types before it.',
  'pace-window': 'For a query, the favorite type covers candy numbers from its start to its end. The day and cap cover candy numbers from d+1 to (d+1) times cap.',
  'overlap-test': 'Two integer ranges share a value exactly when each starts no later than the other ends. Checking that once per query answers it.',
  'walk-candies': 'Walking every candy one at a time would track the total exactly. The work grows with the number of candies, which can be large, and it repeats for every query.',
  'scan-types': 'Scanning all types for each query repeats the same prefix work many times. It is correct but wasteful when there are many queries.',
  'simulate-days': 'Simulating each day up to the query repeats work for every day before it. The range check reaches the same answer with two comparisons.',
  'chosen-strategy': 'Build the prefix sums once, then answer each query with two comparisons. The total work is linear in the number of types plus queries.',
}

// Phase-specific sentence used in every implementation beat.
const PHASE_SENTENCE = {
  prefix: 'Running totals turn each candy count into the last candy number of its type.',
  window: 'Each query first finds where its favorite type sits in the candy order.',
  pace: 'By day d you have eaten at least d+1 candies and at most (d+1) times cap.',
  done: 'Every query has been answered in the order it was given.',
}

const PHASE_CLOSE = {
  prefix: 'Type t then owns candy numbers from prefix[t] plus one up to prefix[t + 1].',
  window: 'Only those candy numbers matter for the favorite type on this query.',
  pace: 'The answer depends only on whether these two ranges overlap.',
  done: 'Each answer came from one range check, so the whole pass costs one step per query.',
}

function verdictSentence(frame) {
  return frame.verdict
    ? 'The ranges overlap, so a valid schedule reaches the favorite type on that day, and the answer is true.'
    : 'The ranges do not overlap, so no schedule reaches the favorite type on that day, and the answer is false.'
}

// Implementation beats come straight from the trace frames of one phase.
function beatForFrame(frame) {
  const middle = frame.phase === 'pace' ? verdictSentence(frame) : frame.message
  return {
    title: frame.phase,
    narration: `${PHASE_SENTENCE[frame.phase]} ${middle} ${PHASE_CLOSE[frame.phase]}`,
    step: frame,
  }
}

// One beat per trace frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  if (['prefix', 'window', 'pace', 'done'].includes(scene.id)) {
    if (!run) return []
    const frames = run.frames.filter(frame => frame.phase === scene.id)
    return frames.map(beatForFrame)
  }
  if (edgeExamples[scene.id]) {
    const trace = buildTrace(edgeExamples[scene.id])
    return [{ title: scene.title, narration: `${EDGE_TEXT[scene.id]} The answer is ${trace.result[0] ? 'true' : 'false'}.` }]
  }
  return [{ title: scene.title, narration: RULE_TEXT[scene.id] ?? scene.title }]
}
