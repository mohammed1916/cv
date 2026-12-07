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
  // Each frame records flowPath: the flow-graph states the code passed through since the previous frame
  // (see FLOW below), so the state graph shows the real route, including skipped empty cells.
  build(hamsters) {
    const cells = [...hamsters];
    const n = cells.length;
    const placed = new Set();
    const frames = [];
    let house = 0;
    let buckets = 0;
    let trail = ['start'];
    const snap = (phase, line, message, why, extra = {}) => {
      frames.push({
        phase, activeLine: line, pythonLine: line, message, why, house, buckets,
        cells: cells.join(''), placed: [...placed].sort((a, b) => a - b),
        flowPath: trail, node: trail.at(-1), ...extra,
      });
      trail = [];
    };

    snap('start', LINE.start, `Set house = 0 and buckets = 0 for ${n} cells.`, reasons.start);
    for (;;) {
      trail.push('loop');
      if (!(house < n)) break;
      trail.push('check');
      if (cells[house] === 'H') {
        snap('inspect', LINE.inspect, `hamsters[${house}] is H. Rule 1: use the right cell if hamsters[${house + 1}] is '.'. Rule 2: otherwise use the left cell if hamsters[${house - 1}] is '.'. Rule 3: otherwise return -1.`, reasons.inspect);
        if (house + 1 < n && cells[house + 1] === '.') {
          trail.push('right');
          placed.add(house + 1);
          buckets += 1;
          snap('update', LINE.right, `Rule 1: hamsters[${house + 1}] is '.', so buckets becomes ${buckets} with a bucket at ${house + 1}. That bucket also feeds house ${house + 2}, so house += 2 skips it.`, reasons.right,
            { branch: 'right', decision: { status: 'match', text: '✓ Right cell is empty → place a bucket at i + 1' } });
          house += 2;
        } else if (house - 1 >= 0 && cells[house - 1] === '.') {
          trail.push('left');
          placed.add(house - 1);
          buckets += 1;
          snap('update', LINE.left, `Rule 2: hamsters[${house + 1}] is not '.', but hamsters[${house - 1}] is, so buckets becomes ${buckets} with a bucket at ${house - 1}.`, reasons.left,
            { branch: 'left', decision: { status: 'fallback', text: '↳ Right blocked, left cell is empty → place a bucket at i − 1' } });
        } else {
          trail.push('fail');
          snap('done', LINE.fail, `Rule 3: neither neighbour of house ${house} is '.', so it cannot be fed. Return -1.`, reasons.fail,
            { result: -1, branch: 'fail', decision: { status: 'fail', text: '✕ Neither neighbour is empty → return -1' } });
          return { frames, result: -1, input: { s: hamsters } };
        }
      }
      trail.push('next');
      house += 1;
    }
    trail.push('done');
    snap('done', LINE.done, `house reached ${n}, so every hamster is fed. Return buckets = ${buckets}.`, reasons.done, { result: buckets });
    return { frames, result: buckets, input: { s: hamsters } };
  },
};
