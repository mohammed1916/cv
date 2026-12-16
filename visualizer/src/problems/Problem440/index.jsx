import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/kth-smallest-lexicographical-order.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import PrefixRankScene from './PrefixRankScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '440',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'JSON object: {"n": upper bound, "k": rank} with 1 <= k <= n',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify({ n: example.n, k: example.k }) })),
  complexity: 'Time is O(log^2 n): at most about log10(n) descents, each with a count of O(log10 n) levels. Space is O(1).',
  question: 'Return the k-th number when the integers 1 through n are sorted as decimal strings in lexicographic order.',
  approaches: [
    { name: 'Prefix tree with subtree counts', intuition: 'Count how many numbers lie under the current prefix. If that count is at most the remaining rank, skip the subtree; otherwise descend one digit.', time: 'O(log^2 n)', space: 'O(1)' },
  ],
}

function KthLexicographicVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <PrefixRankScene run={run} step={step} />} />
}

export default withProblemStory(KthLexicographicVisualizer, storyGuide);
