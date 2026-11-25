import withProblemStory from '../../components/shared/withProblemStory';
import AlgorithmWorkspace from '../../components/shared/AlgorithmWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/260.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import SingleNumberIIIScene from './SingleNumberIIIScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '260',
  parse: parseInput,
  build: values => assertWorkspaceRun(algorithm, buildTrace(values)),
  inputLabel: 'Values (JSON array of integers)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.input) })),
  complexity: 'Time is O(n): one XOR pass, one partition pass. Space is O(1) beyond the output pair.',
  question: 'Given an array where every value appears twice except two values that appear once, return those two values in any order.',
  approaches: [
    { name: 'XOR and partition by the lowest set bit', intuition: 'XOR of everything gives a XOR b. Any set bit of that result separates a from b, so XOR each side separately.', time: 'O(n)', space: 'O(1)' },
  ],
}

function SingleNumberIIIVisualizer() {
  return <AlgorithmWorkspace definition={definition} renderVisual={({ run, step }) => <SingleNumberIIIScene run={run} step={step} />} />
}

export default withProblemStory(SingleNumberIIIVisualizer, storyGuide);
