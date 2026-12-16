import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/longest-repeating-char-replace.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import LongestRepeatingScene from './LongestRepeatingScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '424',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Letters and k, as "letters,k"',
  examples: authoredExamples.map(example => ({ label: example.label, input: `${example.s},${example.k}` })),
  complexity: 'Time is O(n) because each index enters and leaves the window at most once. Space is O(1) for at most 26 uppercase letter counts.',
  question: 'Given uppercase letters and an integer k, change at most k letters so that one letter fills the longest possible contiguous substring. Return that length.',
  approaches: [
    { name: 'Sliding window with the majority count', intuition: 'A window is valid when its size minus its most frequent letter count is at most k. Grow on the right, and shrink from the left only when the window becomes invalid.', time: 'O(n)', space: 'O(1)' },
  ],
}

function LongestRepeatingVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <LongestRepeatingScene run={run} step={step} />} />
}

export default withProblemStory(LongestRepeatingVisualizer, storyGuide);
