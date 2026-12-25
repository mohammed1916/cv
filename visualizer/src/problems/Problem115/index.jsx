import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import edgeCaseData from './edgeCaseData.json'
import authoredExamples from '../../config/examples/distinct-subsequences.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import SubsequenceTableScene from './SubsequenceTableScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '115',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Strings as JSON {"s": "...", "t": "..."}',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify({ s: example.s, t: example.t }) })),
  complexity: 'Time is O(m × n) for source length m and target length n. Space is O(m × n) for the table; a single rolling row reduces it to O(n).',
  question: 'Count the ways to delete some characters of string s, keeping the rest in order, so that the remaining text equals string t.',
  intuition: 'We fill each cell of the table and repeat it until every prefix pair is counted, then read the bottom-right cell.',
  approaches: [
    { name: 'Two-dimensional DP over prefixes', intuition: 'dp[i][j] counts ways to build t[0..j) from s[0..i). Skipping s[i-1] keeps the row above; when the characters match, using s[i-1] adds dp[i-1][j-1] more ways.', time: 'O(m × n)', space: 'O(m × n)' },
  ],
}

const renderVisual = ({ run, step }) => <SubsequenceTableScene run={run} step={step} />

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

function DistinctSubsequencesVisualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisual} />
}

export default DistinctSubsequencesVisualizer;
