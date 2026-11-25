import withProblemStory from '../../components/shared/withProblemStory';
import AlgorithmWorkspace from '../../components/shared/AlgorithmWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/optimal-account-balancing.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import Problem465Scene from './Problem465Scene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '465',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Transactions as JSON triples [from, to, amount]',
  examples: authoredExamples.map(example => ({ label: example.label, input: example.text })),
  complexity: 'Time is exponential in the worst case over the non-zero balances, with pruning by settled entries. Space is O(n) for the balance table and recursion. The step-by-step trace covers up to 8 non-zero balances; the Python solution has no such limit. Official bounds are unverified here.',
  question: 'Given transactions between people, find the fewest transfers that settle every debt.',
  approaches: [
    { name: 'Net balances, then backtrack', intuition: 'Only net balances matter. Settle the first non-zero person into a partner with the opposite sign, and search the partners for the fewest transfers.', time: 'Exponential in the number of non-zero balances, pruned by settled entries', space: 'O(n)' },
  ],
}

function Problem465Visualizer() {
  return <AlgorithmWorkspace definition={definition} renderVisual={({ run, step }) => <Problem465Scene run={run} step={step} />} />
}

export default withProblemStory(Problem465Visualizer, storyGuide);
