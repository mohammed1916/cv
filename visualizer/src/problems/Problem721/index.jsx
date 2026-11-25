import withProblemStory from '../../components/shared/withProblemStory';
import AlgorithmWorkspace from '../../components/shared/AlgorithmWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/local--721.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import AccountsMergeScene from './AccountsMergeScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '721',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Accounts (JSON array of [name, email, ...])',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.accounts) })),
  complexity: 'Time is O(E α(E)) for E emails across all accounts, plus sorting each group. Space is O(E).',
  question: 'Each account is a name followed by emails. Accounts that share an email belong to one person, even across chains of shared emails. Merge them and return each person as name followed by sorted emails.',
  approaches: [
    { name: 'Union-Find over emails', intuition: 'Join the emails inside each account, then group all emails by their root and attach the owner name.', time: 'O(E α(E) + E log E)', space: 'O(E)' },
    { name: 'Graph connected components', intuition: 'Connect emails that share an account and collect each connected component with a search.', time: 'O(E + E log E)', space: 'O(E)' },
  ],
}

function AccountsMergeVisualizer() {
  return <AlgorithmWorkspace definition={definition} renderVisual={({ run, step }) => <AccountsMergeScene run={run} step={step} />} />
}

export default withProblemStory(AccountsMergeVisualizer, storyGuide);
