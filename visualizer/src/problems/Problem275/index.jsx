import withProblemStory from '../../components/shared/withProblemStory';
import AlgorithmWorkspace from '../../components/shared/AlgorithmWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/275.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import HIndexIIScene from './HIndexIIScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '275',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Sorted citations (comma-separated or JSON array)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.input) })),
  complexity: 'Time is O(log n) for the binary search. Space is O(1).',
  question: 'Given citation counts sorted in ascending order, find the h-index: the largest h such that h papers each have at least h citations.',
  approaches: [
    { name: 'Binary search on the sorted array', intuition: 'The predicate citations[i] >= n - i is monotone, so find its leftmost true index; the answer is n minus that index.', time: 'O(log n)', space: 'O(1)' },
  ],
}

function HIndexIIVisualizer() {
  return <AlgorithmWorkspace definition={definition} renderVisual={({ run, step }) => <HIndexIIScene run={run} step={step} />} />
}

export default withProblemStory(HIndexIIVisualizer, storyGuide);
