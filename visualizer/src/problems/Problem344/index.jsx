import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/reverse-string.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import ReverseStringScene from './ReverseStringScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap });

const definition = {
  ...algorithm,
  number: '344',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Array of single characters as JSON, e.g. ["h","e","l","l","o"]',
  // The authored "Empty" preset is dropped: the official length is at least 1, so it is not a valid input.
  examples: authoredExamples.filter(example => example.s.length > 0).map(example => ({ label: example.label, input: JSON.stringify(example.s) })),
  complexity: 'Time is O(n) with about n/2 swaps. Space is O(1) because the swap is in place.',
  question: 'Reverse an array of characters in place, using constant extra memory.',
  approaches: [
    { name: 'Two pointers', intuition: 'Swap the outermost unswapped pair, then move both pointers inward until they meet.', time: 'O(n)', space: 'O(1)' },
  ],
};

function ReverseStringVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <ReverseStringScene run={run} step={step} />} />;
}

export default withProblemStory(ReverseStringVisualizer, storyGuide);
