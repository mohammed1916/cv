// Scene-to-beat mapping for the guided story. Pure JS so the node test can import it directly.
import { buildTrace } from './algorithm.js';

// Authored teaching inputs as [points, brainpower] pairs. None is taken from a problem statement.
export const edgeExamples = {
  single: [[7, 0]],
  zeroBrain: [[2, 0], [3, 0], [4, 0]],
  pastEnd: [[5, 9], [1, 0]],
  skipWins: [[1, 2], [10, 0]],
  chain: [[5, 1], [1, 0], [1, 0]],
  bigEqual: [[100000, 0], [100000, 0], [100000, 0]],
};

// Which authored example each edge-case scene demonstrates.
export const edgeSceneExample = {
  'edge-single-question': 'single',
  'edge-zero-brainpower': 'zeroBrain',
  'edge-brainpower-past-end': 'pastEnd',
  'edge-skip-beats-solve': 'skipWins',
  'edge-solve-beats-skip': 'chain',
  'edge-forced-skip-chain': 'chain',
  'edge-equal-questions': 'bigEqual',
  'edge-largest-points': 'bigEqual',
};

const EDGE_TEXT = {
  'edge-single-question': example => `With one question there is nothing to skip into, so solving it is the only way to earn points. Here the answer is ${example.result}, which is that question's points.`,
  'edge-zero-brainpower': example => `Brainpower 0 means solving a question locks out nothing, so every question can be taken. Here every question is solved and the answer is ${example.result}.`,
  'edge-brainpower-past-end': example => `A brainpower block that runs past the last question still earns its points; it just has nothing left to lock out. Here the answer is ${example.result}, so the long block changes nothing after question 0.`,
  'edge-skip-beats-solve': example => `Sometimes the best move is to skip a small question and keep a larger later one. Solving question 0 would lock out question 1, so skipping it is better. Here the answer is ${example.result}.`,
  'edge-solve-beats-skip': example => `Solving a question is worth it when its points outweigh the skipped ones. Taking question 0 costs question 1 but still leaves question 2 open. Here the answer is ${example.result}.`,
  'edge-forced-skip-chain': example => `Solving question 0 forces a skip of question 1, but question 2 is still reachable afterwards. The chain of forced skips must be followed exactly. Here the answer is ${example.result}.`,
  'edge-equal-questions': example => `When every question has the same points, the best total comes from solving as many as the locks allow. With brainpower 0 that is every question, giving ${example.result}.`,
  'edge-largest-points': example => `Points up to 100000 each still add up exactly when summed over many questions. Here the total is ${example.result}, so large values need no special handling.`,
};

const TEXT = {
  'input-output': 'The input is a list of questions, each written as [points, brainpower]. The output is the largest total number of points you can earn. Each question can be solved or skipped.',
  'expected-answer': 'Solving a question earns its points, then the next brainpower questions are locked out. Skipping a question earns nothing and moves on to the next one. The answer is the largest total over every valid choice.',
  'requirement-rule': 'Solving question i earns points[i] and locks out the next brainpower[i] questions. Skipping question i earns nothing and simply moves to question i + 1. The task is to choose solve or skip for each question so the total is largest.',
  'intuition-from-end': 'Looking at the last question first makes the decision small: solving it or skipping it are the only options. Once the best total from every later question is known, the earlier decision uses those answers. This is why the method works from the end.',
  'intuition-two-choices': 'Every question offers exactly two choices, and each choice leads to a smaller problem on a later suffix. Skipping leads to question i + 1. Solving leads to question i + brainpower[i] + 1, past the locked block.',
  'intuition-reuse': 'Many different paths reach the same later question, so recomputing its best total would repeat work. Storing each suffix answer once lets every path reuse it. Each question is then decided with a constant amount of work.',
  'alt-brute-force': 'One option is to try every subset of questions that respects the lock rule. That is correct but grows exponentially with the number of questions. With up to 30 questions it is too slow to trust.',
  'alt-greedy-points': 'Taking the questions with the most points first looks tempting. It fails when a high-point question locks out two medium ones that together earn more. A greedy rule cannot see that trade-off.',
  'alt-forward-dp': 'A forward table could record the best total so far and push each choice forward to the question it unlocks. This also works, but it must combine many incoming values at each position. The suffix table keeps each position to two simple comparisons.',
  'chosen-strategy': 'Fill a table from the last question back to the first, where entry i is the best total from question i onward. Each entry compares skipping with solving and jumping past the locked block. Both choices read entries that are already computed.',
  base: 'Past the last question no points remain, so the table starts with zero. This base value is what the final real question uses when it is solved or skipped.',
  compute: 'For each question from the end, compare skipping it with solving it. Skipping reads the next entry; solving adds its points to the entry after the locked block. The larger value is stored.',
  done: 'The table entry for question 0 holds the best total from the start. That is the value the method returns.',
};

const TITLES = {
  base: 'Base case',
  compute: 'Compare skip and solve',
  done: 'Return the answer',
};

// Frames are filtered by kind when present, otherwise by phase.
const IMPLEMENTATION = { base: ['base'], compute: ['compute'], done: ['done'] };

function exampleSummary(run) {
  return `${run.input.questions.length} questions`;
}

// One beat per frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const keys = IMPLEMENTATION[scene.id];
  if (keys) {
    if (!run) return [{ title: scene.title, narration: TEXT[scene.id] }];
    const steps = run.frames.filter(frame => keys.includes(frame.kind ?? frame.phase));
    if (steps.length) return steps.map(step => ({ title: TITLES[scene.id], narration: `${TEXT[scene.id]} ${step.message}`.trim(), step }));
    return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }];
  }
  if (EDGE_TEXT[scene.id]) {
    const example = buildTrace({ questions: edgeExamples[edgeSceneExample[scene.id]] });
    return [{ title: scene.title, narration: EDGE_TEXT[scene.id](example) }];
  }
  if (scene.id === 'input-output' && run) {
    return [{ title: scene.title, narration: `${TEXT['input-output']} This input has ${exampleSummary(run)}.` }];
  }
  if (scene.id === 'expected-answer' && run) {
    return [{ title: scene.title, narration: `${TEXT['expected-answer']} For the current input the answer is ${run.result}.` }];
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }];
}
