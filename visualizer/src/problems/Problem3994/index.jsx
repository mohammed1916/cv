import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import BandView from './BandView'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  number: '3994',
  phases: [
    { id: 'start', label: 'Setup', description: 'Zero the seen counts for the three bands.' },
    { id: 'classify', label: 'Band', description: 'Find which band this value belongs to.' },
    { id: 'count', label: 'Cross', description: 'Count earlier values that must pass this one.' },
    { id: 'record', label: 'Record', description: 'Add this value to its band count.' },
    { id: 'done', label: 'Result', description: 'Report the swap total modulo 1000000007.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with nums, a and b (e.g. {"nums":[5,1,8,3,9,2],"a":3,"b":6})',
  url: 'https://leetcode.com/problems/minimum-adjacent-swaps-to-partition-array/',
  complexity: 'O(n) time and O(1) extra space, since only three band counters are kept. The visualization caps nums at 10 values of at most 20.',
  question: "Sort values into three bands using adjacent swaps, keeping the order inside each band free.",
  approaches: [
    { name: "Count band crossings", intuition: "Each value passes the earlier values that belong to a higher band; count those crossings with band counters.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Mixed bands', input: '{"nums":[5,1,8,3,9,2],"a":3,"b":6}' },
    { label: 'Two in order', input: '{"nums":[7,7,2,9],"a":5,"b":8}' },
    { label: "Single value", input: '{"nums":[5],"a":1,"b":2}' },
    { label: "Equal values", input: '{"nums":[4,4,4,4],"a":3,"b":4}' },
    { label: "Full value range", input: '{"nums":[1,20,1,20,1,20,1,20,1,20],"a":1,"b":20}' },
    { label: "Long run: 10 values", input: '{"nums":[16,11,11,11,6,20,19,16,7,1],"a":6,"b":14}' },
  ],
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <BandView run={run} step={step} />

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

export default function MinimumAdjacentSwaps() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases}
    renderVisual={renderVisual}
    renderReasoning={({ step }) => <>
      <p>{step.message}</p>
      <p>Values inside a band may end in any order, so only pairs that sit in the wrong band order cost a swap.</p>
    </>} />
}
