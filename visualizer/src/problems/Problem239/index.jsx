import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/sliding-window-maximum.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import SlidingWindowMaxScene from './SlidingWindowMaxScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '239',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'JSON object {"nums": [...], "k": n}',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify({ nums: example.nums, k: example.k }) })),
  complexity: 'Time is O(n): each index enters and leaves the deque at most once. Space is O(k) for the deque plus the output.',
  question: 'Given an integer array and a window size k, return the maximum of each window of k consecutive values as the window slides one step at a time.',
  approaches: [
    { name: 'Monotonic deque', intuition: 'Keep indices whose values decrease from front to back. The front is the window maximum, and the back is trimmed when a larger value arrives.', time: 'O(n)', space: 'O(k)' },
    { name: 'Scan each window', intuition: 'Take the maximum of every window directly. It is simple but repeats work across overlapping windows.', time: 'O(n·k)', space: 'O(1)' },
  ],
}

function SlidingWindowMaxVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <SlidingWindowMaxScene run={run} step={step} />} />
}

export default withProblemStory(SlidingWindowMaxVisualizer, storyGuide);
