import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/increasing-triplet-subsequence.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import IncreasingTripletScene from './IncreasingTripletScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '334',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Numbers (JSON array)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.inputs) })),
  complexity: 'Time is O(n) with one pass. Space is O(1): only the two candidates are stored.',
  question: 'Given an integer array, decide whether there are three positions i < j < k whose values are strictly increasing.',
  approaches: [
    { name: 'Two smallest candidates', intuition: 'Track the smallest value seen (first) and the smallest value that has a smaller value before it (second). Any later value above second completes a triple.', time: 'O(n)', space: 'O(1)' },
  ],
}

function IncreasingTripletVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <IncreasingTripletScene run={run} step={step} />} />
}

export default withProblemStory(IncreasingTripletVisualizer, storyGuide);
