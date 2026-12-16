import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/different-ways-to-add-parentheses.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import DifferentWaysToAddParenthesesScene from './DifferentWaysToAddParenthesesScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '241',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Expression of digits and + - * (text)',
  examples: authoredExamples.map(example => ({ label: example.label, input: example.input[0] })),
  complexity: 'Time grows with the Catalan number of groupings, but each number range is solved once with memo. Space is O(n²) for the memo table plus the output.',
  intuition: 'We split the expression at each operator and repeat until every range of numbers has its full list of values.',
  question: 'Given an expression of numbers and the operators + - *, return every value that different groupings with parentheses can produce.',
  approaches: [
    { name: 'Split at each operator with memo', intuition: 'Pick an operator as the last one evaluated, solve both sides, and combine every pair of values. Memoise each range of numbers.', time: 'O(n · C(n)) for n operators, C is the Catalan number', space: 'O(n²) memo plus output' },
    { name: 'Interval table, bottom up', intuition: 'Fill the same table from short ranges to long ones without recursion. It combines the same pairs of values as the recursion.', time: 'Same pair count as the recursion', space: 'O(n²) table plus output' },
  ],
}

function DifferentWaysToAddParenthesesVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <DifferentWaysToAddParenthesesScene run={run} step={step} />} />
}

export default withProblemStory(DifferentWaysToAddParenthesesVisualizer, storyGuide);
