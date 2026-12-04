// Narration for the guided story. Pure JS: no JSX, no React.
// Implementation beats come from the trace frames, grouped by frame.phase.

// Edge example inputs for the requirement scenes. Each is authored for this page.
export const edgeExamples = {
  'one-round': '{"piles":[4,9,6]}',
  'equal-piles': '{"piles":[6,6,6,6,6,6]}',
  'large-gaps': '{"piles":[1,1000,2,999,3,500]}',
}

const IMPLEMENTATION = {
  'implement-start': { phase: 'start', why: 'Sorting from largest to smallest puts each round\'s three piles at the top of the list.' },
  'implement-round': { phase: 'round', why: 'Each round removes three piles, and your coins grow only by the middle one.' },
  'implement-done': { phase: 'done', why: 'When every pile has been dealt out, the running total is the answer.' },
}

const TEXT = {
  'problem-statement': 'You are given a list of coin piles. Each round you pick three piles: Alice takes the largest, you take the middle one, and Bob takes the smallest. You repeat until no piles remain, and you want as many coins as possible.',
  'answer-shape': 'The answer is one number, your total coin count. Only the values that end up in your slot matter, so the output is a sum, not a list of triples.',
  'one-round': 'With exactly three piles there is only one triple. Alice takes the largest, you take the middle one, and Bob takes the smallest, so your answer is the middle value.',
  'equal-piles': 'When several piles hold the same value, which copy goes to whom does not change the total. Sorting still works because equal neighbours swap places harmlessly. Every triple of equal values gives you that value.',
  'large-gaps': 'Piles can come in tiers with big jumps between them. Sorting keeps each tier together, so the top three always hold the biggest values that remain. Your share is the middle pile of that group, even when the gap below it is huge.',
  'multiple-of-three': 'Every triple uses exactly three piles, so the count must divide evenly. A list of four or eight piles cannot be split into complete rounds. The solver therefore rejects any length that is not a multiple of three.',
  'bob-takes-smallest': 'Bob always takes the smallest pile of the triple. Since he takes the minimum, the valuable piles are never handed to him. What remains for you in each triple is the middle value.',
  'alice-takes-largest': 'Alice takes the largest pile of each triple, so that pile never counts for you. You cannot change that outcome, so the only real choice is which pile is the middle one. Sorting makes that choice easy to read.',
  'every-pile-used': 'Each pile goes to exactly one person in exactly one round. The three values of a round leave the list and never return. Your total is a sum over a split of the piles into triples.',
  'value-range': 'Each pile is a whole number from one to one thousand. Values that small keep the sum easy to store in an ordinary integer. The parser checks this before the trace starts.',
  'sort-first': 'Sorting from largest to smallest puts the piles that matter most at the top. Each round then takes the next three values from the front of that list. The sort is the only step that compares piles with each other.',
  'take-the-middle': 'In every top triple you get the middle value. Alice\'s largest pile is out of reach, and Bob\'s smallest is a loss you cannot avoid. So the second value of each three is your share.',
  'why-greedy-works': 'The n/3 smallest piles can always go to Bob without costing you anything. Among the rest, each pile you keep sits directly below a pile Alice takes. That is why the second value of every top triple is the best you can keep.',
  'exhaustive-partition': 'You could try every way to split the piles into triples and keep the best total. The number of splits grows very fast, so this only works for tiny lists. It confirms the same answer that the sorted rule finds directly.',
  'always-take-largest': 'A tempting idea is to claim the biggest pile for yourself. The rules give Alice the largest pile of each triple, so that outcome cannot happen. Your share is always the middle value, never the top one.',
  'sorted-index-pairing': 'After sorting, each round is three neighbours at positions 0, 1 and 2, then 3, 4 and 5, and so on. Reading position 1 of each block gives the same sum as the round loop. It is the same method written as an index formula.',
  'chosen-approach': 'Sort the piles in descending order, then add the second value of each top triple. The sort costs n log n and the sum is one pass. The exhaustive search is kept only as a checker in the tests.',
}

export function getLearningSteps({ scene, run }) {
  const id = scene.id
  if (IMPLEMENTATION[id]) {
    if (!run) return []
    const { phase, why } = IMPLEMENTATION[id]
    return run.frames
      .filter(frame => frame.phase === phase)
      .map(step => ({ title: scene.title, narration: `${why} ${step.message}`.trim(), step }))
  }
  const narration = TEXT[id] ?? scene.title
  return [{ title: scene.title, narration }]
}
