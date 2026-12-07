// Guided-mode beats. Pure JS so it can be imported without JSX.

export const edgeExamples = {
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
  'edge-end': 'A hamster at the end of the string has no right neighbour, so it must use its left neighbour. For .H the answer is 1.',
  'edge-none': 'With no hamsters there is nothing to feed, so the answer is 0.',
  'edge-impossible': 'In .HHH. the middle hamster has no empty neighbour, so the answer is -1.',
  'edge-shared': 'In H.H..HH...H.H. one bucket can serve two hamsters at once, which is why the right-first rule matters.',
  'intuition-scan': 'A single left-to-right pass is enough, because each hamster is decided before the scan moves past it.',
  'alt-brute': 'Trying every subset of empty cells is correct but exponential. The greedy scan does the same job in one pass.',
  'chosen-greedy': 'Scan left to right, place on the right when it is empty, otherwise on the left, otherwise return -1.',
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
  return [{ title: scene.title, narration: scenes[scene.id] ?? scene.title }];
}
