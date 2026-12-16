import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/sum-of-two-integers.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import Problem371Scene from './Problem371Scene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '371',
  parse: parseInput,
  build: text => assertWorkspaceRun(algorithm, buildTrace(parseInput(text))),
  inputLabel: 'a, b (integers from -1000 to 1000)',
  examples: authoredExamples.map(example => ({ label: example.label, input: `${example.a}, ${example.b}` })),
  complexity: 'Time is O(1) in practice: each round moves carries left, and a 32-bit value needs at most 32 rounds. Space is O(1).',
  question: 'Return the sum of two integers without using the + or − operators.',
  approaches: [
    { name: 'XOR for sum, AND for carry', intuition: 'XOR adds bits without carrying. AND marks the bits that carry, and shifting them left gives the next carry. Repeat until nothing carries.', time: 'O(1) for 32-bit values', space: 'O(1)' },
  ],
}

function Problem371Visualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <Problem371Scene run={run} step={step} />} renderReasoning={({ step }) => <p>{step.why}</p>} />
}

export default withProblemStory(Problem371Visualizer, storyGuide);
