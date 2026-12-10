// Guided-mode beats. Pure JS so it can be imported without JSX.
import { definition } from './definition.js';
import { caseLearningSteps } from '../../components/shared/caseLessons.js';

export const edgeExamples = {
  lone: { hamsters: 'H' },
  pair: { hamsters: 'HH..' },
  chain: { hamsters: 'H.H.H' },
  end: { hamsters: '.H' },
  none: { hamsters: '.......' },
  impossible: { hamsters: '.HHH.' },
  shared: { hamsters: 'H.H..HH...H.H.' },
};

export const scenes = {
  'edge-cases': 'Each edge case comes either from a requirement or from the chosen strategy. Pick one to see its input, its expected answer and the array it produces.',
  // Requirements come from the question only. They name what a valid answer must satisfy, not how to build it.
  'req-each-hamster': 'Every H in the string needs a bucket on an adjacent cell. Each hamster must be fed.',
  'req-adjacent': 'The bucket must sit on a cell next to its hamster, so the candidates for each H are its two neighbours.',
  'req-only-empty': 'A bucket can only go on an empty cell (.). A cell with a hamster cannot hold a bucket.',
  'req-impossible': 'If some hamster has no empty neighbour, no valid placement exists, and the answer is -1.',

  'input-output': 'Input: a string of H (hamster) and . (empty) characters. Output: the least number of buckets placed on . cells so every H has a bucket on an adjacent cell, or -1 if impossible.',
  'expected-answer': 'The answer is the least bucket count for the current input, or -1 when some hamster has no empty neighbour.',
  'rule-right-first': 'Prefer the right neighbour. A bucket there also serves the next hamster, so the scan can skip the cell it covers.',
  'rule-left-fallback': 'Use the left neighbour only when the right one is not empty. It is the only remaining way to feed that hamster.',
  'edge-lone': 'A single hamster with no neighbour cell has nowhere to put a bucket, so the answer is -1.',
  'edge-pair': 'In HH.. the first hamster can only use the second cell, which is another hamster. It is impossible, so -1.',
  'edge-chain': 'In H.H.H one bucket between the first two hamsters feeds both, and the third needs its own bucket. The answer is 2.',
  'edge-end': 'A hamster at the end of the string has no right neighbour, so it must use its left neighbour. For .H the answer is 1.',
  'edge-none': 'With no hamsters there is nothing to feed, so the answer is 0.',
  'edge-impossible': 'In .HHH. the middle hamster has no empty neighbour, so the answer is -1.',
  'edge-shared': 'In H.H..HH...H.H. one bucket can serve two hamsters at once, which is why the right-first rule matters.',
  'intuition-scan': 'A single left-to-right pass is enough, because each hamster is decided before the scan moves past it.',
  'alt-brute': 'Data structure: a set of chosen cells (one bit per cell). Every placement is a choice, so trying all sets covers every answer. It is correct but exponential, so it is the baseline.',
  'alt-padded': 'Data structure: a padded string (an H added at each end), so an edge hamster looks like any other. Neighbour checks become string lookups, and a count of H and H.H gives the answer.',
  'alt-constant': 'Data structure: two integers only, no string copy. Only the first and last two characters are checked for an edge failure, so memory stays constant.',
  'alt-oneliner': 'Data structure: built-in substring search and counting. The padded idea in one expression, which is shortest to write but hides the reason for each step.',
  'chosen-greedy': 'Intuition (why one pass with one position counter): each hamster can only be fed from a neighbour, so once the scan has passed a hamster, its choice cannot change. The right cell is tried first because a bucket there also feeds the next hamster. The data structure is one integer, the position.',
};

// Alternative solutions shown as code in the alternatives stage. Each was checked against brute force before use.
export const altCode = {
  'alt-padded': `def minimumBuckets(hamsters):
    if 'HHH' in f'H{hamsters}H':
        return -1
    return hamsters.count('H') - hamsters.count('H.H')`,
  'alt-constant': `def minimumBuckets(hamsters):
    if 'HHH' in hamsters or hamsters[:2] in 'HH' or hamsters[-2:] in 'HH':
        return -1
    return hamsters.count('H') - hamsters.count('H.H')`,
  'alt-oneliner': `def minimumBuckets(hamsters):
    return -1 if 'HHH' in f'H{hamsters}H' else hamsters.count('H') - hamsters.count('H.H')`,
};

// Implement stage: one scene per case the loop can meet. Each case picks the smallest input that reaches it, runs the
// real trace on it, and shows the state just before the case and the state it produces, like "3 dice → 6 coffees".
// target is the flow state the case ends at; the 'before' state is the trace step just before it.
export const CASES = [
  { id: 'case-skip', input: '.H.', target: 'check', signature: 'check>next', title: 'Empty cell: move on',
    rule: "hamsters[house] is '.', so there is nothing to feed: house += 1 and the loop looks at the next cell." },
  { id: 'case-right', input: 'H.', target: 'right', title: 'Rule 1: the right cell is empty',
    rule: "hamsters[house + 1] is '.', so a bucket goes on the right and buckets += 1. That bucket also feeds house + 2, so house += 2 skips it." },
  { id: 'case-left', input: '.H', target: 'left', title: 'Rule 2: only the left cell is empty',
    rule: "The right cell is not '.', but hamsters[house − 1] is, so the bucket goes on the left and buckets += 1." },
  { id: 'case-fail', input: 'HH', target: 'fail', title: 'Rule 3: no empty neighbour',
    rule: 'Neither neighbour is empty, so no bucket can feed this hamster. The code stops and returns -1.' },
  { id: 'case-done', input: 'H.', target: 'done', title: 'The scan finishes',
    rule: 'house has reached n without Rule 3, so every hamster is fed. The code returns buckets.' },
];

