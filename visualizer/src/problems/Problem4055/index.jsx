import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import ShadowCeilingView from './ShadowCeilingView'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  number: '4055',
  phases: [
    { id: 'start', label: 'Start', description: 'No pairs counted yet.' },
    { id: 'anchor', label: 'Anchor', description: 'Pick a left element and scan right.' },
    { id: 'pair', label: 'Pair', description: 'Nothing passed lies strictly between the endpoints.' },
    { id: 'blocked', label: 'Blocked', description: 'A value strictly between the endpoints was passed.' },
    { id: 'scan', label: 'Scan', description: 'This value is not above the anchor.' },
    { id: 'ceiling', label: 'Ceiling', description: 'Lower the ceiling to the newest value above the anchor.' },
    { id: 'done', label: 'Result', description: 'Report the pair count.' },
  ],
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'JSON array of integers, e.g. [1, 2, 3, 5]',
  url: 'https://leetcode.com/problems/count-shadow-pairs-ii/description/',
  complexity: 'O(n^2) time and O(1) extra space in this scan. The visualization caps the array at 16 values; the official limit is 50000.',
  question: "Count the rising index pairs with no middle value strictly between their endpoints.",
  approaches: [
    { name: "Pairwise scan", intuition: "Check each pair for middle values strictly between its endpoints.", time: "O(n^2)", space: "O(1)" },
  ],
  examples: [
    { label: 'Middle value blocks', input: '[1, 2, 3]' },
    { label: 'Endpoint values pass', input: '[2, 4, 2, 4]' },
    { label: "Equal ends", input: "[5,2,5]" },
    { label: "Equal values", input: "[3,3,3]" },
    { label: "Largest values", input: "[1000000000,1,1000000000]" },
    { label: "Long run: 16 values", input: "[91148031,806581277,484814563,483728541,60371487,192024756,226967000,924014098,84500901,942990952,116206028,381159318,941409807,792778909,230676688,994401411]" },
  ],
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <ShadowCeilingView run={run} step={step} />

// Edge cases whose example input parses with this folder's parseInput; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function CountShadowPairsIIVisualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ run, step }) => (
        <p>
          {step.message} {run ? `Final count: ${run.result}.` : ''}
        </p>
      )}
    />
  )
}
