import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/next-greater-element-i.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import NextGreaterScene from './NextGreaterScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '496',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'JSON object with nums1 and nums2 (visual shows up to 20 values in nums2)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify({ nums1: example.nums1, nums2: example.nums2 }) })),
  complexity: 'Time is O(n + m) where n = nums2.length and m = nums1.length: each value is pushed and popped at most once. Space is O(n) for the stack and the map.',
  question: 'For each value in nums1, find the first value to its right in nums2 that is larger than it, or -1 when none exists.',
  approaches: [
    { name: 'Scan right for each value', intuition: 'For each nums1 value, scan nums2 to the right of its position until a larger value appears.', time: 'O(n × m)', space: 'O(1)' },
    { name: 'Monotonic stack', intuition: 'Keep a stack of values still waiting for a larger one. A new value resolves every smaller value on top of the stack.', time: 'O(n + m)', space: 'O(n)' },
  ],
}

function NextGreaterVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <NextGreaterScene run={run} step={step} />} />
}

export default withProblemStory(NextGreaterVisualizer, storyGuide);
