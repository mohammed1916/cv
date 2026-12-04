// Pure guided-learning content for 1427. No JSX here: the scenes live in LearningScenes.jsx.
import { buildTrace } from './algorithm.js'

// Each requirement edge case has its own fixed input. Its narration ends by stating the answer,
// which the tests check against the solver.
export const EDGE_CASES = [
  {
    id: 'single-character', title: 'One letter',
    s: 'q', shift: [[1, 7], [0, 2]], expected: 'q',
    reasons: [
      'A string of one letter has only one arrangement, so no rotation can change it.',
      'The two operations still contribute to the net shift, but that net reduces to zero modulo 1.',
    ],
  },
  {
    id: 'zero-amount', title: 'Zero amounts',
    s: 'mango', shift: [[0, 0], [1, 0]], expected: 'mango',
    reasons: [
      'An operation with amount zero moves nothing, whatever its direction.',
      'Both operations add nothing to the net shift, so the string keeps its original arrangement.',
    ],
  },
  {
    id: 'opposite-cancel', title: 'Opposite shifts cancel',
    s: 'trace', shift: [[1, 4], [0, 4]], expected: 'trace',
    reasons: [
      'A right shift by four followed by a left shift by four lands every letter back where it started.',
      'In the net count the two amounts cancel to zero, which gives the trivial answer.',
    ],
  },
  {
    id: 'left-only-wrap', title: 'Only left shifts',
    s: 'abcde', shift: [[0, 1]], expected: 'bcdea',
    reasons: [
      'With only one left shift, the net shift is negative, and a plain remainder would be negative too.',
      'Adding the length of the string before taking the remainder maps minus one to a rotation of four.',
    ],
  },
  {
    id: 'whole-length', title: 'Net equals the length',
    s: 'wxyz', shift: [[1, 8], [0, 4]], expected: 'wxyz',
    reasons: [
      'The net shift is four, which is exactly the length of the string.',
      'A rotation by the full length returns every letter to its own place, so the remainder is zero.',
    ],
  },
  {
    id: 'past-length', title: 'Amount larger than the length',
    s: 'abc', shift: [[1, 100]], expected: 'cab',
    reasons: [
      'The amount is far larger than the length, so the string wraps around many times.',
      'Only the remainder of one hundred divided by three matters, which is one, so the answer is one right shift.',
    ],
  },
  {
    id: 'repeated-letters', title: 'Repeated letters',
    s: 'aaaa', shift: [[1, 3]], expected: 'aaaa',
    reasons: [
      'The rotation is real: the net shift is three, which is not zero for a string of four letters.',
      'Every position holds the same letter, so the rotated string looks identical to the original.',
    ],
  },
  {
    id: 'repeated-operations', title: 'Repeated operations',
    s: 'abcdef', shift: [[1, 2], [1, 2], [0, 1]], expected: 'defabc',
    reasons: [
      'Equal operations are not merged specially; each one simply adds its amount to the net shift.',
      'Two right shifts of two and one left shift of one give a net of three, and that rotation is the answer.',
    ],
  },
  {
    id: 'order-free', title: 'Order does not matter',
    s: 'abcde', shift: [[0, 2], [1, 1], [0, 1]], expected: 'cdeab',
    reasons: [
      'The order of the operations does not matter, because rotations of the same string add up.',
      'Here the net is minus two, which becomes a rotation of three for a string of five letters.',
    ],
  },
  {
    id: 'longest-string', title: 'Longest string',
    s: 'abcdefghijklmnopqrstuvwxyzabcd', shift: [[1, 15]], expected: 'pqrstuvwxyzabcdabcdefghijklmno',
    reasons: [
      'Thirty letters is the longest string the solver accepts, so the same reduction covers the largest case.',
      'A right shift of fifteen moves the second half of the string to the front in one rotation.',
    ],
  },
]

const EDGE_BY_ID = Object.fromEntries(EDGE_CASES.map(edge => [edge.id, edge]));

const PHASE_OF_SCENE = {
  'start-state': 'start',
  'add-operation': 'operation',
  'reduce-net': 'normalise',
  'rotate-once': 'rotate',
  'report-result': 'done',
};

const PHASE_REASON = {
  start: 'The solution starts with the original string and a net shift of zero.',
  operation: 'Each operation adds its signed amount to the net shift, and a left shift counts as negative.',
  normalise: 'The net shift is reduced modulo the length, so it becomes a rotation between zero and length minus one.',
  rotate: 'One slice moves the last characters of the string to the front.',
  done: 'The rotated string is the answer for the whole list of operations.',
};

