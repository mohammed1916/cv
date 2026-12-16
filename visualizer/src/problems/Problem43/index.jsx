import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/multiply-strings.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import MultiplyStringsScene from './MultiplyStringsScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '43',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Two digit strings, comma separated (e.g. 70839, 4067)',
  examples: authoredExamples.map(example => ({ label: example.label, input: `${example.num1}, ${example.num2}` })),
  complexity: 'Time is O(m × n) for m and n digits. Space is O(m + n) for the result cells.',
  question: 'Given two non-negative integers written as strings, return their product as a string, without converting the whole number to a built-in integer type.',
  approaches: [
    { name: 'Digit-by-digit accumulation', intuition: 'Multiply every pair of digits and add each product into the two cells whose positions sum to i + j and i + j + 1. Carries then move left, and leading zeros are trimmed.', time: 'O(m × n)', space: 'O(m + n)' },
  ],
}

function MultiplyStringsVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <MultiplyStringsScene run={run} step={step} />} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>Each digit pair lands in two fixed cells, so the carry always moves one cell left and never changes earlier digits.</p>
  </>} />
}

export default withProblemStory(MultiplyStringsVisualizer, storyGuide);
