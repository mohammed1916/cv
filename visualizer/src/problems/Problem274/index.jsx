import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/274.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import HIndexScene from './HIndexScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '274',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'JSON array of citation counts',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.input) })),
  complexity: 'Time is O(n log n) for the sort and O(n) for the scan. Space is O(n) for the sorted copy.',
  question: 'Given how many citations each paper received, return the largest h such that h papers each have at least h citations.',
  approaches: [
    { name: 'Sort, then scan', intuition: 'Sorting descending puts the strongest papers first. Walk down the list; the answer is the last rank that the paper count still reaches.', time: 'O(n log n)', space: 'O(n)' },
  ],
}

function HIndexVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <HIndexScene run={run} step={step} />} />
}

export default withProblemStory(HIndexVisualizer, storyGuide);
