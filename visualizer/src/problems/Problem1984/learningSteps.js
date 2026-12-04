// Scene-to-beat mapping for the guided story. Pure JS (no JSX) so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Authored teaching inputs, written for this visualizer. None of them is copied from a problem statement.
export const edgeExamples = {
  single: { nums: [42], k: 1 },
  allChosen: { nums: [8, 2, 5], k: 3 },
  repeated: { nums: [7, 3, 7, 9, 7], k: 3 },
  unsorted: { nums: [40, 5, 22, 9], k: 2 },
  zeroScore: { nums: [0, 100, 60], k: 2 },
  middleBest: { nums: [80, 11, 1, 30, 10], k: 2 },
}

// Each requirement edge scene is backed by one authored example (invalid-k has none: it is rejected by the parser).
const EDGE_EXAMPLE = {
  'edge-single-score': 'single',
  'edge-all-chosen': 'allChosen',
  'edge-repeated-scores': 'repeated',
  'edge-unsorted-input': 'unsorted',
  'edge-zero-score': 'zeroScore',
  'edge-best-not-first': 'middleBest',
}

const REQUIREMENT_TEXT = {
  'window-rule': 'An optimal group is always a run of k neighbours once the scores are sorted. Any other choice can be replaced by a neighbouring run with no larger spread. So only windows of length k need checking.',
  'edge-single-score': 'When k is 1, the highest and lowest chosen score are the same score. The spread is always zero, whatever the list holds.',
  'edge-all-chosen': 'When k equals the number of scores, every score must be chosen, so there is no choice to make. The spread is simply the largest score minus the smallest.',
  'edge-repeated-scores': 'Equal scores have zero spread between them. A run of k equal scores gives an answer of zero, and the window check finds it.',
  'edge-unsorted-input': 'The scores can arrive in any order, and neighbours in the original list are not neighbours in value. The list must be sorted before any window is taken.',
  'edge-zero-score': 'Zero is a valid score and sorts like any other number. It can be the lowest end of a window, and it is never treated as missing.',
  'edge-best-not-first': 'The best window is not always the first one in sorted order. Every window must be compared, and the smallest spread wins wherever it sits.',
  'edge-invalid-k': 'k must be at least 1 and at most the number of scores. A k larger than the list has no window at all, so the input is rejected before any step runs.',
}

const INTUITION_TEXT = {
  'sorted-neighbours': 'Sorting puts scores with small gaps next to each other. A group with a small spread must be a tight cluster, and sorting makes clusters visible as runs.',
  'endpoints-decide': 'Inside a sorted run, only the smallest and largest chosen scores set the spread. The middle scores cannot make the gap any bigger or smaller.',
  'slide-window': 'Slide a window of length k one step at a time across the sorted list. Each step drops one score on the left and adds one on the right, and the spread is read off the two ends.',
}

const ALTERNATIVE_TEXT = {
  'all-subsets': 'Try every group of k scores and keep the smallest spread. It is correct, but the number of groups grows very fast with the length of the list.',
  'unsorted-windows': 'Slide the window over the original, unsorted list. This is quick, but it can miss the tight cluster that sits far apart in the input, so it is wrong.',
  'sorted-pairs': 'Compare every pair of scores that could bound a group. This is correct once sorted, but it does more work than the single pass over the windows.',
}

const SELECTION_TEXT = {
  'chosen-strategy': 'Sort once, then check each window of k neighbours and keep the smallest spread. Sorting costs O(n log n), and the window pass is one more O(n) walk.',
}

// Teaching input for the problem scenes when the workspace has not supplied a run.
const sampleRun = () => buildTrace(edgeExamples.allChosen)

function edgeBeat(scene, example) {
  const { result } = buildTrace(example)
  const { nums, k } = example
  return [{
    title: scene.title,
    narration: `${REQUIREMENT_TEXT[scene.id]} On the input [${nums.join(', ')}] with k = ${k}, the smallest spread is ${result}.`,
  }]
}

// Implementation beats come from the trace frames whose phase matches the scene id.
function phaseBeats(scene, run) {
  if (!run) return []
  return run.frames.filter(frame => frame.phase === scene.id).map(step => {
    const { sorted, k, left, right, spread, best } = step.snapshot
    if (step.phase === 'start') {
      return { title: scene.title, step, narration: `Sorting puts the scores in order, so that a tight group becomes a run of neighbours. ${step.message}` }
    }
    if (step.phase === 'window') {
      return { title: scene.title, step, narration: `The window from ${left} to ${right} holds ${k} neighbours. ${step.message} The spread is the last score minus the first, ${sorted[right]} - ${sorted[left]} = ${spread}, and the best so far is ${best}.` }
    }
    return { title: scene.title, step, narration: `Every window has been compared. ${step.message}` }
  })
}

// One beat per scene for the non-trace stages (problem, requirements, intuition, alternatives, selection).
function textBeat(scene, run) {
  const { input, result } = run ?? sampleRun()
  if (scene.id === 'input-output') return [{ title: scene.title, narration: `The input is a JSON object with nums, a list of 1 to 1000 whole-number scores from 0 to 100000, and k, how many scores to choose. The output is the smallest possible difference between the highest and lowest chosen score. For [${input.nums.join(', ')}] with k = ${input.k}, the input is valid.` }]
  if (scene.id === 'expected-answer') return [{ title: scene.title, narration: `The answer is one number: the smallest spread of any k scores. For the current input it is ${result}. The spread is always zero or more, because a spread is a largest minus smallest.` }]
  if (INTUITION_TEXT[scene.id]) return [{ title: scene.title, narration: INTUITION_TEXT[scene.id] }]
  if (ALTERNATIVE_TEXT[scene.id]) return [{ title: scene.title, narration: ALTERNATIVE_TEXT[scene.id] }]
  if (SELECTION_TEXT[scene.id]) return [{ title: scene.title, narration: SELECTION_TEXT[scene.id] }]
  if (REQUIREMENT_TEXT[scene.id]) return [{ title: scene.title, narration: REQUIREMENT_TEXT[scene.id] }]
  return [{ title: scene.title, narration: scene.title }]
}

// Returns the beats for one scene. Requirement edge scenes use their authored example, so each yields a beat
// whatever the current run is. Invalid k is narrated from the parser rule, since there is no valid trace.
export function getLearningSteps({ scene, run }) {
  if (scene.id === 'edge-invalid-k') {
    return [{ title: scene.title, narration: REQUIREMENT_TEXT[scene.id] }]
  }
  if (EDGE_EXAMPLE[scene.id]) return edgeBeat(scene, edgeExamples[EDGE_EXAMPLE[scene.id]])
  if (['start', 'window', 'done'].includes(scene.id)) return phaseBeats(scene, run)
  return textBeat(scene, run)
}

export { EDGE_EXAMPLE }
