// Guided-mode beats. Pure JS so it can be imported without JSX.
import { definition } from './definition.js';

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
  'alt-brute': 'Trying every subset of empty cells is correct but exponential. The greedy scan does the same job in one pass.',
  'alt-padded': 'Pad the string with a hamster on each end, so every edge looks like a hamster. A line of three hamsters then marks an impossible case. Otherwise, every hamster gets a bucket, and each H.H saves one shared bucket.',
  'alt-constant': 'The same count with no padded copy: check the first and last two characters for an edge that fails, then count hamsters minus shared pairs. This uses constant extra memory.',
  'alt-oneliner': 'The padded method in one expression: return -1 when HHH appears in the padded string, otherwise subtract the shared pairs from the hamster count.',
  'chosen-greedy': 'Scan left to right, place on the right when it is empty, otherwise on the left, otherwise return -1.',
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
  { id: 'case-skip', input: '.H.', target: 'check', title: 'Empty cell: move on',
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

export function caseFrames(item) {
  const run = definition.build(item.input);
  const k = run.frames.findIndex(frame => frame.node === item.target);
  return { run, before: run.frames[k - 1], after: run.frames[k] };
}

const caseById = Object.fromEntries(CASES.map(item => [item.id, item]));

// Case scenes take one beat built from their own trace; the closing scene uses your input; other scenes are text.
export function getLearningSteps({ scene, run }) {
  const item = caseById[scene.id];
  if (item) {
    const { before, after } = caseFrames(item);
    return [{
      title: item.title,
      narration: `If the state is house = ${before.house}, buckets = ${before.buckets} on "${item.input}": ${item.rule} The new state is ${after.house !== before.house ? `house = ${after.house}, ` : ''}buckets = ${after.buckets}${after.result !== undefined ? `, and the code returns ${after.result}` : ''}.`,
      step: after,
      caseId: item.id,
    }];
  }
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

export const FLOW_NAMES = { start: 'start', loop: 'house < n', done: 'return buckets', check: 'is H', next: 'house += 1', right: 'Rule 1', left: 'Rule 2', fail: 'Rule 3' };


