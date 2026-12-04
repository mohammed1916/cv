// Scene-to-frame mapping for the guided story. Pure JS (no JSX) so the node test can import it directly.

// Ratio key: width and height divided by their gcd. Two rectangles are interchangeable exactly when their keys match.
export function ratioKey(width, height) {
  const g = gcd(width, height)
  return `${width / g}/${height / g}`
}

function gcd(a, b) {
  return b === 0 ? a : gcd(b, a % b)
}

// Independent count of matching pairs by key, used to state the answers the scenes describe.
export function pairCount(rects) {
  const seen = new Map()
  let pairs = 0
  for (const [width, height] of rects) {
    const key = ratioKey(width, height)
    const before = seen.get(key) ?? 0
    pairs += before
    seen.set(key, before + 1)
  }
  return pairs
}

// Fixed teaching examples. They are authored here for this visualization, not copied from any problem statement.
export const edgeExamples = {
  single: [[5, 7]],
  identical: [[3, 4], [3, 4], [3, 4]],
  reciprocal: [[2, 3], [3, 2], [4, 5]],
  sameRatio: [[2, 4], [3, 6]],
  squares: [[5, 5], [9, 9], [2, 2]],
  largeGcd: [[100000, 50000], [2, 1], [6, 3]],
}

// The implementation scenes use the trace phase ids as scene ids.
const PHASE_WHY = {
  start: 'The map starts empty, so no pair has been found yet.',
  reduce: 'Reducing by the gcd gives the key that identifies this ratio.',
  pair: 'Each earlier rectangle with this key forms one new pair with the current rectangle.',
  done: 'Every rectangle has been counted, so the running total is the answer.',
}

const TEXT = {
  'input-output': 'The input is a JSON array of rectangles, each written as [width, height]. The output is the number of pairs whose width-to-height ratios are equal. A pair is two positions i < j with matching ratios.',
  'expected-answer': 'For the input on screen, the answer is the total number of matching pairs. Each rectangle adds one pair for every earlier rectangle with the same ratio. The running total is the output.',
  'ratio-meaning': 'Two rectangles are interchangeable when width divided by height is the same for both. This depends on the shape, not the size, so 2 x 4 and 3 x 6 match. The task reduces to grouping rectangles by ratio.',
  'reduce-key': 'Dividing width and height by their greatest common divisor gives a key shared by every rectangle with that ratio. For example, 6 x 9 and 2 x 3 both reduce to 2/3. Equal keys mean equal ratios, so a map can group them.',
  'count-as-you-go': 'Scan the rectangles once and keep a count of each key seen so far. A rectangle whose key has count c forms c new pairs with the earlier ones. Adding those c pairs gives the total without comparing every two rectangles.',
  'pairwise-cross': 'Check every pair (i, j) and compare width_i times height_j with width_j times height_i. This avoids division, but it inspects about n squared over two pairs. It is correct and is a useful baseline.',
  'sorted-runs': 'Compute each reduced key, then sort the keys so equal keys sit next to each other. A run of k equal keys contributes k times (k minus 1) over two pairs. Sorting costs about n log n instead of n squared.',
  'float-ratio': 'Storing width divided by height as a floating-point number looks simpler and can be grouped in a map. Two different fractions can still round to nearly the same value. The exact reduced pair avoids that risk.',
  'chosen-strategy': 'Use reduced pairs as map keys and count as you go. Each rectangle needs one gcd and one map lookup, so the work is close to linear in the number of rectangles. The reduced pair is exact, so no rounding can merge two ratios.',
  'edge-single': 'A single rectangle has no partner, so no pair can exist. The count starts at zero and the only rectangle adds nothing. For [[5, 7]], the answer is 0.',
  'edge-identical': 'Identical rectangles share one key, so every two of them form a pair. Three copies of [3, 4] give 3 pairs. For n identical rectangles, the count is n choose 2.',
  'edge-reciprocal': 'Reciprocal ratios are different: 2 x 3 has ratio 2/3, while 3 x 2 has ratio 3/2. A rectangle is not interchangeable with its rotated copy unless it is a square. For [[2, 3], [3, 2], [4, 5]], the answer is 0.',
  'edge-same-ratio': 'Different sizes can share a ratio. 2 x 4 and 3 x 6 both reduce to 1/2, so they form one pair. Size alone never decides the match.',
  'edge-squares': 'Every square reduces to the ratio 1/1, so all squares match each other. For [[5, 5], [9, 9], [2, 2]], the answer is 3. The key is 1/1 whatever the side length.',
  'edge-large-gcd': 'Large values can reduce to small keys. 100000 x 50000 reduces to 2/1, the same key as 6 x 3. For [[100000, 50000], [2, 1], [6, 3]], the answer is 3.',
  'edge-order': 'Each unordered pair is counted once, when its later rectangle is seen. Three identical rectangles give 3 pairs, not 9, because the pairs are (0,1), (0,2) and (1,2). The count uses positions i < j.',
  'edge-no-match': 'When no two rectangles share a reduced key, every rectangle adds zero pairs and the answer is 0. The reciprocal example shows this case, since every ratio there is different. No special handling is needed.',
}

const EDGE_EXAMPLE = {
  'edge-single': edgeExamples.single,
  'edge-identical': edgeExamples.identical,
  'edge-reciprocal': edgeExamples.reciprocal,
  'edge-same-ratio': edgeExamples.sameRatio,
  'edge-squares': edgeExamples.squares,
  'edge-large-gcd': edgeExamples.largeGcd,
  'edge-order': edgeExamples.identical,
  'edge-no-match': edgeExamples.reciprocal,
}

// One beat per trace frame for the implementation scenes; a single text beat otherwise.
export function getLearningSteps({ scene, run }) {
  if (PHASE_WHY[scene.id]) {
    if (!run) return []
    const steps = run.frames.filter(frame => frame.phase === scene.id)
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: `${PHASE_WHY[scene.id]} ${step.message}`, step }))
    return [{ title: scene.title, narration: 'No rectangle in this input matches an earlier ratio, so this step adds no pair.' }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
