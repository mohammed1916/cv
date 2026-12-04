// Pure learning logic for the guided story of Problem 1696. No JSX here.
import { buildTrace, parseInput } from './algorithm.js'

// Authored examples (not taken from any statement). Edge scene ids match the ids of the edge examples.
export const learningExamples = [
  { id: 'mixed-window-two', label: 'Mixed values, window of two', input: '{"nums":[4,-1,6,-2,3],"k":2}' },
  { id: 'long-mixed-window-three', label: 'Longer mixed run, window of three', input: '{"nums":[5,-8,3,9,-4,2,-6,7,1,-3,4,-1],"k":3}' },
  { id: 'window-one', label: 'Window of one', input: '{"nums":[2,-3,5,1],"k":1}' },
  { id: 'window-full', label: 'Window covers the array', input: '{"nums":[-2,7,-4,6],"k":3}' },
  { id: 'single-cell', label: 'One position', input: '{"nums":[9],"k":1}' },
  { id: 'all-negative', label: 'All negative scores', input: '{"nums":[-5,-1,-8],"k":2}' },
];

export const EDGE_SCENE_IDS = ['window-one', 'window-full', 'single-cell', 'all-negative'];
export const edgeExamples = learningExamples.filter(example => EDGE_SCENE_IDS.includes(example.id));

const PHASE_OF_SCENE = { 'impl-start': 'start', 'impl-pick': 'pick', 'impl-push': 'push', 'impl-done': 'done' };

const fmt = value => (value < 0 ? `(${value})` : `${value}`);

// One narration per trace frame of an implementation phase, built from the frame's own values.
function narrateFrame(run, step) {
  const { nums, k } = run.input;
  const n = nums.length;
  const dp = step.snapshot.dp;
  if (step.phase === 'start') {
    return `dp[0] takes nums[0], which is ${fmt(nums[0])}, because the walk begins at index 0. The deque starts as [0], so index 0 is the only candidate. Every later position reads the front of this deque.`;
  }
  if (step.phase === 'pick') {
    const i = step.i;
    const from = step.from;
    const lo = Math.max(0, i - k);
    const hi = i - 1;
    return `Index ${i} jumps from index ${from}, the deque front, which is the best candidate in the window ${lo} to ${hi}. So dp[${i}] = nums[${i}] + dp[${from}] = ${fmt(nums[i])} + ${fmt(dp[from])} = ${dp[i]}. Only the front is read, so the window never has to be scanned.`;
  }
  if (step.phase === 'push') {
    const i = step.i;
    return `Index ${i} has dp value ${fmt(dp[i])}. Candidates at the back with a value no larger than that are removed, because index ${i} is newer and at least as good for every later position. The deque now holds [${step.snapshot.deque.join(', ')}], with the largest value at the front.`;
  }
  return `All ${n} positions are processed. The answer is dp[${n - 1}] = ${fmt(step.result)}, the best total for ending at the last index. Nothing after the last index is needed, so the trace stops here.`;
}

// Narration for the non-trace scenes, using the concrete values of the run.
function narrateScene(sceneId, run) {
  const { nums, k } = run.input;
  const n = nums.length;
  const sum = nums.reduce((total, value) => total + value, 0);
  const result = run.result;
  switch (sceneId) {
    case 'input-output':
      return `The input is an array nums with ${n} positions and a window size k = ${k}. The output is the largest total score for a path that starts at index 0 and ends at the last index. This run has nums and k = ${k}.`;
    case 'expected-answer':
      return `The answer is dp[${n - 1}], the best score for reaching the last index. For this run it is ${fmt(result)}. Every other dp value is the best score for reaching an earlier index.`;
    case 'start-at-zero':
      return `You always begin at index 0, so its value nums[0] = ${fmt(nums[0])} is the first part of the total. No position before index 0 exists to be reached. The first dp value is therefore ${fmt(nums[0])}.`;
    case 'jump-range':
      return `Each move goes forward by at least one and at most k = ${k} positions. A jump longer than k is not allowed. So each position can only draw its best earlier score from the previous ${k} positions.`;
    case 'score-sums':
      return `Every position you land on adds its value to the total, so a path scores the sum of the values it visits. A negative value lowers the total, so a path may skip it when a better landing exists. The score of this run's best path is ${fmt(result)}.`;
    case 'must-end-last':
      return `The path must finish at index ${n - 1}, the last index, exactly. Positions you skip do not add to the score. A path that stops early is not a valid answer.`;
    case 'window-one':
      return `When k is 1, each jump moves exactly one position, so every index must be visited. The answer is then the plain sum of all values, which is ${fmt(sum)} for this input. The deque holds only the previous index.`;
    case 'window-full':
      return `When k is at least n - 1, the first position can jump straight to the last one. The window then covers every earlier position, so the best earlier score is the window maximum over all of them. The answer for this input is ${fmt(result)}.`;
    case 'single-cell':
      return `With one position, the start is also the end, so the answer is nums[0] = ${fmt(nums[0])}. No jump is made and the deque never changes. This is the smallest valid input.`;
    case 'all-negative':
      return `When every value is negative, the best path uses the least negative landings it can. The deque still keeps the largest, least negative score at the front. The answer can be negative, and for this input it is ${fmt(result)}.`;
    case 'dp-recurrence':
      return `dp[i] is the best score for reaching index i. It equals nums[i] plus the largest dp value among the previous k indices. The recurrence only looks backward, so every value it reads is already final.`;
    case 'window-max':
      return `Checking all k previous positions for each index costs O(n times k). The needed value is a sliding window maximum, and the window moves by one index at a time. So the structure must update quickly as the window slides.`;
    case 'deque-front':
      return `The deque holds candidate indices with decreasing dp values from front to back. The front is therefore the window maximum. An index older than i minus k leaves from the front because it is out of range.`;
    case 'deque-back':
      return `When dp[i] is at least the dp value of a back candidate, that candidate can never be the best again. It is older and not larger, so it is removed from the back. This keeps the deque in decreasing order.`;
    case 'alt-scan':
      return `Look back over the previous k positions for each index. This is simple and correct for small inputs. The cost is O(n times k), which is too slow when k is large.`;
    case 'alt-heap':
      return `A max-heap keyed by dp value can return the largest candidate quickly. Expired indices stay in the heap until they reach the top, and then they are discarded. The cost is O(n log n) time.`;
    case 'alt-deque':
      return `A monotonic deque keeps only candidates that can still win. Each index enters and leaves the deque once, so the total work is O(n). This is the approach the visualizer runs.`;
    case 'choose-deque':
      return `Use the monotonic deque. It gives the window maximum in amortized O(1) time, and each index is handled once. The total time is O(n) and the extra space is O(k).`;
    case 'algorithm-trace':
      return `Step through the full trace of the monotonic deque on this input.`;
    default:
      return 'This step is not needed for the current input.';
  }
}

// Every scene yields at least one beat. Implementation scenes yield one beat per trace frame of their phase.
export function getLearningSteps({ scene, run: given }) {
  const run = given ?? buildTrace(parseInput(learningExamples[0].input));
  const title = scene.title ?? scene.id;
  const phase = PHASE_OF_SCENE[scene.id];
  if (phase) {
    const frames = run.frames.filter(frame => frame.phase === phase);
    if (frames.length) return frames.map(step => ({ title, narration: narrateFrame(run, step), step }));
    return [{ title, narration: 'This operation is not needed for the current input. With one position there is no jump to make, so this step is skipped.', step: null }];
  }
  return [{ title, narration: narrateScene(scene.id, run), step: null }];
}
