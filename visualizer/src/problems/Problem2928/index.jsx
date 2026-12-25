import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Set the total to zero.' },
    { id: 'first', label: 'First child', description: 'Fix how many candies the first child takes.' },
    { id: 'done', label: 'Complete', description: 'Report the total number of splits.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with n and limit (JSON)',
  url: 'https://leetcode.com/problems/distribute-candies-among-children-i/',
  complexity: 'O(n^2) time with two nested loops. The visualization caps n and limit at 50.',
  question: "Count the ways to split n candies among three children with a per-child limit when n and limit are small.",
  approaches: [
    { name: "Enumerate two children", intuition: "Fix the first two shares and check whether the third share is within the limit.", time: "O(min(n, limit)^2)", space: "O(1)" },
  ],
  examples: [
    { label: 'Eight items, limit four', input: '{"n":8,"limit":4}' },
    { label: 'Limit equals n', input: '{"n":7,"limit":7}' },
    { label: 'One candy, limit one', input: '{"n":1,"limit":1}' },
    { label: 'Equal n and limit', input: '{"n":4,"limit":4}' },
    { label: 'Upper limits', input: '{"n":50,"limit":50}' },
    { label: 'Too few seats for n', input: '{"n":10,"limit":2}' },
    { label: 'Long run: n = 48', input: '{"n":48,"limit":19}' },
  ],
}

// Visual for one run frame; the page and the edge-case panel draw with it.
const renderStep = ({ run, step }) => <>
    <IndexedSequence label="Splits for each count the first child takes" length={run.rows.length}
      valueAt={i => run.rows[i]} active={Math.max(0, step.a)} roleAt={i => (i <= step.a ? 'counted' : '')} />
    <output aria-label="Total">{`Total splits so far: ${step.total}`}</output>
  </>

// Only cases whose inputExample parses with this folder's parseInput become edge cases.
const usableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const edgeCases = usableCases.length ? {
  requirements: usableCases.filter(item => item.origin === 'requirements'),
  strategy: usableCases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags.filter(tag => usableCases.some(item => item.tag === tag)),
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStep({ run, step: run.frames.at(-1) }),
} : undefined

export default function DistributeCandiesI() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderStep} edgeCases={edgeCases} renderReasoning={() => <>
    <p>Fixing the first child's count a and the second child's count b fixes the third child's count, so the loops enumerate every split once.</p>
    <p>The split is valid only when the third share is at most the limit.</p>
  </>} />
}
