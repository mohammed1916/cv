import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/bitwise-and-of-numbers-range.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import BitRangeScene from './BitRangeScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '201',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Range as JSON [left, right]',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify([example.left, example.right]) })),
  complexity: 'Time is O(log right): each step removes one bit. Space is O(1).',
  question: 'Given two integers left and right, return the bitwise AND of every integer from left to right, inclusive.',
  approaches: [
    { name: 'Shift to the common prefix', intuition: 'Any bit that changes inside the range is cleared by the AND. Shift both ends right until they are equal, then shift the shared prefix back.', time: 'O(log right)', space: 'O(1)' },
  ],
}

function BitwiseAndRangeVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <BitRangeScene run={run} step={step} />} />
}

export default withProblemStory(BitwiseAndRangeVisualizer, storyGuide);
