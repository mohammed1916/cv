import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import RecordStateTable from '../../components/shared/RecordStateTable'
import { code, python, pythonLineMap, parseInput, buildTrace, phases, examples } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  question: "Remove the shortest subarray so that the total sum is divisible by p.",
  intuition: "Track prefix remainders. A removed run fixes the total exactly when its remainder equals the total remainder, and the latest earlier prefix with that remainder gives the shortest run.",
  approaches: [
    { name: "Prefix remainders in a map", intuition: "Find the latest earlier prefix with the required remainder, so the gap between them is the removed subarray.", time: "O(n)", space: "O(min(n, p))" },
  ],
  number: '1590', phases, parse: parseInput, build: buildTrace, code, python, pythonLineMap, examples,
  inputLabel: 'Object with nums and p (JSON)',
  url: 'https://leetcode.com/problems/make-sum-divisible-by-p/',
  complexity: 'O(n) time with a map of prefix remainders, and O(min(n, p)) extra space.',
}

const renderVisual = ({ run, step }) => {
  const s = step.snapshot
  const rows = run.input.nums.slice(0, (s.r ?? -1) + 1).map((v, i) => ({ position: i, value: v }))
  return <>
    <IndexedSequence label={`Array (sum mod ${s.p} must become ${0})`} length={run.input.nums.length} valueAt={i => run.input.nums[i]} active={s.r ?? -1}
      roleAt={i => (s.l !== undefined && i === s.l ? 'l' : s.r !== undefined && i === s.r ? 'r' : (s.l !== undefined && i > s.l && i < s.r ? 'removed' : ''))} />
    <RecordStateTable label="Positions scanned" columns={['position', 'value']} rows={rows} activeRow={s.r ?? -1} />
    <p>Total remainder to remove: <strong>{s.total}</strong>. Shortest removal so far: <strong>{s.best === run.input.nums.length ? 'none yet' : s.best}</strong>.</p>
  </>
}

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

export default function SumDivisibleVisualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisual} renderReasoning={({ step }) => <>
    <p><strong>Prefix remainders:</strong> a subarray removal fixes the total when its remainder equals the total remainder, so a map from earlier prefix remainders finds the shortest one.</p>
    <p>{step.message}</p>
    <p><strong>Edge notes:</strong> when the total is already divisible nothing is removed, and a removal that would have to empty the whole array does not count as a proper subarray.</p>
  </>} />
}
