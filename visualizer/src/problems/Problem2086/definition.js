import authoredExamples from '../../config/examples/collection--2086.js';

// Python solution used by the visualizer. Line numbers below are the highlight targets for each trace frame.
export const PYTHON = [
  'class Solution:',
  '    def minimumBuckets(self, hamsters):',
  '        total = len(hamsters)',
  '        house = buckets = 0',
  '        while house < total:',
  '            if hamsters[house] == "H":',
  '                if house + 1 < total and hamsters[house + 1] == ".":',
  '                    buckets += 1',
  '                    house += 2',
  '                elif house - 1 >= 0 and hamsters[house - 1] == ".":',
  '                    buckets += 1',
  '                else:',
  '                    return -1',
  '            house += 1',
  '        return buckets',
].join('\n');

const LINE = { start: 4, inspect: 6, right: 8, skip: 9, left: 11, fail: 13, done: 15 };

const reasons = {
  start: 'Every hamster needs one bucket on an adjacent cell. Scanning left to right with the right neighbour preferred lets one bucket feed two hamsters when possible.',
  inspect: 'A hamster must be fed from its right or left neighbour. Checking the right side first is the choice that can also serve the next hamster.',
  right: 'The right neighbour is empty, so a bucket there feeds this hamster. It also sits next to house + 2, so that house is already fed if it is a hamster.',
  left: 'The right side is blocked, so the only option is the empty left neighbour. Nothing to the right can be fed by it, so the left cell is used only as a fallback.',
  fail: 'Neither neighbour is an empty cell, so no bucket can reach this hamster. The answer is impossible.',
  done: 'Every hamster has been visited and fed. The bucket count is the minimum because each placement covered the most hamsters it could.',
};

export const definition = {
  number: '2086',
  title: 'Minimum Number of Food Buckets to Feed the Hamsters',
  question: 'Place the fewest food buckets on empty cells so that every hamster has a bucket on an adjacent cell. Return -1 if that is impossible.',
  goal: 'Place the fewest food buckets so every hamster has an adjacent bucket.',
  intuition: 'Scan left to right. Put a bucket on the right whenever possible, because it can also feed the next hamster. Use the left cell only when the right cell is not empty.',
  inputLabel: 'JSON object with a "hamsters" string of H and . characters.',
  examples: [
    ...authoredExamples,
    { label: 'A lone hamster has no empty neighbour', input: '{"hamsters":"H"}' },
    { label: 'Two hamsters at the edge block each other', input: '{"hamsters":"HH.."}' },
    { label: 'A chain shares one bucket between two hamsters', input: '{"hamsters":"H.H.H"}' },
  ],
  phases: [
    { id: 'start', label: 'Start', description: reasons.start },
    { id: 'inspect', label: 'Inspect', description: reasons.inspect },
    { id: 'update', label: 'Place', description: 'Place one bucket on the chosen neighbour and count it.' },
    { id: 'done', label: 'Return', description: reasons.done },
  ],
  code: PYTHON.split('\n').map((text, i) => ({ line: i + 1, text })),
  python: PYTHON,
  parse(text) {
    const value = JSON.parse(text);
    const hamsters = value?.hamsters;
    if (typeof hamsters !== 'string' || hamsters.length < 1 || hamsters.length > 100000 || !/^[H.]+$/.test(hamsters)) {
      throw new Error('hamsters must be a string of 1 to 100000 characters, each H or .');
    }
    return hamsters;
  },
  build(hamsters) {
    const cells = [...hamsters];
    const n = cells.length;
    const placed = new Set();
    const frames = [];
    let house = 0;
    let buckets = 0;
    const snap = (phase, line, message, why, extra = {}) => frames.push({
      phase, activeLine: line, pythonLine: line, message, why, house, buckets,
      cells: cells.join(''), placed: [...placed].sort((a, b) => a - b), ...extra,
    });

    snap('start', LINE.start, `Start at house 0 with 0 buckets for ${n} cells.`, reasons.start);
    while (house < n) {
      if (cells[house] === 'H') {
        snap('inspect', LINE.inspect, `House ${house} is a hamster. Check the right cell first.`, reasons.inspect);
        if (house + 1 < n && cells[house + 1] === '.') {
          placed.add(house + 1);
          buckets += 1;
          snap('update', LINE.right, `Place a bucket at ${house + 1} and count it. House ${house + 2} is skipped for this check because the bucket can feed it.`, reasons.right, { branch: 'right', decision: { status: 'match', text: '✓ Right cell is empty → place a bucket at i + 1' } });
          house += 2;
        } else if (house - 1 >= 0 && cells[house - 1] === '.') {
          placed.add(house - 1);
          buckets += 1;
          snap('update', LINE.left, `The right cell is blocked, so place a bucket at ${house - 1} and count it.`, reasons.left, { branch: 'left', decision: { status: 'fallback', text: '↳ Right blocked, left cell is empty → place a bucket at i − 1' } });
        } else {
          snap('done', LINE.fail, `House ${house} has no empty neighbour. Return -1.`, reasons.fail, { result: -1, branch: 'fail', decision: { status: 'fail', text: '✕ Neither neighbour is empty → return -1' } });
          return { frames, result: -1 };
        }
      }
      house += 1;
    }
    snap('done', LINE.done, `Every hamster is fed. Return ${buckets}.`, reasons.done, { result: buckets });
    return { frames, result: buckets };
  },
};
