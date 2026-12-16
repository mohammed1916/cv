import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/282.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import ExpressionOperatorsScene from './ExpressionOperatorsScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '282',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Digits and target as JSON, e.g. ["2345", 17]',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.input) })),
  intuition: 'We try an operand and an operator, then repeat until every digit is used. Then we keep only the expressions that reach the target.',
  complexity: 'Time is O(4^n × n) in the worst case for n digits, because each gap can take a concatenation or one of three operators. Space is O(n) for recursion plus the output.',
  question: 'Given a string of digits and a target, insert +, - or * between digits, or leave them joined, so the expression evaluates to the target. Multi-digit numbers cannot start with 0. List every valid expression.',
  approaches: [
    { name: 'Backtracking with the last term', intuition: 'Choose each operand, then try +, - and *. For *, subtract the previous term and add it multiplied by the new operand, so precedence is respected in one pass.', time: 'O(4^n × n)', space: 'O(n)' },
  ],
}

function ExpressionOperatorsVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <ExpressionOperatorsScene run={run} step={step} />} />
}

export default withProblemStory(ExpressionOperatorsVisualizer, storyGuide);