const net = run => run.frames.find(frame => frame.phase === 'normalise')?.snapshot.net ?? 0;
const rotation = run => run.frames.find(frame => frame.phase === 'normalise')?.snapshot.r ?? 0;
const totalAmount = run => run.input.shift.reduce((sum, [, amount]) => sum + amount, 0);

// Each step narrates its reason first, then the frame's own message.
function frameBeats(scene, run, phase, reason) {
  return run.frames.filter(frame => frame.phase === phase).map(step => ({
    title: scene.title,
    narration: `${reason} ${step.message}`,
    step,
  }));
}

export function getLearningSteps({ scene, run }) {
  const edge = EDGE_BY_ID[scene.id];
  if (edge) {
    const edgeRun = buildTrace({ s: edge.s, shift: edge.shift });
    const narration = `${edge.reasons.join(' ')} The answer is "${edgeRun.result}".`;
    return [{ title: scene.title, narration, run: edgeRun }];
  }
  if (!run) return [];
  const n = run.input.s.length;
  const m = run.input.shift.length;
  const total = totalAmount(run);

  switch (scene.id) {
    case 'input-output':
      return [{ title: scene.title, narration: `The input is a string s and a list of operations. Each operation is a pair: direction 0 moves letters left, direction 1 moves them right, and the second number is the amount. This input has ${n} letters and ${m} operations, and the answer is the string after all of them.` }];
    case 'expected-result':
      return [{ title: scene.title, narration: `The answer is one string of the same length, produced after every operation. For the current input the answer is "${run.result}". Each operation rotates the whole string, so every letter appears exactly once in the answer.` }];
    case 'rotations-add':
      return [
        { title: scene.title, narration: 'Rotations of the same string compose by adding their amounts. A right shift by a followed by a right shift by b matches a single right shift by a plus b.' },
        ...run.frames.filter(frame => frame.phase === 'operation').map(step => ({
          title: scene.title,
          narration: `Each step adds its signed amount to the running total. ${step.message}`,
          step,
        })),
      ];
    case 'modulo-once':
      return [
        { title: scene.title, narration: 'A rotation by the full length changes nothing, so every multiple of the length can be removed from the net shift. Taking the remainder once is therefore enough to find the rotation.' },
        ...frameBeats(scene, run, 'normalise', 'Only the remainder changes the string, so the rest of the net shift can be dropped.'),
      ];
    case 'one-rotation':
      return [
        { title: scene.title, narration: 'Rotating right by r means the last r letters move to the front, and the rest slide back in order. A single slice does this in one move, so no letter-by-letter movement is needed.' },
        ...frameBeats(scene, run, 'rotate', 'This is the one physical rotation the solution performs.'),
      ];
    case 'character-steps':
      return [{ title: scene.title, narration: `Apply each operation one letter at a time. For this input the total amount is ${total}, and each single move rebuilds a string of ${n} letters, so the work is about ${total * n} letter moves. The method is easy to check by hand, but it is slow when the amounts are large.` }];
    case 'rotate-per-operation':
      return [{ title: scene.title, narration: `Rotate the string once for each operation with a slice. For this input that is ${m} rotations of about ${n} letters each, so the work is roughly ${m * n} letter copies. The idea is simple and correct, but it repeats work that a single sum could avoid.` }];
    case 'follow-positions':
      return [{ title: scene.title, narration: `Work out where each final position came from by walking the operations backwards. For this input that is about ${n * m} steps, and it is harder to explain than one sum. It answers the same question with more bookkeeping.` }];
    case 'chosen-net':
      return [{ title: scene.title, narration: `The solution sums the signed amounts into one net shift of ${net(run)}, then rotates once by ${rotation(run)}. The total work is O(m + n), which is no worse than any alternative above. It is also the shortest explanation of why the answer is right.` }];
    case 'start-state':
    case 'add-operation':
    case 'reduce-net':
    case 'rotate-once':
    case 'report-result': {
      const phase = PHASE_OF_SCENE[scene.id];
      const beats = frameBeats(scene, run, phase, PHASE_REASON[phase]);
      return beats.length ? beats : [{ title: scene.title, narration: `${PHASE_REASON[phase]} This step is not needed for the current input.` }];
    }
    default:
      return [];
  }
}
