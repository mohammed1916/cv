import withProblemStory from '../../components/shared/withProblemStory';
import AlgorithmWorkspace from '../../components/shared/AlgorithmWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/eval-rpn.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import EvalRPNScene from './EvalRPNScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '150',
  parse: parseInput,
  build: text => assertWorkspaceRun(algorithm, buildTrace(parseInput(text))),
  inputLabel: 'Tokens (JSON array of strings)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.tokens) })),
  complexity: 'Time is O(n) for n tokens, because each token is pushed once and popped at most once. Space is O(n) for the stack.',
  question: 'Evaluate an expression written in postfix (reverse Polish) notation, where each operator applies to the two values before it.',
  approaches: [
    { name: 'Stack evaluation', intuition: 'Push numbers. When an operator appears, pop the right and left operands, apply the operator, and push the result.', time: 'O(n)', space: 'O(n)' },
  ],
}

function EvalRPNVisualizer() {
  return <AlgorithmWorkspace definition={definition} renderVisual={({ run, step }) => <EvalRPNScene run={run} step={step} />} />
}

export default withProblemStory(EvalRPNVisualizer, storyGuide);
