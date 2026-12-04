// Pure scene logic for the guided story. Narration and visuals are drawn from the same run the walkthrough uses.

// Authored edge inputs. Each one is tied to a requirement scene below. None is copied from a problem statement.
export const EDGE_EXAMPLES = [
  { label: 'Wrap forward', scene: 'circular-forward', input: '{"code":[4,9,1,6,2],"k":3}' },
  { label: 'Wrap backward', scene: 'circular-backward', input: '{"code":[8,-3,5,11],"k":-2}' },
  { label: 'Zero shift', scene: 'zero-shift', input: '{"code":[3,3,3,3,3],"k":0}' },
  { label: 'Single value', scene: 'single-value', input: '{"code":[-7],"k":0}' },
  { label: 'Negative values', scene: 'negative-values', input: '{"code":[-6,-1,-8,2,4],"k":2}' },
  { label: 'Full ring', scene: 'full-ring', input: '{"code":[12,-4,0,9,-6,5],"k":-5}' },
]

export const EDGE_SCENE_IDS = EDGE_EXAMPLES.map(example => example.scene)

// The indices a position reads: the next k values for k > 0, the previous |k| values for k < 0, none for k = 0.
export function windowFor(i, n, k) {
  if (k > 0) return Array.from({ length: k }, (_, j) => (i + j + 1) % n)
  if (k < 0) return Array.from({ length: -k }, (_, j) => (((i - j - 1) % n) + n) % n)
  return []
}

// Scene text for the scenes whose content does not depend on a frame. Each beat is 2 to 4 sentences.
const TEXT = {
  'circular-forward': 'When k is positive, each position reads the k values after it. The read wraps past the last index back to index 0. In the example, position 3 with k = 3 reads indices 4, 0 and 1.',
  'circular-backward': 'When k is negative, each position reads the |k| values before it. Going left from index 0 wraps to the last index, so position 0 reads the final value. Add n before taking the modulus, because the % operator can return a negative number in JavaScript.',
  'zero-shift': 'When k is zero, no position reads anything. Every window is empty, and the sum of an empty window is 0. The whole answer is zeros, whatever the values are.',
  'single-value': 'A list with one value has n = 1, and k must lie between -(n-1) and n-1, so k is 0. The only answer is [0]. No neighbour exists, so nothing is added.',
  'negative-values': 'Values may be negative, and a window sum can be negative too. The sum is plain addition with no clamping. A window holding -1 and 2 contributes 1, and a window holding -8 alone contributes -8.',
  'full-ring': 'When |k| is n-1, the window covers every other position exactly once. The position itself is never in its own window. Here the window is the whole ring except the reading position.',
  'input-output': 'The input is a circular list called code and a shift k. The answer has the same length, and each entry is the sum of the window chosen by k. The answer is returned as a new list.',
  'expected-output': 'Each answer position holds the sum of its window in the original input. The final list is the answer for the input you chose.',
  'read-original': 'Every position reads from the input, never from the answer being built. If the solver wrote into the same list, a later position could read a value that was already replaced. The solver therefore fills a separate result list.',
  'self-excluded': 'The window never contains the reading position, because |k| is at most n-1. The indices i+1 up to i+k are all different from i. So each window has exactly |k| distinct indices.',
  'window-picture': 'Picture the values as a ring. For position i, mark the |k| cells after it when k is positive, or the |k| cells before it when k is negative. The answer at i is the total of those marked cells.',
  'modular-index': 'The ring wraps, so an index past n-1 continues at 0. Forward steps use (i + step) % n. Backward steps use ((i - step) % n + n) % n so the result never goes negative.',
  'independent-positions': 'Each answer position depends only on the input window beside it, not on other answers. So the positions can be computed in any order, provided every read uses the original values.',
  'direct-window': 'Sum each window from scratch for every position. That is |k| additions per position, so the total cost is O(n * |k|). The method is easy to check against the rule, and the input stays untouched.',
  'in-place': 'Overwrite the input as the loop goes. This is wrong, because a later position may read a value that was already replaced by a window sum. The result would mix old and new numbers.',
  'prefix-sums': 'Build prefix sums over the doubled ring, then read each window as a difference of two prefix values. This is faster for large inputs. It adds bookkeeping that the small visual does not need, so it is shown only as an option.',
  'chosen-direct-window': 'The solver uses the direct window sum. It is the simplest rule to follow, it never writes into the input, and its cost O(n * |k|) is small for the visualizer cap of 20 values.',
  'prepare-output': 'The answer starts as a list of n empty slots, one for each value. Every slot will be filled from the original input. Nothing in the input changes at this step.',
  'return-result': 'Every position is now filled from the original values. The completed list is the answer, in the same order as the input. The loop has finished.',
}

const PHASE_OF_SCENE = { 'choose-window': 'inspect', 'write-sum': 'update' }

// Narration for a frame of the implementation scenes, drawn from the frame's own snapshot.
function frameNarration(scene, frame) {
  const { values, index, window, sum } = frame.snapshot
  if (scene.id === 'choose-window') {
    const reads = window.length
      ? `Its window is indices ${window.join(', ')}, all read from the unchanged input.`
      : 'k is 0, so the window is empty and nothing is read.'
    return `Position ${index} is chosen next. ${reads} ${frame.message}`
  }
  if (scene.id === 'write-sum') {
    const terms = window.length ? window.map(j => values[j]).join(' + ') : '0'
    return `The window values ${terms} add up to ${sum}. That total is written into position ${index} of the answer. Positions after it still read the original input.`
  }
  return frame.message
}

// Beats for one scene. Implementation scenes return one beat per trace frame of their phase.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const phase = PHASE_OF_SCENE[scene.id] ?? (scene.id === 'prepare-output' ? 'start' : scene.id === 'return-result' ? 'done' : null)
  if (phase) {
    return run.frames.filter(frame => frame.phase === phase).map(step => ({
      title: scene.title,
      narration: (phase === 'start' || phase === 'done') ? TEXT[scene.id] : frameNarration(scene, step),
      step,
    }))
  }
  const narration = TEXT[scene.id] ?? scene.title
  return [{ title: scene.title, narration }]
}
