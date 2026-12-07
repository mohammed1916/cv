// Guided-mode beats. Pure JS so it can be imported without JSX.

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

const implIds = ['start', 'inspect', 'update', 'done'];

// Implementation scenes take one beat per trace frame with that phase; other scenes take one text beat.
export function getLearningSteps({ scene, run }) {
  if (implIds.includes(scene.id)) {
    if (!run) return [];
    return run.frames.filter(frame => frame.phase === scene.id).map(frame => ({
      title: scene.title,
      narration: `${frame.why} ${frame.message}`.trim(),
      step: frame,
    }));
  }
  return [{ title: scene.title, narration: scenes[scene.id] ?? scene.title, code: altCode[scene.id] }];
}
