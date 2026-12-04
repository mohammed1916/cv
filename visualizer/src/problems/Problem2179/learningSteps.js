// Scene-to-trace mapping for the guided story. Pure JS (no JSX) so the node test can import it directly.

// Authored teaching inputs. None of these are copied from a problem statement.
export const edgeExamples = {
  minimal: { nums1: [0, 1, 2], nums2: [0, 1, 2] },
  identical: { nums1: [0, 1, 2, 3], nums2: [0, 1, 2, 3] },
  opposite: { nums1: [0, 1, 2, 3], nums2: [3, 2, 1, 0] },
  singleTriple: { nums1: [2, 0, 1, 3], nums2: [0, 1, 2, 3] },
  mixed: { nums1: [4, 0, 1, 3, 2], nums2: [4, 1, 0, 2, 3] },
  largest: { nums1: [0, 1, 2, 3, 4, 5, 6, 7], nums2: [7, 6, 5, 4, 3, 2, 1, 0] },
}

const TEXT = {
  'input-output': 'The input is two arrays of the same length, each a permutation of the values 0 to n - 1, with n from 3 to 8. The output is one number: how many good triplets the two arrays share. A triplet is good when its three values keep the same relative order in both arrays.',
  'expected-answer': 'The answer is a count, so it is never negative. For a permutation pair, the count is the sum of left times right over every middle value.',
  'triple-rule': 'A good triplet is three values x, y, z where x comes before y and y comes before z in nums1, and the same holds in nums2. Only the relative order matters, not the gaps between positions. Each set of three values is either good or not.',
  'intuition-middle': 'Fix the middle value y and the triplet is decided by two sides. Each x on the left must sit before y in both arrays, and each z on the right must sit after y in both arrays. The number of good triplets centred on y is therefore a product.',
  'intuition-sides': 'Left and right can be counted separately because they do not interact once y is fixed. A value is either before y in both arrays, after y in both arrays, or mixed and unusable. Counting only the two clean groups avoids double counting.',
  'intuition-total': 'Every good triplet has exactly one middle value, so summing the products over all middle values counts each triplet exactly once. Nothing is counted twice and nothing is missed.',
  'alt-brute': 'The brute force checks every triple of values directly against both arrays. It is simple and correct, but the work grows with the cube of the length. That is too slow for long inputs.',
  'alt-middle-scan': 'Fixing the middle value and scanning every other value for the two sides removes one loop. The work grows with the square of the length. This is the approach the visualization runs.',
  'alt-fenwick': 'A Fenwick tree over positions answers the left and right counts in logarithmic time. Sweeping the middle value while updating the tree gives an n log n solution. It is more code, so this visualization keeps the simpler scan.',
  'chosen-strategy': 'The visualization fixes each middle value and counts both sides by scanning. The scan is easy to follow in the trace, and the input is capped at eight values. Each middle value contributes its left times right.',
}

const EDGE = {
  'edge-minimum-size': { example: 'minimal', text: 'The shortest valid input has three values. With the same order in both arrays, the only triplet is the whole array. The answer is one.' },
  'edge-identical-order': { example: 'identical', text: 'When both arrays list the values in the same order, every three values are good. Four values give four triplets. The answer is four.' },
  'edge-opposite-order': { example: 'opposite', text: 'When the second array reverses the first, no three values keep the same order in both. Every candidate fails, so the answer is zero.' },
  'edge-single-triple': { example: 'singleTriple', text: 'Here exactly one triplet keeps its order in both arrays. The count must find that one triplet and nothing else. The answer is one.' },
  'edge-value-zero': { example: 'mixed', text: 'The value 0 is an ordinary value, not a special marker. It takes part in triplets like any other value. This input has four good triplets.' },
  'edge-largest-size': { example: 'largest', text: 'The visualization accepts up to eight values. Reversing the order leaves no good triplet, so the answer is zero. The trace still visits every middle value.' },
  'edge-mixed-order': { example: 'mixed', text: 'Some values keep their order and others move. Only triplets whose three values agree in both arrays count. This example has four good triplets.' },
  'edge-invalid-input': { example: null, text: 'Inputs that are not permutations are rejected before any step runs. A repeated value, or a missing value, has no single position to record. The parser asks for a correct permutation instead.' },
}

// Implementation scenes draw their beats from the trace frames whose phase matches.
const IMPLEMENTATION = {
  positions: { phases: ['start'], fallback: 'Record the position of every value in both arrays. These positions turn each comparison into a check of two numbers.', text: 'Record the position of every value in both arrays. Each value is written once in each array.' },
  'middle-value': { phases: ['middle'], fallback: 'Each value y takes a turn as the middle of a triplet. The left count and right count multiply to give the triplets centred on y.', text: 'Each value y takes a turn as the middle of a triplet. The left and right counts multiply to give the triplets centred on y.' },
  result: { phases: ['done'], fallback: 'The running total after the last middle value is the answer.', text: 'The running total after the last middle value is the answer.' },
}

export function getLearningSteps({ scene, run }) {
  const id = scene.id
  if (IMPLEMENTATION[id]) {
    const { phases, text, fallback } = IMPLEMENTATION[id]
    const frames = (run?.frames ?? []).filter(frame => phases.includes(frame.kind) || phases.includes(frame.phase))
    if (frames.length) return frames.map(step => ({ title: scene.title, narration: `${text} ${step.message}`.trim(), step }))
    return [{ title: scene.title, narration: fallback }]
  }
  if (EDGE[id]) return [{ title: scene.title, narration: EDGE[id].text }]
  return [{ title: scene.title, narration: TEXT[id] ?? scene.title }]
}
