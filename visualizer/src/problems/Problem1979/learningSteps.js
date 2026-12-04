// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Six authored inputs for the edge-case scenes. They are written for this visualizer, not copied from any statement.
export const edgeExamples = {
  coprime: [4, 7, 10, 3],
  equal: [9, 9, 9],
  oneMinimum: [1, 8, 5],
  twoValues: [1000, 999],
  middle: [8, 20, 4, 12, 16],
  repeatedMinimum: [6, 12, 6, 18],
}

const extremes = nums => ({ min: Math.min(...nums), max: Math.max(...nums) })
const answerOf = nums => buildTrace(nums).result

// Each edge-case scene names its example and writes its narration from the values that example actually produces.
const EDGE = {
  'edge-coprime': { example: 'coprime', lines: ({ min, max, answer }) => [
    `The smallest value is ${min} and the largest is ${max}.`,
    `Their only common divisor is 1, so the answer is ${answer}.`,
    "Euclid's pair ends with a remainder of 1 before it reaches zero.",
  ] },
  'edge-equal': { example: 'equal', lines: ({ min, answer }) => [
    `Every value is ${min}, so the smallest and largest are the same number.`,
    `The gcd of a number with itself is that number, so the answer is ${answer}.`,
    `Euclid's first pair is (${min}, ${min}), and its remainder is 0 at once.`,
  ] },
  'edge-one-minimum': { example: 'oneMinimum', lines: ({ min, max, answer }) => [
    `The smallest value is ${min}, and no integer above 1 divides it except 1 itself.`,
    `With ${max} as the other extreme, the gcd is ${answer}.`,
    `Euclid's pair turns (${min}, ${max}) into (${max}, ${min}), and the next remainder is 0.`,
  ] },
  'edge-two-values': { example: 'twoValues', lines: ({ min, max, answer }) => [
    `There are only two values, ${min} and ${max}, so the scan has nothing else to compare.`,
    `Consecutive integers share no factor above 1, so the answer is ${answer}.`,
    'The pair stays within the allowed value range of 1 to 1000.',
  ] },
  'edge-middle-extremes': { example: 'middle', lines: ({ min, max, answer }) => [
    `The largest value ${max} comes early, and the smallest value ${min} sits in the middle.`,
    'The scan finds both extremes wherever they are, so their position does not change the answer.',
    `Since ${max} is a multiple of ${min}, the gcd is ${answer}.`,
  ] },
  'edge-repeated-minimum': { example: 'repeatedMinimum', lines: ({ min, max, answer }) => [
    `The value ${min} appears twice, but the scan keeps only one smallest value.`,
    `The largest value is ${max}, and ${min} divides it exactly.`,
    `So Euclid's pair (${min}, ${max}) ends at (${min}, 0), and the answer is ${answer}.`,
  ] },
  'edge-divides': { example: 'repeatedMinimum', lines: ({ min, max, answer }) => [
    `The smallest value ${min} divides the largest value ${max} with remainder 0.`,
    `Euclid's pair goes from (${min}, ${max}) to (${max}, ${min}) and then to (${min}, 0).`,
    `The gcd is therefore the smaller extreme, ${answer}.`,
  ] },
  'edge-upper-bound': { example: 'twoValues', lines: ({ max, answer }) => [
    `The largest allowed value, ${max}, is an extreme of this array.`,
    `Its gcd with its neighbour below it is ${answer}, because consecutive integers share no factor above 1.`,
    'The input check accepts values up to 1000, so this case stays inside the problem domain.',
  ] },
}

// Which authored example each edge-case scene shows.
export const edgeExampleFor = Object.fromEntries(Object.entries(EDGE).map(([id, { example }]) => [id, example]))

const TEXT = {
  'input-output': nums => [
    'The input is an array of 2 to 1000 whole numbers, each from 1 to 1000.',
    'The output is the greatest common divisor of the smallest and largest values in that array.',
    nums ? `The current input is [${nums.join(', ')}].` : '',
  ],
  'expected-answer': nums => {
    if (!nums) return ['The answer is the gcd of the two extremes.']
    const { min, max } = extremes(nums)
    return [
      `For the current input, the smallest value is ${min} and the largest is ${max}.`,
      `Their greatest common divisor is ${answerOf(nums)}.`,
    ]
  },
  'extremes-only': () => [
    'Only the smallest and largest values feed the answer, so the other values can be ignored once they are compared.',
    'The problem asks for one gcd, and those two extremes already determine it.',
  ],
  'one-scan': () => [
    'A single pass keeps a running smallest and a running largest.',
    'Each value needs one comparison with each running extreme, so the scan takes linear time.',
  ],
  'euclid-idea': () => [
    "Euclid's rule says gcd(a, b) equals gcd(b, a mod b).",
    'Repeating this shrinks the pair quickly until one value becomes zero, and the other value is the answer.',
  ],
  'sort-then-ends': () => [
    'Sorting the array puts the smallest value first and the largest value last, then the same gcd step runs.',
    'It is correct, but sorting costs more than the single scan that the problem really needs.',
  ],
  'trial-divisors': () => [
    'Try each candidate d from the smallest value down to 1, and stop at the first d that divides both extremes.',
    'It is correct, but the loop can run up to 1000 times, which is slower than Euclid.',
  ],
  'subtraction-euclid': () => [
    'Replacing each remainder by repeated subtraction also finds the gcd.',
    'It is slower when one value is much larger than the other, because it subtracts one step at a time.',
  ],
  'chosen-strategy': () => [
    "Scan once for the smallest and largest values, then apply Euclid's remainder steps.",
    'The scan costs O(n) time and the gcd costs O(log max) time.',
  ],
}

const PHASE_WHY = {
  start: 'Both extremes begin at the first value, so the scan has a starting point.',
  scan: 'Each value is compared with the running smallest and largest, and an extreme changes only when a value beats it.',
  euclid: "Replacing the pair by (b, a mod b) keeps every common divisor, so the gcd does not change.",
  done: 'The non-zero value left in the pair is the greatest common divisor of the extremes.',
}

// Implementation scenes take one beat per trace frame whose phase matches the scene id.
// Other scenes return text beats; edge scenes use their own authored example, so they do not depend on the run.
export function getLearningSteps({ scene, run }) {
  if (PHASE_WHY[scene.id]) {
    if (!run) return []
    return run.frames
      .filter(frame => frame.phase === scene.id)
      .map(step => ({ title: scene.title, narration: `${step.message} ${PHASE_WHY[scene.id]}`, step }))
  }
  if (EDGE[scene.id]) {
    const nums = edgeExamples[EDGE[scene.id].example]
    const { min, max } = extremes(nums)
    const answer = answerOf(nums)
    return [{ title: scene.title, narration: EDGE[scene.id].lines({ min, max, answer }).join(' ') }]
  }
  const lines = TEXT[scene.id]?.(run?.input) ?? []
  const narration = lines.filter(Boolean).join(' ')
  return narration ? [{ title: scene.title, narration }] : []
}
