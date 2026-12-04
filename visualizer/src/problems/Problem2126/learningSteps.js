// Scene-to-beat mapping for the guided story. Pure JS so the node test can import it directly.

// Authored teaching inputs for the edge-case scenes. They are not copied from any problem statement.
export const edgeExamples = {
  tooHeavy: { mass: 1, asteroids: [2, 5] },
  equal: { mass: 5, asteroids: [5] },
  gap: { mass: 3, asteroids: [2, 4, 20] },
  unsorted: { mass: 6, asteroids: [11, 2, 7, 3] },
  chain: { mass: 1, asteroids: [1, 1, 2, 4, 8] },
  large: { mass: 100000, asteroids: [100000, 1] },
}

// Frame phases from algorithm.js that each implementation scene draws from.
const FRAME_PHASES = {
  'sort-asteroids': ['sort'],
  'absorb-asteroid': ['hit'],
  'too-heavy': ['fail'],
  'result': ['done'],
}

const TEXT = {
  'input-output': 'The input is a planet mass and a list of asteroid sizes. The output is true when the planet can destroy every asteroid, and false otherwise.',
  'expected-answer': 'The answer depends only on the mass and the sizes, not on the order in which the list was given. The visualizer shows the answer that the trace reaches for the current input.',
  'absorb-rule': 'When the planet absorbs an asteroid, its mass increases by that asteroid’s size. It can only absorb an asteroid that is no larger than its current mass.',
  'mass-only-grows': 'Each absorption adds a positive size to the mass, so the mass never decreases. Earlier absorptions therefore never make a later one harder.',
  'smallest-first': 'Absorbing the smallest remaining asteroid is always at least as good as absorbing a larger one. It gives the most mass and the fewest obstacles afterwards.',
  'first-failure-decides': 'If the smallest remaining asteroid is heavier than the current mass, every other remaining asteroid is heavier too. One failure is therefore enough to return false.',
  'try-every-order': 'Trying every order of absorptions checks every possibility directly. It is correct, but the number of orders grows factorially with the number of asteroids.',
  'try-every-subset': 'Trying every subset of asteroids to absorb is also correct, but the number of subsets doubles with each added asteroid. That is far too many for 30 asteroids.',
  'largest-first': 'Taking the largest absorbable asteroid first looks plausible, but it can use up mass that a smaller asteroid needed. It is not a reliable rule.',
  'chosen-strategy': 'Sort the asteroids ascending, then absorb each one in turn while the mass is at least its size. Sorting is the only extra work, so the method is O(n log n).',
  'edge-empty-input': 'The problem needs at least one asteroid. The visualizer rejects an empty list before any step runs, so there is nothing to absorb.',
}

const EDGE = {
  'edge-smallest-too-heavy': 'If the smallest asteroid is heavier than the planet, the planet cannot start at all. Here the mass is 1 and the smallest asteroid is 2, so the answer is false.',
  'edge-equal-mass': 'An asteroid exactly as heavy as the planet can still be absorbed, because the rule is that the mass must be at least the size. Here mass 5 absorbs size 5 and the answer is true.',
  'edge-single-asteroid': 'With only one asteroid, there is nothing to sort and nothing to block it later. The answer is true exactly when the mass is at least that one size; here mass 5 and size 5 give true.',
  'edge-gap-after-absorbs': 'Small absorptions raise the mass, but a large gap can still remain. Here the mass climbs to 9 after the first two asteroids, which is still less than 20, so the answer is false.',
  'edge-unsorted-input': 'The list may arrive in any order, and sorting fixes that. Mass 6 absorbs 2, 3, 7 and then 11 in ascending order, so the answer is true.',
  'edge-growing-chain': 'Repeated small sizes can build a chain: each absorption makes the next one possible. Mass 1 absorbs 1, 1, 2, 4 and 8 in turn, reaching 17, so the answer is true.',
  'edge-largest-values': 'The largest allowed values still fit within ordinary JavaScript numbers. Mass 100000 absorbs 1 first, reaching 100001, which covers the other asteroid of size 100000, so the answer is true.',
}

// One beat per matching trace frame; a text beat when the scene has no trace frames to draw from.
export function getLearningSteps({ scene, run }) {
  const phases = FRAME_PHASES[scene.id]
  if (phases) {
    if (!run) return []
    const steps = (run.frames ?? []).filter(frame => phases.includes(frame.phase ?? frame.kind))
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: `${step.why ?? ''} ${step.message}`.trim(), step }))
    return [{ title: scene.title, narration: scene.id === 'too-heavy' ? 'Every asteroid was absorbed in this input, so the too-heavy step does not run.' : scene.title }]
  }
  if (scene.id === 'input-output' && run?.input) {
    const { mass, asteroids } = run.input
    return [{ title: scene.title, narration: `${TEXT['input-output']} This input has mass ${mass} and ${asteroids.length} asteroid(s).` }]
  }
  if (scene.id === 'expected-answer' && run) {
    return [{ title: scene.title, narration: `For the current input the answer is ${run.result ? 'true' : 'false'}. ${TEXT['expected-answer']}` }]
  }
  return [{ title: scene.title, narration: EDGE[scene.id] ?? TEXT[scene.id] ?? scene.title }]
}
