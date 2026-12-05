// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.

// Six authored teaching inputs for the edge-case scenes. They are written for this lesson, not copied from any problem statement.
// Each is { total, cost1, cost2 }: total money, price of a pen, price of a pencil.
export const edgeExamples = {
  zeroBudget: { total: 0, cost1: 3, cost2: 2 },
  bothTooExpensive: { total: 4, cost1: 5, cost2: 6 },
  onlyPencilsFit: { total: 5, cost1: 9, cost2: 2 },
  equalPrices: { total: 6, cost1: 2, cost2: 2 },
  exactFit: { total: 9, cost1: 3, cost2: 3 },
  cheapPencils: { total: 30, cost1: 7, cost2: 1 },
}

// Pure count used by the teaching text: for each pen count, the pencil choices that fit the money left.
export function countWays({ total, cost1, cost2 }) {
  let ways = 0
  const maxPens = Math.floor(total / cost1)
  for (let pens = 0; pens <= maxPens; pens++) {
    ways += Math.floor((total - pens * cost1) / cost2) + 1
  }
  return ways
}

// Implementation scenes draw their beats from the trace frames of one phase each.
const PHASE_FOR_SCENE = {
  'init-ways': 'setup',
  'count-pens': 'count',
  'return-ways': 'done',
}

const TEXT = {
  'input-output': 'The input is a budget and two prices, given as one JSON object. The output is one number: how many ways there are to spend at most the budget on pens and pencils.',
  'expected-answer': 'Each way is a pair of counts, one for pens and one for pencils. The empty purchase counts as a way, so the answer is never below one.',
  'rule-count-pairs': 'A way is an exact pair of counts that fits the budget together. Buying three pens and two pencils is one way, and buying two pens and three pencils is a different way.',
  'edge-zero-budget': 'With a budget of zero, nothing can be bought except the empty purchase. The loop still runs once for zero pens, and the pencil count adds one, so the answer is one.',
  'edge-both-too-expensive': 'When one pen and one pencil both cost more than the budget, only the empty purchase fits. The pen loop runs once and adds a single way.',
  'edge-pens-too-expensive': 'A pen costs more than the whole budget, so the pen count can only be zero. Pencils still fit, so every pencil count from zero to the maximum is a way.',
  'edge-equal-prices': 'When both items cost the same, buying three pens and buying three pencils are still different ways. Equal prices do not merge the counts.',
  'edge-pens-fill-budget': 'When the pens use up the whole budget, the money left is zero. That leaves exactly one pencil choice, the empty one, for that pen count.',
  'edge-pencils-fill-budget': 'When pencils can use the whole budget exactly, the largest pencil count is the budget divided by the pencil price. Every smaller count is also a way.',
  'edge-leftover-money': 'Money left after the last affordable pencil is simply unused. The pencil count is the floor of the money left divided by the pencil price, so the remainder adds nothing.',
  'edge-large-budget': 'With a large budget and a cheap pencil, the pencil count dominates the total. The loop still needs only one pass over the pen counts.',
  'intuition-fix-pens': 'Fix how many pens are bought first. Then the money left is one number, and the only remaining choice is how many pencils to buy.',
  'intuition-remaining-budget': 'After fixing the pens, the money left is total minus pens times the pen price. Pencils then fit whenever their count times the pencil price is within that money.',
  'intuition-sum-choices': 'For each pen count, the pencil choices are the counts from zero up to the maximum that fits. Adding those counts over all pen counts gives the answer.',
  'alt-nested-pairs': 'Trying every pair of counts with two nested loops is correct. Its work grows with the square of the budget divided by the price, which is more than needed.',
  'alt-pens-closed-form': 'Looping over pen counts and computing the pencil choices in closed form needs one step per pen count. This is the approach the trace follows.',
  'alt-dynamic-programming': 'A table of how many ways reach each amount is also correct. It needs memory proportional to the budget and more work than the closed form, so it is not chosen here.',
  'chosen-strategy': 'Loop over the pen count, and count pencils with one division for each pen count. This is short, uses constant memory, and matches the trace.',
}

const EDGE_EXAMPLE = {
  'edge-zero-budget': 'zeroBudget',
  'edge-both-too-expensive': 'bothTooExpensive',
  'edge-pens-too-expensive': 'onlyPencilsFit',
  'edge-equal-prices': 'equalPrices',
  'edge-pens-fill-budget': 'exactFit',
  'edge-pencils-fill-budget': 'exactFit',
  'edge-leftover-money': 'onlyPencilsFit',
  'edge-large-budget': 'cheapPencils',
}

// One beat per frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const phase = PHASE_FOR_SCENE[scene.id]
  if (phase) {
    if (!run) return []
    const steps = run.frames.filter(frame => frame.phase === phase)
    return steps.map(step => ({ title: scene.title, narration: step.message, step }))
  }
  if (EDGE_EXAMPLE[scene.id]) {
    const example = edgeExamples[EDGE_EXAMPLE[scene.id]]
    const answer = countWays(example)
    return [{ title: scene.title, narration: `${TEXT[scene.id]} For this example the answer is ${answer}.` }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
