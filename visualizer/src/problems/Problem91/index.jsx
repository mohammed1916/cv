import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import edgeCaseData from './edgeCaseData.json'
import authoredExamples from '../../config/examples/decode-ways.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import DecodeWaysScene from './DecodeWaysScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '91',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Digits (a string of 0–9, up to 100 characters)',
  examples: authoredExamples.map(example => ({ label: example.label, input: example.s })),
  complexity: 'Time is O(n) for a string of length n, because each prefix is computed from two earlier entries. Space is O(n) for the dp table (it can be reduced to O(1) with two rolling variables).',
  question: 'Given a string of digits, count the ways it can be split into codes that map 1 to A through 26 to Z.',
  intuition: 'We read one more digit and count the ways that end there, and we repeat this until the last digit is read.',
  approaches: [
    { name: 'Prefix dynamic programming', intuition: 'dp[i] counts decodings of the first i digits. The last digit can stand alone when it is not zero, and the last two digits can form a code when they are 10 to 26.', time: 'O(n)', space: 'O(n)' },
  ],
}

const renderVisual = ({ run, step }) => <DecodeWaysScene run={run} step={step} />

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

function DecodeWaysVisualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisual} />
}

export default DecodeWaysVisualizer;
