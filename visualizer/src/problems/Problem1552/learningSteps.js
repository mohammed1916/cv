// Pure JS: narration beats and edge example inputs for the guided story.
// Every beat reads the same run that drives the walkthrough, so the words and pictures agree.

// Authored examples. None is copied from a problem statement.
export const EDGE_EXAMPLES = [
  { label: 'Two balls at the ends', input: '{"positions":[2,9,6,20,13],"m":2}' },
  { label: 'Every basket used', input: '{"positions":[3,11,7,15],"m":4}' },
  { label: 'Unsorted positions', input: '{"positions":[18,4,11,25,7],"m":3}' },
];

export const TRACE_PHASES = ['start', 'probe', 'place', 'record', 'done'];

// One sentence per phase. The trace frame's own message follows it in each beat.
const IMPLEMENTATION_LEAD = {
  start: 'The first step sorts the positions, so neighbours in the list are neighbours along the line.',
  probe: 'The probe tests one candidate gap, taken from the middle of the remaining range.',
  place: 'The greedy scan places a ball at the leftmost position, then at each later position that is far enough from the last ball.',
  record: 'The count decides which side of the candidate survives.',
  done: 'Once the bounds meet, no larger gap fits all of the balls.',
};

function facts(run) {
  const { positions, m } = run.input;
  const sorted = [...positions].sort((a, b) => a - b);
  const span = sorted[sorted.length - 1] - sorted[0];
  let minAdjacent = Infinity;
  for (let i = 1; i < sorted.length; i++) minAdjacent = Math.min(minAdjacent, sorted[i] - sorted[i - 1]);
  return { positions, sorted, span, minAdjacent, m, n: positions.length, answer: run.result };
}

const TEXT = {
  // Problem stage
  'input-output': f => `The input is a list of distinct basket positions and a number m of balls. The output is the largest gap that still lets all m balls sit in baskets with every pair at least that far apart. This input has ${f.n} positions and m = ${f.m}.`,
  'answer-meaning': f => `The answer is a distance, not a basket position. For this input it is ${f.answer}. Every pair of balls in the best placement is at least that far apart.`,

  // Requirements stage: one scene per requirement or edge case.
  'distinct-positions': () => 'Each basket holds at most one ball, so the positions must all be different. A repeated position would put two balls in one basket, with a distance of zero between them. The parser rejects repeats before any trace is built.',
  'sort-first': () => 'The order of the input carries no meaning, so the solver sorts the positions first. After sorting, a neighbour in the list is a neighbour along the line. Every later check uses the sorted list.',
  'answer-range': f => `The answer cannot be below 1, because distinct whole-number positions are at least 1 apart. It cannot be above the full span, which is ${f.span} for this input. The search only looks between those two bounds.`,
  'min-gap-one': () => 'Two distinct whole-number positions are always at least 1 apart. So a gap of 1 always fits when m is no more than the number of positions. The search can therefore start its lower bound at 1.',
  'input-limits': () => 'The positions list holds 2 to 12 distinct whole numbers from 1 to 30. The number m must be at least 2 and at most the number of positions. The parser rejects any input outside these limits.',
  'two-balls-endpoints': f => f.m === 2
    ? `With two balls, the best placement uses the leftmost and rightmost positions. Their distance is ${f.span}, and no pair of positions can be farther apart than the full span. So the answer is ${f.span}.`
    : `This input has m = ${f.m}, so the two-ball endpoint rule does not apply directly. The search still finds the answer by testing candidate gaps.`,
  'every-basket-used': f => f.m === f.n
    ? `When m equals the number of positions, every basket must receive a ball. The answer is then the smallest gap between neighbouring sorted positions, which is ${f.minAdjacent} here. No placement choice is left to make.`
    : `This input does not fill every basket, so some positions stay empty. The empty baskets give room, which is why the search must look for the largest gap that still fits m balls.`,
  'unsorted-positions': f => `The positions in this input are ${f.positions.join(', ')}, which are not in order. Sorting gives ${f.sorted.join(', ')}. Every later step works on the sorted list, so neighbours mean neighbours on the line.`,

  // Intuition stage
  'gap-is-monotone': () => 'If m balls fit with a gap of g, they also fit with any smaller gap, because every pair is still at least that far apart. So the question "does gap g fit?" answers yes for small gaps and no for large ones. The search hunts for that single switch point.',
  'greedy-earliest': () => 'For a fixed gap, placing each ball at the earliest position that is far enough away leaves the most room for the rest. A later placement would only shrink the room on the right. So the greedy count is the most balls that can fit at that gap.',
  'search-the-gap': () => 'Because the yes-or-no answer switches only once, binary search works. Testing the middle of the range removes half of the remaining candidates each time. That needs only about log of the span in tests.',

  // Alternatives stage
  'try-every-subset': () => 'One approach tries every choice of m positions and keeps the choice whose smallest gap is largest. It is correct, but the number of choices grows quickly as the list gets longer. Most of that work is wasted.',
  'try-every-gap': () => 'Another approach tests every gap from 1 up to the span, and checks each one with the greedy scan. It is simple and correct for these small limits. But it repeats a full scan for every gap, even though only the switch point matters.',
  'binary-search-greedy': () => 'The binary search version tests only about log of the span gaps, each with one greedy scan over the sorted list. It depends on the yes-or-no test switching only once. This is the approach the solver uses.',

  // Selection stage
  'chosen-strategy': () => 'The solver sorts the positions, then binary searches the gap, running one greedy scan per candidate. Each scan is linear in the number of positions. The total is O(n log n) for the sort plus O(n log D) for the search.',
};

// Implementation scenes: one scene per trace phase, each beat is one frame of that phase.
export function getLearningSteps({ scene, run }) {
  if (!run) return [];
  const id = scene.id;
  if (TRACE_PHASES.includes(id)) {
    const steps = run.frames.filter(frame => frame.phase === id);
    if (!steps.length) {
      return [{ title: scene.title, narration: 'This step does not run for this input. The search range has already closed before it.' }];
    }
    return steps.map(step => ({ title: scene.title, narration: `${IMPLEMENTATION_LEAD[id]} ${step.message}`, step }));
  }
  const text = TEXT[id];
  if (!text) return [{ title: scene.title, narration: scene.title }];
  return [{ title: scene.title, narration: text(facts(run)) }];
}
