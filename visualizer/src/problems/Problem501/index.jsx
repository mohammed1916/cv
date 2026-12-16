import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/find-mode-bst.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import FindModeInBSTScene from './FindModeInBSTScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '501',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Level-order JSON array (null marks a missing child)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.tree) })),
  complexity: 'Time is O(n) for n nodes: one in-order pass with a hash map of counts. Space is O(n) for the counts, plus the recursion stack, which is O(h) for height h.',
  question: 'Given a binary search tree, return every value that occurs most often. Equal values sit on the left side under the duplicate rule.',
  approaches: [
    { name: 'In-order walk with a count map', intuition: 'A binary search tree visited in order lists values in sorted order. Count each value as it appears, and keep the values whose count reaches the running maximum.', time: 'O(n)', space: 'O(n)' },
  ],
}

function FindModeInBSTVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <FindModeInBSTScene run={run} step={step} />} />
}

export default withProblemStory(FindModeInBSTVisualizer, storyGuide);
