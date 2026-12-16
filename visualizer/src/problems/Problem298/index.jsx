import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/298.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import LongestConsecutiveScene from './LongestConsecutiveScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

// Presets are stored as [array]; the workspace input is the array itself.
const unwrap = input => (input.length === 1 && Array.isArray(input[0]) ? input[0] : input)

// The authored "One chain" preset uses heap-style slots (children of slot i at 2i+1 and 2i+2), which is
// not level order and is rejected by the parser. It is dropped here and replaced by the same chain
// written in level order. The authored file itself is not edited from this folder.
const LEVEL_ORDER_CHAIN = { label: 'One chain, level order', input: '[3,null,4,null,5]' };

const presetExamples = authoredExamples
  .map(example => ({ label: example.label, input: JSON.stringify(unwrap(example.input)) }))
  .filter(example => {
    try {
      parseInput(example.input);
      return true;
    } catch {
      return false;
    }
  });

const definition = {
  ...algorithm,
  number: '298',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Tree (level-order JSON array, null for missing children)',
  examples: [...presetExamples, LEVEL_ORDER_CHAIN],
  complexity: 'One depth-first walk visits each node once, so O(n) time. Space is O(h) for the recursion, where h is the height.',
  question: 'Find the longest downward path in a binary tree where each step goes from a parent to a child and the value rises by exactly one. Return its length in nodes.',
  intuition: 'Carry the current run down the tree. Each child either continues the run by exactly one or starts a fresh run.',
  approaches: [
    { name: 'Depth-first walk with run length', intuition: 'Carry the current run length down the tree. A child extends the run when its value is parent + 1, and otherwise starts a new run at 1.', time: 'O(n)', space: 'O(h)' },
  ],
}

function LongestConsecutiveVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <LongestConsecutiveScene run={run} step={step} />} />
}

export default withProblemStory(LongestConsecutiveVisualizer, storyGuide);
