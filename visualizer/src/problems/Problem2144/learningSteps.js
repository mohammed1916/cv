// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.

// Authored teaching inputs for the edge-case scenes. None is copied from a problem statement.
export const edgeExamples = {
  single: [5],
  pair: [4, 9],
  third: [10, 3, 7],
  unsorted: [1, 8, 2, 9],
  equal: [6, 6, 6, 6, 6, 6],
  large: [100, 1, 1],
}

// Sort descending, then split into paid and free candies using the every-third rule.
export function split(cost) {
  const sorted = [...cost].sort((a, b) => b - a)
  const paid = []
  const free = []
  sorted.forEach((value, i) => ((i + 1) % 3 === 0 ? free : paid).push(value))
  return { sorted, paid, free, total: paid.reduce((sum, value) => sum + value, 0) }
}

// Trace phases that feed each implementation scene.
const IMPLEMENTATION = {
  'sort-costs': ['sort'],
  'pay-candy': ['pay'],
  'free-candy': ['free'],
  'return-total': ['done'],
}

const PHASE_NOTE = {
  sort: 'Sorting puts the most expensive candy first, so every group of three starts with its two largest costs.',
  pay: 'A candy that is not the third of its group is bought at full price and added to the total.',
  free: 'The third candy of each group is free, so its cost is never added.',
  done: 'The running total is the minimum amount paid for all candies.',
}

const FALLBACK = {
  'sort-costs': 'The costs are sorted from highest to lowest. This order decides which candies form each group of three.',
  'pay-candy': 'Each candy that is not the third of its group is paid for. Its cost is added to the running total.',
  'free-candy': 'Every third candy in the sorted order is free. Its cost is skipped instead of added to the total.',
  'return-total': 'After every candy has been visited, the running total is the minimum cost.',
}

const TEXT = {
  'input-output': 'The input is a JSON array of candy costs, with 1 to 100 integers from 1 to 100. The output is one number: the least total you must pay to buy every candy.',
  'expected-answer': 'The answer is the total of the paid candies for the current costs. The free candies never add to it.',
  'cost-rule': 'Candies are bought in groups of three when possible. The most expensive two in a group are paid for, and the third is free because it costs no more than they do.',
  'edge-single-candy': 'With one candy there is no group of three, so nothing is free. You pay its full cost.',
  'edge-two-candies': 'With two candies there is still no third candy to make free. Both are paid, so the answer is their sum.',
  'edge-third-free': 'The third candy is free even when it is the cheapest of the three. Only the two most expensive are paid.',
  'edge-unsorted': 'The input order does not matter. Sorting first makes the groups the same whatever order the costs arrive in.',
  'edge-remainder': 'A candy left over after the last full group of three has no free partner. It is paid in full.',
  'edge-equal-costs': 'When costs are equal, the free candy is still the third one in the group. Equal values do not change the rule.',
  'edge-repeated-groups': 'Every third candy in the sorted order is free, so the pattern repeats over each full group. Here two candies are free.',
  'edge-large-values': 'A single very expensive candy is always paid, because it sits at the top of the sorted order. The discount lands on a cheaper candy.',
  'sort-first': 'Sorting before grouping makes the choice of free candies simple. Each group is the next three costs from the top.',
  'groups-of-three': 'Each group of three has one free candy. Making the third candy free saves the most when the free candy is the most expensive of the three.',
  'spend-discount-on-expensive': 'A discount is worth the cost of the candy it removes. Putting it on the most expensive eligible candy removes the most money from the total.',
  'enumerate-groupings': 'Trying every way to split the candies into groups gives the right answer, but the number of splits grows very fast with the number of candies.',
  'cheapest-free': 'Making the cheapest candy free first wastes the discount on a small price. Later groups then pay for expensive candies that could have been free.',
  'sort-and-stride': 'Sort from highest to lowest, then skip every third candy. This is one pass after the sort, so the work is dominated by the sort.',
  'chosen-strategy': 'Sort the costs from highest to lowest, then mark every third candy as free. Only the sort needs more than one pass over the costs.',
}

// One beat per frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const phases = IMPLEMENTATION[scene.id]
  if (phases) {
    const steps = (run?.frames ?? []).filter(frame => phases.includes(frame.kind) || phases.includes(frame.phase))
    if (steps.length) {
      return steps.map(step => ({ title: scene.title, narration: `${step.message} ${PHASE_NOTE[step.phase] ?? ''}`.trim(), step }))
    }
    return [{ title: scene.title, narration: FALLBACK[scene.id] }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
