import { buildTrace, parseInput } from './algorithm.js'

// Edge inputs are authored for this lesson. Each one is run through the same solver as the visual.
export const EDGE_EXAMPLES = {
  'constant-subarray': { label: 'Constant subarray', input: '{"nums":[3,3,3,3],"l":[0],"r":[3]}' },
  'two-positions': { label: 'Two positions', input: '{"nums":[1,5],"l":[0],"r":[1]}' },
  'inconsistent-gap': { label: 'One inconsistent gap', input: '{"nums":[2,11,4,20],"l":[0],"r":[3]}' },
}

const edgeRun = key => buildTrace(parseInput(EDGE_EXAMPLES[key].input))

// Per-phase wording for implementation beats. Each beat is: why, the frame's own message, and the consequence.
const IMPLEMENTATION_TEXT = {
  query: [
    'Start a query by taking the slice between its two inclusive ends.',
    'The rest of this query works only on these values.',
  ],
  sort: [
    'Copy the slice and sort the copy, leaving nums unchanged.',
    'Neighbours in this sorted list are the only pairs that need comparing.',
  ],
  check: [
    'Compare each gap in the sorted copy with the first gap.',
    'The verdict for this query is recorded before the next query starts.',
  ],
  done: [
    'Every query is answered, so the result list is complete.',
    'The answers are listed in query order.',
  ],
}

const TEXT = {
  'input-output': [
    'Each query is a pair of inclusive indices into nums.',
    'The answer is one true or false per query, in query order.',
  ],
  question: [
    'For one query, ask whether the values in its slice can be rearranged into an arithmetic sequence.',
    'An arithmetic sequence has the same gap between every pair of neighbours. Only the set of values matters, not the order they start in.',
  ],
  'input-shape': [
    'Here nums has 2 to 16 integers, and every query needs r greater than l.',
    'The parser rejects anything else before the trace starts, so each slice has at least two values.',
  ],
  'inclusive-window': [
    'The slice from l to r includes both ends, so the window length is r minus l plus one.',
    'A query from index 1 to index 3 therefore covers three values.',
  ],
  'order-free': [
    'A slice passes when some order of its values is arithmetic, so the original order does not matter.',
    'The solver therefore sorts a copy of the values before checking any gap.',
  ],
  'original-unchanged': [
    'The sort works on a copy of the slice, so nums keeps its original order.',
    'Each query is independent, so the next query sees the same array.',
  ],
  'answer-order': [
    'Queries are checked one at a time, but the answers are reported in the order the queries were given.',
    'The result has exactly one boolean for each query.',
  ],
  'signed-values': [
    'Values may be negative. The values -6, 10, -2, 2, 6 and -10 sort to -10, -6, -2, 2, 6, 10 with every gap equal to 4.',
    'After sorting, every gap is zero or positive, so the first gap is the common step to compare against.',
  ],
  'sort-then-compare': [
    'In an arithmetic sequence, sorted order makes every neighbouring gap equal to the common difference.',
    'Sorting an unordered slice first gives a fixed place to look, so the question becomes a check of neighbours.',
  ],
  'common-gap': [
    'The first gap in the sorted slice is the only candidate for the common difference.',
    'Every later gap must equal it, and a zero gap is allowed when values repeat.',
  ],
  'one-failure': [
    'One mismatched gap is enough to reject a query, so no other evidence can rescue it.',
    'A slice passes only when every gap matches the first gap.',
  ],
  'try-all-orders': [
    'The most direct check tries every order of the slice and asks whether any order is arithmetic.',
    'That is k factorial orders for a slice of length k, which grows too fast for 16 values.',
  ],
  'min-max-set': [
    'For distinct values, an arithmetic slice has common difference (max minus min) divided by (k minus 1).',
    'The solver could then test membership of each expected value in a set. Repeated values need a separate case, so this idea is not used here.',
  ],
  'sort-and-scan': [
    'Sort the slice and compare each gap with the first gap. The cost is O(k log k) for a slice of length k.',
    'A zero gap matches a zero first gap, so repeated values need no special case.',
  ],
  'chosen-sort-scan': [
    'Use sort and scan. It is short, correct for repeated values, and fast enough for the given limits.',
    'The visual shows each sorted copy and its gaps, so every verdict can be checked by eye.',
  ],
}

// Edge scenes read their own edge run, so their beats name the exact values the solver checks.
const EDGE_TEXT = {
  'constant-subarray': () => {
    const run = edgeRun('constant-subarray');
    return [
      `Take the edge input ${JSON.stringify(run.input.nums)} as one query.`,
      `Every gap in the sorted copy is 0, which matches the first gap, so the answer is ${run.result[0]}.`,
    ];
  },
  'two-positions': () => {
    const run = edgeRun('two-positions');
    const [a, b] = run.input.nums;
    return [
      'Any two values form an arithmetic sequence, because there is only one gap to check.',
      `The edge input ${JSON.stringify(run.input.nums)} has the single gap ${Math.abs(b - a)}, so the answer is ${run.result[0]}.`,
    ];
  },
  'inconsistent-gap': () => {
    const run = edgeRun('inconsistent-gap');
    return [
      'The edge input 2, 11, 4, 20 sorts to 2, 4, 11, 20, whose gaps are 2, 7 and 9.',
      `The first gap 2 does not match the others, so the answer is ${run.result[0]}.`,
    ];
  },
}

const sentencesOf = lines => lines.join(' ')

// One beat per scene, except implementation scenes, which yield one beat per trace frame of that phase.
export function getLearningSteps({ scene, run }) {
  if (!run) return [];
  const id = scene.id;
  if (IMPLEMENTATION_TEXT[id]) {
    const frames = run.frames.filter(frame => frame.phase === id);
    const [why, consequence] = IMPLEMENTATION_TEXT[id];
    return frames.map(frame => ({
      title: scene.title,
      narration: sentencesOf([why, frame.message, consequence]),
      step: frame,
    }));
  }
  if (EDGE_TEXT[id]) return [{ title: scene.title, narration: sentencesOf(EDGE_TEXT[id]()) }];
  if (TEXT[id]) return [{ title: scene.title, narration: sentencesOf(TEXT[id]) }];
  return [{ title: scene.title, narration: scene.title }];
}
