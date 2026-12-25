import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import edgeCaseData from './edgeCaseData.json'
import authoredExamples from '../../config/examples/local--96.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import UniqueBSTScene from './UniqueBSTScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap });

const definition = {
  ...algorithm,
  number: '96',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'n (keys 1 to n, from 1 to 19)',
  examples: authoredExamples.map(example => ({ label: example.label, input: String(example.n) })),
  complexity: 'Time is O(n²) for the table of counts. Space is O(n) for the table.',
  question: 'Count how many structurally different binary search trees can store the keys 1 through n.',
  intuition: 'We try every root for each size and repeat this step until dp[n] holds the count for all n keys.',
  approaches: [
    { name: 'Counting DP by root choice', intuition: 'Each root splits the remaining keys into a left and a right group; their shape counts multiply, and the products add up over all roots.', time: 'O(n²)', space: 'O(n)' },
  ],
};

const renderVisual = ({ run, step }) => <UniqueBSTScene run={run} step={step} />

// Edge cases whose example input parses with this folder's parseInput; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => definition.build(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

function UniqueBSTVisualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisual} />
}

export default UniqueBSTVisualizer;
