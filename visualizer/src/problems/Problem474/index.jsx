import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/ones-and-zeroes.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import BudgetTableScene from './BudgetTableScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '474',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Strings, m and n (JSON object)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify({ strs: example.strs, m: example.m, n: example.n }) })),
  complexity: 'Time is O(L * m * n) for L strings, counting each string over the budget table. Space is O(m * n) for the table. The visual is capped at 8 strings and budgets up to 8.',
  question: 'Given binary strings and a budget of zeros m and ones n, choose the largest number of strings whose zeros and ones together stay within the budget.',
  approaches: [
    { name: 'Two-dimensional knapsack', intuition: 'Treat each string as an item with two costs. Walk the budgets downward so each string is used at most once, keeping the best count per budget pair.', time: 'O(L * m * n)', space: 'O(m * n)' },
  ],
}

function OnesAndZeroesVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <BudgetTableScene run={run} step={step} />} />
}

export default withProblemStory(OnesAndZeroesVisualizer, storyGuide);
