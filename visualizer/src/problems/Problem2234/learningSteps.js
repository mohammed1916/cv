// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.

// Authored teaching inputs for the edge-case scenes. They are written for this visualizer, not copied from any problem statement.
export const edgeExamples = {
  single: { flowers: [4], newFlowers: 3, target: 6, full: 5, partial: 2 },
  allFull: { flowers: [7, 9], newFlowers: 4, target: 6, full: 3, partial: 2 },
  tightBudget: { flowers: [2, 4], newFlowers: 1, target: 5, full: 3, partial: 1 },
  strongPartial: { flowers: [1, 1, 9], newFlowers: 4, target: 9, full: 1, partial: 10 },
  tie: { flowers: [3, 3, 3], newFlowers: 3, target: 4, full: 2, partial: 1 },
  spread: { flowers: [6, 2, 8, 3], newFlowers: 7, target: 7, full: 4, partial: 3 },
}

// Each implementation scene shows the trace frames of one trace phase.
const PHASE_SCENES = {
  'sort-gardens': 'setup',
  'complete-largest': 'count',
  'search-minimum': 'search',
  'probe-minimum': 'probe',
  'record-candidate': 'candidate',
  'all-complete': 'all',
  'return-best': 'done',
}

// One sentence per trace phase explaining why its frames happen. Each beat adds the frame's own message after it.
const PHASE_WHY = {
  setup: 'Sorting puts the gardens in increasing order, so the largest gardens sit at the end of the array. Those are the cheapest gardens to complete.',
  count: 'Completing the largest c gardens is the cheapest way to get c full gardens, because each of them needs the fewest extra flowers.',
  search: 'The smallest incomplete garden sets the partial reward, so the search looks for the highest minimum the leftover flowers can support.',
  probe: 'A candidate minimum works when raising every smaller incomplete garden to it costs no more than the leftover budget.',
  candidate: 'Each choice of complete gardens gives one total: full gardens times the full reward, plus the minimum times the partial reward.',
  all: 'When every garden reaches the target, no garden is incomplete, so only the full rewards count.',
  done: 'After every number of complete gardens has been compared, the largest total is the answer.',
}

const TEXT = {
  'input-output': 'The input is a JSON object with the garden flowers, the new flowers to plant, the target, and the two rewards. The answer is the maximum total beauty reachable with those flowers. It is a single number.',
  'expected-answer': 'The answer is the best total over every choice of complete gardens. Each choice keeps the leftover flowers on the smallest incomplete garden.',
  'beauty-rule': 'A garden is full when it reaches the target, and each full garden adds the full reward. The partial reward is the minimum flower count among incomplete gardens, times the partial reward, and it counts only when some garden is incomplete.',
  'chosen-strategy': 'Sort the gardens, then for each number of complete gardens take the largest ones first. Binary search the best minimum for the smallest incomplete garden, and keep the best total.',
  'sorted-prefix': 'Sorting lets the algorithm talk about prefixes and suffixes of the garden list. The smallest gardens are at the start, and the largest are at the end.',
  'largest-first': 'Taking the largest gardens first gives the most full gardens for the fewest flowers. Any other set of the same size would cost at least as much.',
  'leftover-budget': 'After completing a set of gardens, the remaining flowers are the budget for the minimum. Spending them on the smallest incomplete garden is the only way they raise the partial reward.',
  'monotone-minimum': 'If a minimum works, every smaller minimum also works, because it costs less. That monotone property is what lets a binary search find the largest feasible minimum.',
  'enumerate-plantings': 'Trying every way to split the new flowers across the gardens is correct but grows very fast. With up to eight gardens and many flowers, the number of splits is too large to check.',
  'linear-scan-minimum': 'For each number of complete gardens, the minimum could be checked one value at a time from the target downward. That works, but it repeats many checks that a search could skip.',
  'binary-search-minimum': 'A binary search over the minimum needs only a few feasibility checks for each number of complete gardens. Together with the sorted order, it keeps the whole method fast.',
}

// Authored text beats for the edge-case scenes; the matching example is rendered by the scene itself.
const EDGE = {
  'edge-single-garden': 'Example: there is one garden. The only choice is to complete it or leave it, and that choice sets the total. Nothing else can be compared against it.',
  'edge-all-full': 'Example: every garden already reaches the target, so no garden is incomplete. The partial reward is zero, and only the full rewards count.',
  'edge-tight-budget': 'Example: the budget can complete the largest garden exactly. Nothing is left for the minimum, so the minimum stays where it is.',
  'edge-strong-partial': 'Example: one large partial reward is worth more than a full garden. Leaving one garden incomplete and raising the smallest one then gives the best total.',
  'edge-tie': 'Example: three equal gardens. Raising one of them does not change the others, so a tie needs no special case.',
  'edge-cap': 'Example: the target caps the minimum. A garden at the target is full, so the search stops at the target minus one.',
  'edge-spread': 'Example: four gardens of different sizes. Each number of complete gardens is compared in turn, and the best total is kept.',
  'edge-minimum-floor': 'Example: the search for the minimum starts at the smallest existing garden. Raising gardens only moves the minimum upward, so it never falls below that garden.',
}

// The edge cases have one example each, and some share an example when the lesson is the same.
const EDGE_EXAMPLE = {
}

export function edgeInputFor(sceneId) {
  const key = EDGE_EXAMPLE[sceneId]
  return key ? edgeExamples[key] : null
}

// One beat per frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const phase = PHASE_SCENES[scene.id]
  if (phase) {
    if (!run) return []
    const steps = run.frames.filter(frame => frame.phase === phase)
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: `${PHASE_WHY[phase]} ${step.message}`, step }))
    return [{ title: scene.title, narration: PHASE_WHY[phase] }]
  }
  return [{ title: scene.title, narration: EDGE[scene.id] ?? TEXT[scene.id] ?? scene.title }]
}
