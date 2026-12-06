// Pure guided-story helpers for Problem 18. No JSX here so the node test can import this file directly.
import { buildTrace } from './algorithm.js'

// Authored teaching inputs for the edge-case scenes. They are written for this visualizer, not copied from any statement.
export const edgeExamples = {
  short: { nums: [5, 1, 3], target: 9 },
  equalQuad: { nums: [2, 2, 2, 2], target: 8 },
  repeats: { nums: [-1, -1, 0, 0, 1, 1], target: 0 },
  noAnswer: { nums: [3, 8, 12, 20], target: 5 },
  mixedSigns: { nums: [-4, -2, 0, 3, 5], target: 2 },
  largeValues: { nums: [1000000000, 1000000000, -1000000000, -1000000000, 0], target: 0 },
}

const EDGE_SCENES = {
  'edge-fewer-than-four': ['short', 'Fewer than four values cannot supply four different positions. The search ends before any loop starts, so the answer is an empty list.'],
  'edge-exactly-four-equal': ['equalQuad', 'With exactly four values there is one choice of positions. Here all four are equal, so the single sum is checked once and the quadruplet is recorded.'],
  'edge-repeated-first': ['repeats', 'The value -1 appears twice at the start. The first copy is fixed, and the second copy is skipped as a first value because its quadruplets were already found.'],
  'edge-repeated-second': ['repeats', 'Under the first value -1, the second 0 at position 3 equals the 0 before it. It is skipped as a second value, so the same quadruplet is not recorded twice.'],
  'edge-no-answer': ['noAnswer', 'The smallest possible four-value sum here is far above the target. No choice reaches it, so no quadruplet is recorded and the answer is empty.'],
  'edge-mixed-signs': ['mixedSigns', 'Negative values and zero can cancel positive ones. The only match uses -4, -2, 3 and 5, and the zero is left out of the quadruplet.'],
  'edge-large-magnitude': ['largeValues', 'Values can reach one billion in size, so four of them can exceed a 32-bit integer. Use a wide integer type; this example sums to 0 with values at the limit.'],
  'edge-same-values-other-indices': ['repeats', 'Two different positions can hold the same value, such as the two zeros here. Quadruplets are judged by values, so [-1, 0, 0, 1] is recorded once.'],
}

const TEXT = {
  'input-output': 'The input is an array of integers, nums, and an integer target. The output is every distinct quadruplet, a list of four values, whose sum equals target. The order inside a quadruplet does not matter.',
  'expected-answer': 'The answer is the list of quadruplets shown in the visual. Two quadruplets with the same values count as one, even if they come from different positions. An empty list means no four values reach the target.',
  'rule-distinct-quadruplets': 'The four chosen positions must be different, but their values may repeat. Two quadruplets are the same when their sorted values match. So each value pattern must be reported only once.',
  'intuition-sorted-order': 'Sorting places equal values next to each other, so a repeat can be spotted by comparing with the previous value. Sorting also means moving a pointer one step changes the sum in a predictable direction.',
  'intuition-fix-two': 'Choosing the first two values with two loops leaves a remaining pair that must add up to target minus those two values. That pair is a two-value search inside the sorted values after the second position.',
  'intuition-skip-repeats': 'At each fixed position, a value equal to the one before it has already produced its quadruplets. Skipping it avoids repeated answers, and the same rule applies to the second fixed value.',
  'alt-four-loops': 'Four nested loops try every choice of four positions and keep the matching sums. This is simple and correct, but the work grows with the fourth power of the length, which is too slow for 200 values.',
  'alt-hash-pair': 'Fix two values, then look up the needed remaining pair in a hash set. Each lookup is quick, but avoiding duplicate output needs extra bookkeeping, and the work is still about the cube of the length.',
  'alt-two-pointers': 'Sort first, fix two values, then move two pointers inward over the sorted range. Each pointer moves one way and equal neighbours are skipped, so no hash storage is needed.',
  'chosen-strategy': 'Sort, fix two values, then close the pair with two pointers. Duplicates are removed by skipping equal neighbours, and the only extra storage is the sorted copy.',
  'implement-sort': 'Make a sorted copy of nums so equal values sit together. The caller’s array is left unchanged.',
  'implement-fix-i': 'Each first value is either new, so every quadruplet starting with it is searched, or a repeat of the previous value, so it is skipped.',
  'implement-fix-j': 'For each new first value, each second value is either fixed with pointers placed after it, or skipped because it repeats under the same first value.',
  'implement-sum': 'The four chosen values are added and the sum is compared with the target. The comparison decides which pointer moves.',
  'implement-record': 'When the sum equals the target, the quadruplet is added to the result. The pointer then moves so the same quadruplet is not reused.',
  'implement-move-l': 'A sum below the target needs a larger value, so the left pointer moves right. After a match, the left pointer also skips equal neighbours.',
  'implement-move-r': 'A sum above the target needs a smaller value, so the right pointer moves left. The search for this pair continues until the pointers meet.',
  'implement-return': 'Every first and second position has been checked. Return the recorded quadruplets, which contain no repeated value pattern.',
  'walkthrough': 'The full trace runs from the sort to the final result. Use the playback controls to follow each step.',
}

function edgeBeat(scene) {
  const [key, narration] = EDGE_SCENES[scene.id]
  const example = edgeExamples[key]
  const result = buildTrace(example).result
  return [{ title: scene.title, narration, example, result }]
}

// Implementation scenes draw one beat per trace frame of their phases; text beats cover everything else.
const IMPLEMENT_PHASES = {
  'implement-sort': ['sort'],
  'implement-fix-i': ['fix_i', 'skip_i'],
  'implement-fix-j': ['fix_j', 'skip_j'],
  'implement-sum': ['calc'],
  'implement-record': ['found'],
  'implement-move-l': ['move_l', 'skip_l'],
  'implement-move-r': ['move_r'],
  'implement-return': ['done'],
}

// One beat per frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  if (EDGE_SCENES[scene.id]) return edgeBeat(scene)
  const phases = IMPLEMENT_PHASES[scene.id]
  if (phases) {
    const steps = run ? run.frames.filter(frame => phases.includes(frame.phase)) : []
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: `${step.why ?? ''} ${step.message}`.trim(), step }))
    return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
