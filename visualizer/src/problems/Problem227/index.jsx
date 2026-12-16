import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/basic-calculator-ii.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import CalculatorStackScene from './CalculatorStackScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '227',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Expression (digits, + - * / and spaces, no parentheses)',
  examples: authoredExamples.map(example => ({ label: example.label, input: example.expr })),
  complexity: 'Time is O(n) for n characters: one pass. Space is O(n) for the stack of deferred terms in the worst case (for example, an expression of only + and -).',
  intuition: 'We read one character at a time and repeat until the last character is read; then we add the deferred terms on the stack.',
  question: 'Evaluate an expression of non-negative integers joined by + - * / with spaces allowed, using the usual precedence: × and ÷ before + and −. Division truncates toward zero. There are no parentheses.',
  approaches: [
    { name: 'One pass with a deferred-term stack', intuition: 'Push + terms and negated − terms; combine × and ÷ with the stack top immediately; sum the stack at the end.', time: 'O(n)', space: 'O(n)' },
  ],
}

function Problem227Visualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <CalculatorStackScene run={run} step={step} />} />
}

export default withProblemStory(Problem227Visualizer, storyGuide);
