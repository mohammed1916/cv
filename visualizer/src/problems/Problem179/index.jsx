import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/largest-number.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import LargestNumberScene from './LargestNumberScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '179',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Numbers (JSON array of non-negative integers)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.input) })),
  complexity: 'Time is O(n^2 * L) for n numbers of up to L digits with insertion sort (each comparison builds two strings). Space is O(n * L) for the text forms.',
  question: 'Arrange the given non-negative integers so that their concatenation is the largest possible number.',
  approaches: [
    { name: 'Insertion sort with the a+b vs b+a comparator', intuition: 'Two numbers belong in the order whose concatenation is larger. Insert each text form into the sorted prefix using that rule.', time: 'O(n^2 * L)', space: 'O(n * L)' },
  ],
}

function LargestNumberVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <LargestNumberScene run={run} step={step} />} />
}

export default withProblemStory(LargestNumberVisualizer, storyGuide);
