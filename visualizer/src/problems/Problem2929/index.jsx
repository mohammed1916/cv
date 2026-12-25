import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Set the total to zero.' },
    { id: 'term', label: 'Terms', description: 'Add the inclusion-exclusion term for each number of overfull children.' },
    { id: 'done', label: 'Complete', description: 'Report the total number of splits.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with n and limit (JSON)',
  url: 'https://leetcode.com/problems/distribute-candies-among-children-ii/',
  complexity: 'O(1) time with the closed form. The visualization caps n and limit at 300.',
  question: "Count the ways to split n candies among three children with a per-child limit, for large n.",
  approaches: [
    { name: "Inclusion-exclusion with combinations", intuition: "Subtract the splits where one, two or three children exceed the limit using binomial coefficients.", time: "O(1)", space: "O(1)" },
    { name: "Enumerate first child", intuition: "Loop over the first child's share and count the remaining splits in closed form.", time: "O(min(n, limit))", space: "O(1)" },
  ],
  examples: [
    { label: 'Eight items, limit three', input: '{"n":8,"limit":3}' },
    { label: 'Twelve items, limit ten', input: '{"n":12,"limit":10}' },
    { label: 'One candy', input: '{"n":1,"limit":1}' },
    { label: 'Equal n and limit', input: '{"n":6,"limit":6}' },
    { label: 'Upper limits', input: '{"n":300,"limit":300}' },
    { label: 'Too few seats for n', input: '{"n":10,"limit":1}' },
    { label: 'Long run: n = 287', input: '{"n":287,"limit":150}' },
  ],
}

// Visual for one run frame; the page and the edge-case panel draw with it.
const renderStep = ({ run, step }) => <>
    <IndexedSequence label="Inclusion-exclusion terms" length={run.terms.length}
      valueAt={i => run.terms[i].term} active={Math.max(0, step.i)}
      roleAt={i => (i <= step.i ? 'added' : '')} />
    <output aria-label="Running total">{`Running total: ${step.total}`}</output>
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

export default function DistributeCandiesII() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderStep} edgeCases={edgeCases} renderReasoning={() => <>
    <p>All nonnegative triples summing to n number C(n + 2, 2). Subtract those where one child takes more than the limit, then add back the pairs that overflow together.</p>
    <p>Each overfull child is counted by shifting n down by limit + 1, which keeps the count free of large loops.</p>
  </>} />
}