// Narration words that name parts of the state. Mentioning one in a sentence highlights it in the caption and visual.
export const HAMSTER_TERMS = {
  hamsters: ['hamster', 'hamsters', 'H'],
  buckets: ['bucket', 'buckets'],
  house: ['house'],
  empty: ['empty'],
};

export const describeState = step => `house = ${step.house}, buckets = ${step.buckets}`;
export const formatInput = input => `"${input}"`;

// The trace records Rule 1 before house += 2, so house is named only when it actually changed.
const caseBeats = caseLearningSteps(definition, CASES, {
  describeState,
  describeAfter: (before, after) => `${after.house !== before.house ? `house = ${after.house}, ` : ''}buckets = ${after.buckets}`,
  formatInput,
  terms: HAMSTER_TERMS,
});

// Case scenes take one beat from their own trace; the closing scene uses your input; other scenes are text.
export function getLearningSteps({ scene, run }) {
  const beats = caseBeats(scene);
  if (beats) return beats;
  if (scene.id === 'your-input') {
    return [{ title: scene.title, narration: run
      ? `Your input "${run.input.s}" goes through these cases one cell at a time and returns ${run.result}. Open the interactive view to watch every step.`
      : scene.title }];
  }
  return [{ title: scene.title, narration: scenes[scene.id] ?? scene.title, code: altCode[scene.id] }];
}

// Solution-flow graph for the Implement stage. Node ids match the flowPath recorded by definition.build.
export const FLOW = {
  nodes: [
    { id: 'start', label: 'house = 0, buckets = 0', title: 'Start the scan', x: 250, y: 8,
      plain: 'Before looking at any cell: no buckets are placed yet, and we start at the first cell (house 0).' },
    { id: 'loop', label: 'house < n ?', title: 'Any cells left?', x: 250, y: 78,
      plain: 'house is the position we are looking at and n is the length of the street. If house is still below n, there is a cell left to check.' },
    { id: 'done', label: 'return buckets', title: 'Return the count', x: 470, y: 8,
      plain: 'Every cell has been checked and every hamster has a bucket beside it, so the number of buckets placed is the answer.' },
    { id: 'check', label: "hamsters[house] == 'H' ?", title: 'Is there a hamster here?', x: 250, y: 158,
      plain: "hamsters[house] is the character at the current position. 'H' means a hamster lives there and needs feeding; '.' means the cell is empty." },
    { id: 'next', label: 'house += 1', title: 'Go to the next cell', x: 0, y: 158,
      plain: 'Move one position to the right and look at the next cell.' },
    { id: 'right', label: 'Rule 1: bucket at i + 1', title: 'Bucket on the right', x: 0, y: 268,
      plain: 'Put a bucket in the empty cell just right of this hamster and add 1 to the count.' },
    { id: 'left', label: 'Rule 2: bucket at i − 1', title: 'Bucket on the left', x: 250, y: 268,
      plain: 'Put a bucket in the empty cell just left of this hamster and add 1 to the count.' },
    { id: 'fail', label: 'Rule 3: return −1', title: 'Impossible: return −1', x: 470, y: 268,
      plain: 'This hamster has another hamster or the end of the street on both sides, so no bucket can be placed beside it. The answer is −1.' },
  ],
  edges: [
    { from: 'start', to: 'loop', label: 'begin the scan',
      why: 'Nothing has been checked yet, so the scan begins at the first cell.' },
    { from: 'loop', to: 'check', label: 'cells left',
      why: 'house is still less than n, so there is a cell to look at.' },
    { from: 'loop', to: 'done', label: 'no cells left',
      why: 'house has reached n: every cell was checked and none hit Rule 3, so every hamster is fed.' },
    { from: 'check', to: 'next', label: 'empty cell',
      why: "The cell holds '.', not a hamster, so there is nothing to feed here. Move on to the next cell." },
    { from: 'check', to: 'right', label: 'right cell empty',
      why: "Rule 1, tried first: the cell to the right is '.'. A bucket there also sits beside the following cell, so it may feed the next hamster too." },
    { from: 'check', to: 'left', label: 'right blocked, left empty',
      why: "Rule 2: the right cell is a hamster or past the end of the street, but the left cell is '.', so that is the only place a bucket can go." },
    { from: 'check', to: 'fail', label: 'both sides blocked', labelAt: 0.65,
      why: 'Rule 3: neither side of this hamster is an empty cell, so it cannot be fed and the whole task is impossible.' },
    { from: 'right', to: 'next', label: 'skip 1 house',
      why: 'The new bucket at house + 1 also touches house + 2. A hamster there is already fed, so the code jumps over it: house += 2, then the usual house += 1.' },
    { from: 'left', to: 'next', label: 'move on', labelAt: 0.7,
      why: 'This hamster is fed now. Continue with the next cell.' },
    { from: 'next', to: 'loop', label: 'back to the loop',
      why: 'After moving to the next cell, ask again whether any cells are left.' },
  ],
};



