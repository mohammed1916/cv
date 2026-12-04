// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.

// Six authored teaching inputs. They are written for this site and are not copied from any problem statement.
// Each one is inside the visualizer's domain: 1 to 10 levels, hits 1 to 20, armor 1 to 25.
export const edgeExamples = {
  single: { damage: [6], armor: 4 },
  armorBeyondHit: { damage: [4, 9, 2, 8], armor: 12 },
  armorBelowHit: { damage: [5, 1, 6], armor: 2 },
  tiedHits: { damage: [7, 7], armor: 3 },
  fullyBlocked: { damage: [1], armor: 1 },
  tenLevels: { damage: [2, 2, 2, 2, 2, 2, 2, 2, 2, 2], armor: 2 },
}

// The answer for an example, computed the same way the algorithm does: total damage, minus what armor absorbs, plus one.
export function answerFor({ damage, armor }) {
  const total = damage.reduce((a, b) => a + b, 0)
  return total - Math.min(Math.max(...damage), armor) + 1
}

const TEXT = {
  'input-output': 'The input is a list of level hits and one armor value, given as JSON. The output is the smallest starting health that keeps the player alive through every level. Health must stay strictly above zero at each level.',
  'expected-answer': 'The answer is a single health number, not a yes or no. It depends on the total damage and on how much the one armor can absorb.',
  'absorb-rule': 'The armor works once, for the whole game. It can block at most its own size from a single hit, so a larger armor value never blocks more than the hit it lands on. Every other hit lands in full.',
  'edge-single-level': 'With one level there is only one hit, so the armor absorbs whichever is smaller: the hit or the armor. The answer is the hit minus that absorbed amount, plus one.',
  'edge-armor-beyond-hit': 'When the armor is larger than every hit, it still blocks only one hit, and it can block no more than that hit is worth. The extra armor is simply unused.',
  'edge-armor-below-hit': 'When the armor is smaller than the largest hit, it blocks only part of that hit. The rest of the largest hit still lands, so the armor should go on the largest hit anyway.',
  'edge-tied-hits': 'Two levels share the largest hit. Either one gives the same absorbed amount, so the answer does not depend on which tied level takes the armor.',
  'edge-fully-blocked': 'When the armor covers the whole hit, that hit deals no damage at all. The answer then comes entirely from the plus-one, because one health is still needed.',
  'edge-minimum-health-positive': 'Health must never be zero or below, so the answer is never zero, even when the armor absorbs every point of damage. A single hit of 1 with armor 1 shows this: the answer is 1.',
  'edge-armor-once': 'Armor is used once. Every level after the first large hit still takes its full damage, so the total is not reduced again on later levels.',
  'edge-many-levels': 'Ten levels all hitting for the same amount show that the total grows with the number of levels. The single armor value is still subtracted only once from that total.',
  'intuition-health-positive': 'Health must never reach zero, so the starting health has to cover the damage taken so far. The player takes every hit in order and must stay above zero after each one.',
  'intuition-spend-armor': 'The armor should absorb as much damage as possible, and it can absorb at most the largest hit. Placing it on any smaller hit wastes part of its value.',
  'intuition-plus-one': 'Health is checked after the last hit as well, so the answer keeps one extra point above the damage that the armor did not absorb. That extra point keeps the final health positive.',
  'alt-try-every-level': 'Trying the armor on each level and keeping the best start is correct. It repeats the sum for every choice, so the work grows with the square of the number of levels.',
  'alt-first-hit': 'Putting the armor on the first hit is simple but can be wrong. In the example, the largest hit comes later, so the armor is wasted on a smaller hit.',
  'alt-sort-hits': 'Sorting the hits and taking the largest one gives the right answer. The sort does extra work, because one pass that finds the largest hit already tells us what we need.',
  'chosen-strategy': 'Sum the hits, find the largest one in the same pass, and let the armor absorb that largest hit. One pass over the levels is enough, so the work is linear in the number of levels.',
}

// Implementation scenes map to trace phases. The phase intro is spoken before the frame's own message.
const IMPLEMENTATION = {
  'total-hits': { phase: 'total', intro: 'The first line adds every level’s damage. This is the health that would be lost with no armor at all.' },
  'armor-absorb': { phase: 'armor', intro: 'Next the armor takes the largest hit, up to its own size. The absorbed amount is the smaller of the two numbers.' },
  'return-health': { phase: 'done', intro: 'The last line subtracts the absorbed amount from the total and adds one. That is the smallest starting health that stays above zero.' },
}

// Authored beats for each non-trace scene. Edge-case scenes carry their example so the scene can draw it.
const EDGE_EXAMPLE = {
  'edge-single-level': 'single',
  'edge-armor-beyond-hit': 'armorBeyondHit',
  'edge-armor-below-hit': 'armorBelowHit',
  'edge-tied-hits': 'tiedHits',
  'edge-fully-blocked': 'fullyBlocked',
  'edge-armor-once': 'tenLevels',
  'edge-many-levels': 'tenLevels',
  'edge-minimum-health-positive': 'fullyBlocked',
}

// One beat per frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const implementation = IMPLEMENTATION[scene.id]
  if (implementation) {
    if (!run) return []
    const steps = run.frames.filter(frame => frame.phase === implementation.phase)
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: `${implementation.intro} ${step.message}`, step }))
    return [{ title: scene.title, narration: scene.title }]
  }
  if (scene.id === 'expected-answer' && run) {
    return [{ title: scene.title, narration: `For this input the smallest starting health is ${run.result}. ${TEXT[scene.id]}` }]
  }
  const key = EDGE_EXAMPLE[scene.id]
  const example = key ? edgeExamples[key] : undefined
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title, ...(example ? { example } : {}) }]
}
