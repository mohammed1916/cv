// Pure guided-story data for 1475. No JSX here: the components live in LearningScenes.jsx.

// Fixed inputs for the requirement (edge-case) scenes. Each of these scenes shows its own input.
export const edgeInputs = {
  'edge-single-price': [5],
  'edge-rising-prices': [1, 2, 3, 4],
  'edge-equal-counts': [6, 6, 6],
  'edge-last-item': [4, 2],
  'edge-repeated-run': [2, 2, 5, 5, 2],
  'edge-extreme-values': [1, 1000, 1, 1000],
  'edge-skip-higher': [5, 9, 2],
  'edge-falling-chain': [4, 3, 2, 1],
  'edge-minimum-kept': [3, 1, 3],
}

// Trace frame phase that each implementation scene draws its beats from.
export const PHASE_OF = {
  'setup-result': 'start',
  'read-price': 'read',
  'apply-discount': 'discount',
  'wait-on-stack': 'wait',
  'report-result': 'done',
}

const REASON = {
  start: 'The result begins as a copy of the prices, and nothing is discounted yet.',
  read: 'This price is the only one that can discount the positions still waiting.',
  discount: 'The waiting price on top is equal or higher, so this price is its discount and it leaves the stack for good.',
  wait: 'Any waiting price left on top is lower than this one, so this position must wait for a later price.',
  done: 'The loop has finished, so any position still on the stack will never receive a discount.',
}

const TEXT = {
  'input-output': 'The input is a JSON array of prices, with between 1 and 200 entries and each value from 1 to 1000. The output is a list of the same length, where each entry is that item\'s final price. Every item starts at its full price and may be reduced once.',
  'expected-result': 'For the prices [7, 3, 5, 1, 6, 4], the first 7 is discounted by the 3 after it, so it becomes 4. The 1 has no later price that is equal or lower, so it keeps its full price of 1. The final list is [4, 2, 4, 1, 2, 4].',

  'edge-single-price': 'A list with one price has no later item, so nothing can discount it. The loop never finds a later price, and the only item stays on the stack. The answer is [5].',
  'edge-rising-prices': 'When every price is higher than the one before it, no later price is equal or lower. Nothing is popped during the loop, so every item keeps its full price. The answer is [1, 2, 3, 4].',
  'edge-equal-counts': 'An equal later price counts as a discount, because the rule says equal or lower. The first two 6s are discounted by the next 6, so both become 0. The last 6 has no later price and stays at 6, so the answer is [0, 0, 6].',
  'edge-last-item': 'The last item can never receive a discount, because nothing follows it. The 4 is discounted by the 2 after it, leaving 2. The answer is [2, 2].',
  'edge-repeated-run': 'Repeated prices count as equal, so each one looks for the next price that is equal or lower. The first 2 is discounted by the second 2, giving 0, and the second 2 is discounted by the final 2, also giving 0. The first 5 is discounted by the second 5 to become 0, and the second 5 is discounted by the final 2 to become 3, so the answer is [0, 0, 0, 3, 2].',
  'edge-extreme-values': 'The largest allowed price is 1000 and the smallest is 1, and both ends of that range must work. The 1000 at position 1 is discounted by the 1 at position 2, leaving 999. The 1 at position 0 is discounted by the 1 at position 2, leaving 0, so the answer is [0, 999, 1, 1000].',
  'edge-skip-higher': 'A higher price in between does not block a discount, but it is never the discount itself. The 5 looks past the 9, which is higher, and finds the 2 that follows it, so it becomes 3. The 9 is discounted by the 2 to become 7, and the answer is [3, 7, 2].',
  'edge-falling-chain': 'Each price is discounted by the very next price, since every later price is lower. Subtracting gives 4 minus 3, 3 minus 2 and 2 minus 1, which are all 1. The last 1 has nothing after it and keeps its price, so the answer is [1, 1, 1, 1].',
  'edge-minimum-kept': 'The 1 is the smallest price, so no later price is equal or lower, and it keeps its full price. The first 3 is discounted by the 1 after it, becoming 2. The last 3 has nothing after it, so the answer is [2, 1, 3].',

  'intuition-pending': 'Some prices are still waiting for their discount, and the question is which ones are still open. A price stays pending until a later price is equal or lower, so the waiting set is the only state that matters. Keeping just the waiting prices avoids rechecking every item to the right each time.',
  'intuition-top-first': 'The waiting prices form an increasing run from bottom to top, so the largest waiting price sits on top. A new price that is equal or lower is the first one able to resolve that top price. That makes the top of the stack the natural place to look first. The check stops as soon as the top is smaller than the current price.',
  'intuition-first-match': 'Each price takes the first later price that is equal or lower as its discount, so a later match must not discount it again. Once a waiting price is resolved, it leaves the stack at that moment. Removing it immediately enforces that rule.',

  'alt-brute-force': 'The direct method checks, for each price, every later price in order until it finds one that is equal or lower. It is easy to get right, and each scan stops at its first match. In the worst case, such as a rising list with no matches, it does about n squared over two comparisons, so it takes O(n^2) time with O(1) extra space.',
  'alt-right-to-left': 'This version scans from the right and keeps a stack of candidate prices, popping any candidate larger than the current price. What remains on top after popping is the first equal or lower price to the right. It is O(n) time and O(n) space like the chosen method, but the reasoning runs backwards, which is harder to follow.',
  'alt-jump-chain': 'For each price, start at the next position and jump along earlier answers: a price that is higher than the current one can be skipped in one step to its own discount position. This is often quick on real inputs, but the worst case can still check many positions, so its bound is O(n^2).',

  'select-stack': 'The chosen method is the left-to-right monotonic stack. It makes one pass, each index is pushed once and popped at most once, and the waiting prices stay in order. It is O(n) time and O(n) space, and it is simpler to explain than the right-to-left version.',
}

export function discountSources(run) {
  const from = {}
  for (const frame of run.frames) if (frame.phase === 'discount') from[frame.snapshot.top] = frame.snapshot.current
  return from
}

// Beats for one scene. Text scenes give one beat. Implementation scenes give one beat per trace frame of their phase.
export function getLearningSteps({ scene, run }) {
  const phase = PHASE_OF[scene.id]
  if (phase) {
    if (!run) return []
    const frames = run.frames.filter(frame => frame.phase === phase)
    if (!frames.length) return [{ title: scene.title, narration: 'This operation does not run for the current input. Nothing needs to be shown here.' }]
    return frames.map(step => ({ title: scene.title, narration: `${step.message} ${REASON[phase]}`, step }))
  }
  const narration = TEXT[scene.id]
  return narration ? [{ title: scene.title, narration }] : []
}
