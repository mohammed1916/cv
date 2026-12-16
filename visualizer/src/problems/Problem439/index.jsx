import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/ternary-expression-parser.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import TernaryStackScene from './TernaryStackScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '439',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Expression (digits, T, F, ? and :)',
  examples: authoredExamples.map(example => ({ label: example.label, input: example.expression })),
  complexity: 'Time is O(n): each character is pushed or skipped once and each condition pops two values. Space is O(n) for the stack in the worst case.',
  question: 'Evaluate a nested ternary expression made of conditions T or F, digits, ? and :, and return the single value it selects.',
  approaches: [
    { name: 'Right-to-left stack', intuition: 'Scanning from the right, each condition sees its two finished branches on top of the stack, so it can be collapsed immediately.', time: 'O(n)', space: 'O(n)' },
  ],
}

function TernaryParserVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <TernaryStackScene run={run} step={step} />} />
}

export default withProblemStory(TernaryParserVisualizer, storyGuide);
