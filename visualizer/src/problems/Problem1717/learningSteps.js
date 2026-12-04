// Narration for the guided story. Pure JS: every beat is drawn from the trace run, or from the input it was built from.

// Authored edge inputs, one per edge scene. They are not from any problem statement.
export const edgeExamples = {
  'equal-scores': { label: 'Equal scores', input: '{"s":"abba","x":4,"y":4}' },
  'no-removable-pairs': { label: 'No removable pairs', input: '{"s":"bbb","x":5,"y":1}' },
  'exposed-pair': { label: 'Exposed pair', input: '{"s":"aabb","x":3,"y":1}' },
  'single-letter': { label: 'Single letter', input: '{"s":"b","x":7,"y":2}' },
};

const IMPLEMENTATION = ['choose', 'first', 'second', 'done'];
const TITLES = { choose: 'Choose the order', first: 'First pass', second: 'Second pass', done: 'Total' };

// The pair removed by a pass: the more valuable one first, then the other.
function pairFor(phase, run) {
  const { x, y } = run.input;
  const firstPair = x >= y ? 'ab' : 'ba';
  if (phase === 'first') return firstPair;
  return firstPair === 'ab' ? 'ba' : 'ab';
}

const stackText = stack => (stack.length ? stack.join(' ') : 'empty');

// Narration for one frame of a pass: what the stack did, and why.
function frameNarration(frame, run) {
  const pair = pairFor(frame.phase, run);
  const stack = frame.stack ?? [];
  if (frame.phase === 'choose') {
    return `${frame.message} Taking the pair with more points first is the rule for both passes. The other pair is then removed from whatever letters are left.`;
  }
  if (frame.phase === 'done') {
    return `${frame.message} The total is the points from the first pass plus the points from the second pass. Nothing else is added.`;
  }
  if (frame.message.startsWith('Pair')) {
    return `${frame.message} The new letter completed "${pair}" with the top of the stack, so both letters left the string. The stack now reads ${stackText(stack)} from bottom to top.`;
  }
  return `${frame.message} The stack now reads ${stackText(stack)} from bottom to top. The letter only joins the stack, because the top and this letter do not spell "${pair}".`;
}

function passBeats(phase, run) {
  const frames = run.frames.filter(frame => frame.phase === phase);
  if (!frames.length) {
    return [{ title: TITLES[phase], narration: 'No letters are left for this pass, so it adds no points. The stack stays empty and the total is unchanged.', step: null }];
  }
  return frames.map(step => ({ title: TITLES[phase], narration: frameNarration(step, run), step }));
}

const requirementText = {
  'input-output': run => `The input is a string s made only of a and b, plus two scores x and y. Each "ab" removed earns x points, and each "ba" removed earns y points. For this input x is ${run.input.x} and y is ${run.input.y}.`,
  'expected-score': run => `The answer is one number: the most points you can collect. The visual shows the points from each pass and their sum. For this input the answer is ${run.result}.`,
  'only-ab-ba': () => 'Only the two-letter substrings ab and ba can be removed. Any other pair, such as aa or bb, stays where it is. A removal joins the letters on either side of the gap.',
  'removal-shortens': () => 'Each removal deletes two adjacent letters, so the string gets two letters shorter. The letters on either side of the gap become neighbours. That can create a new pair which was not there before.',
  'each-removal-scores': run => `Every removal adds points: ${run.input.x} for ab and ${run.input.y} for ba. Only pairs you actually remove count. The score is the sum over all removals you make.`,
  'order-changes-total': () => 'Which pair you remove first can change how many of each pair you get. Removing one kind can destroy the chance to remove the other. So the order is part of the answer, not a detail.',
  'equal-scores': () => 'When x equals y, the two pairs earn the same points, so there is no value to prefer one. The stack still removes pairs in a fixed order. The total is x times the number of removals made.',
  'no-removable-pairs': () => 'If the string has no ab and no ba, nothing is removed and the answer is 0. A string of one repeated letter, such as bbb, never forms a pair. The stack simply keeps every letter.',
  'exposed-pair': () => 'Removing one pair can make a second pair appear from its neighbours. In aabb the middle ab goes, which leaves a next to b, another ab. A single stack pass finds this, because the new top is checked against the next letter.',
  'single-letter': () => 'A string of one letter has no two-letter substring, so the answer is 0 whatever x and y are. The stack holds that one letter and the pass ends. This is the simplest path through the code.',
  'input-limits': () => 'The visualization caps s at 30 letters and x and y at 10000, so every stack frame fits on screen. The method itself is linear and does not need those caps. Only the letters a and b may appear in s.',
  'higher-first': () => 'An ab and a ba can compete for the same letters. Taking the more valuable pair first is the safe choice. The other pair is then removed from whatever letters are left.',
  'stack-scan': () => 'A stack lets you scan the string from left to right once. Each letter is compared only with the top of the stack. If the top and the new letter spell the chosen pair, both are removed.',
  'local-repair': () => 'A removal only changes the letters next to it, so the only new pair can form at that spot. The stack already keeps that spot at its top. That is why one pass finds every removable pair.',
  'any-order': () => 'Remove whichever pair appears first from the left. This ignores the scores, so it can take the cheaper pair and block a more valuable one. It is not guaranteed to be the best total.',
  'try-both-orders': () => 'Try every order of removals and keep the best total. Searching every choice gives the exact answer, but the work grows too fast for long strings. It is useful only as a check on small inputs.',
  'rescan-until-stable': () => 'Scan the whole string, delete the pairs found, and repeat until no ab or ba remains. Each rescan costs a full pass, and the number of rounds can grow with the string. The stack avoids this by checking only the spot where a removal happened.',
  'chosen-approach': () => 'Use the stack with the more valuable pair first, then the stack with the other pair. This is one linear pass for each pair kind. It agrees with an exhaustive check on short strings.',
};

export function getLearningSteps({ scene, run }) {
  if (!run || !scene) return [];
  if (IMPLEMENTATION.includes(scene.id)) return passBeats(scene.id, run);
  const text = requirementText[scene.id];
  if (!text) return [];
  return [{ title: scene.title, narration: text(run) }];
}
