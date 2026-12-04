// Pure helpers for the guided story. No JSX, so the node tests can import this file directly.

// Six authored inputs for the edge-case scenes and the example picker. None is copied from a problem statement.
export const edgeExamples = {
  oneArrow: { numArrows: 1, aliceArrows: [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0] },
  everySpent: { numArrows: 6, aliceArrows: [0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 2, 3] },
  equalCost: { numArrows: 2, aliceArrows: [0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0] },
  allInZero: { numArrows: 12, aliceArrows: [12, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0] },
  mixed: { numArrows: 7, aliceArrows: [0, 1, 0, 2, 0, 0, 0, 0, 0, 0, 3, 1] },
  unaffordableTop: { numArrows: 3, aliceArrows: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 3] },
}

// Bob wins section k with alice[k] + 1 arrows, and that section is worth k points.
export function sectionPrices(aliceArrows) {
  return aliceArrows.map((alice, section) => ({ section, alice, cost: alice + 1, points: section }))
}

// Narration for the text scenes. Each entry is two to four sentences.
const TEXT = {
  'input-output': "The input is an object with numArrows, the number of arrows Bob has, and aliceArrows, twelve counts for sections 0 to 11. Alice's counts add up to numArrows. The output is Bob's own twelve counts, which also add up to numArrows.",
  'expected-answer': 'The answer is the most points Bob can earn, together with the arrows he puts in each section. Only sections Bob wins count, and section k is worth k points. The final frame of the trace shows the total for the current input.',
  'points-rule': 'Bob wins section k when he shoots at least one more arrow there than Alice, so the price is alice[k] + 1. A won section is worth k points, and a section he loses is worth nothing. Arrows are not free, so Bob has to choose which sections to pay for.',
  'edge-one-arrow': 'With one arrow, Bob can win only a section where his one arrow beats Alice. Here Alice’s single arrow sits in section 0, so section 11 costs Bob one arrow. Bob takes section 11 for 11 points.',
  'edge-every-arrow-spent': 'The best plan can use every arrow. Here sections 5 to 8 cost one arrow each because Alice shot nothing there, and section 9 costs two. Bob spends all six arrows on them for 35 points.',
  'edge-equal-cost': 'Many sections can share the same price. Here every section except 4 and 9 costs one arrow, and Bob has only two. He takes the two highest-scoring sections, 10 and 11, for 21 points, so price ties are settled by points.',
  'edge-max-arrows': 'With the largest budget of twelve arrows, Alice puts everything in section 0. Every other section then costs Bob exactly one arrow. Bob wins sections 1 to 11 for 66 points.',
  'edge-zero-arrow-sections': 'Sections where Alice shot nothing cost Bob one arrow, so they are the cheapest wins. Bob takes the most valuable of them first. In this example he wins sections 5 to 9 and section 11, for 46 points, and skips section 10.',
  'edge-unaffordable-top': 'Section 11 costs four arrows here, but Bob has only three, so no entry in the table can pay for it. The trace marks the section as skipped. Bob then wins the cheaper sections 8, 9 and 10 for 27 points.',
  'edge-section-zero': 'Section 0 is worth zero points, so it is the place for arrows that buy nothing. In the twelve-arrow example Bob keeps one arrow there, and it does not change the score. The answer still adds up to numArrows.',
  'edge-bad-sum': 'The parser rejects an input whose aliceArrows do not add up to numArrows, so no trace starts. Alice must spend exactly the arrows she has, and Bob’s answer depends on that total. Fix the counts before the method can run.',
  'budget-table': 'Instead of one answer, the method keeps a table: the best points Bob can earn with each budget from 0 up to numArrows. Each section can improve several budgets at once. The last entry of the table is the answer.',
  'win-cost': 'To win section k, Bob needs alice[k] + 1 arrows, one more than Alice. That fixed price turns the choice into a knapsack: pay the price and collect k points, or skip the section.',
  'leftover-zero': 'Arrows that are not spent on a won section go to section 0. Section 0 is worth zero points, so it absorbs waste without changing the score. This is why Bob’s final distribution always adds up to numArrows.',
  'brute-subsets': 'Try every subset of sections 1 to 11, which is 2 to the power 11 choices, and keep the best affordable total. It is correct because each subset fixes every section. The number of subsets grows quickly, so this is only a check on small cases.',
  'greedy-ratio': 'Sorting by points per arrow sounds natural, but it can pick a cheap section that blocks a better combination. With a fixed budget, the best mix is not always the one with the best ratio. The method therefore compares combinations through the table.',
  'budget-dp': 'A 0/1 knapsack table fills budgets one section at a time. Each section is used at most once because budgets are updated from high to low. The table has twelve rows and numArrows plus one columns, which is small here.',
  'chosen-knapsack': 'The chosen method is the 0/1 knapsack table over sections. Each section is an item with weight alice[k] + 1 and value k. The work grows with twelve times numArrows, so the trace can show every decision.',
}

// Narration for the implementation beats: one sentence of reason, then the frame's own message.
const WHY = {
  start: 'The table begins with zero points for every budget, because no section has been decided yet.',
  section: 'Section k is one 0/1 choice, so budgets are updated from the largest downwards to use it at most once.',
  rebuild: 'Walking back through the take decisions recovers which sections Bob paid for.',
  done: 'The distribution is complete, and its points are the sum of the sections Bob won.',
}

const IMPLEMENTATION = { budget: 'start', sections: 'section', rebuild: 'rebuild', result: 'done' }
const TEXT_SCENES = new Set(['points-rule', 'edge-one-arrow', 'edge-every-arrow-spent', 'edge-equal-cost', 'edge-max-arrows',
  'edge-zero-arrow-sections', 'edge-unaffordable-top', 'edge-section-zero', 'edge-bad-sum'])

// One beat per trace frame for the implementation scenes, and a single narrated beat for the others.
export function getLearningSteps({ scene, run }) {
  const phase = IMPLEMENTATION[scene.id]
  if (phase) {
    if (!run) return []
    const steps = run.frames.filter(frame => frame.phase === phase)
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: `${WHY[phase]} ${step.message}`, step }))
    return [{ title: scene.title, narration: WHY[phase] }]
  }
  if (TEXT_SCENES.has(scene.id)) return [{ title: scene.title, narration: TEXT[scene.id] }]
  if (scene.id === 'expected-answer' && run) {
    const last = run.frames[run.frames.length - 1]
    return [{ title: scene.title, narration: `${TEXT['expected-answer']} For this input Bob earns ${last.points ?? 0} points.` }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
