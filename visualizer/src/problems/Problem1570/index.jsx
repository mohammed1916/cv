import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python, phases } from './algorithm'

const definition = {
  number: '1570',
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with vectors a and b (JSON)',
  url: 'https://leetcode.com/problems/dot-product-of-two-sparse-vectors/',
  complexity: 'O(n) time and O(k) space, where k is the number of nonzero entries stored from a.',
  question: "Compute the dot product of two sparse vectors.",
  approaches: [
    { name: "Store nonzero entries", intuition: "Keep only the nonzero entries of one vector and multiply them by matching entries of the other.", time: "O(n)", space: "O(k)" },
  ],
  examples: [
    { label: 'Overlap at two indices', input: '{"a":[3,0,-2,0,4],"b":[1,5,2,0,-1]}' },
    { label: 'Disjoint support', input: '{"a":[1,0,2,0],"b":[0,3,0,4]}' },
    { label: 'Zero vector', input: '{"a":[0,0,0],"b":[4,-2,1]}' },
    { label: 'Single coordinate', input: '{"a":[-3],"b":[5]}' },
    { label: 'Negative products', input: '{"a":[-2,0,4],"b":[-1,0,-5]}' },
    { label: 'Dense match', input: '{"a":[1,2,3,4],"b":[4,3,2,1]}' },
  ],
}

const renderVisual = ({ run, step }) => {
    const { index, store, total } = step.snapshot
    const stored = new Set(store.map(entry => entry.index))
    return <>
      <IndexedSequence label="Vector a" length={run.input.a.length} active={index ?? -1} valueAt={i => run.input.a[i]}
        roleAt={i => (stored.has(i) ? 'stored' : '')} />
      <IndexedSequence label="Vector b" length={run.input.b.length} active={index ?? -1} valueAt={i => run.input.b[i]}
        roleAt={i => (stored.has(i) && run.input.b[i] !== 0 ? 'matched' : '')} />
      <p>Stored from a (index: value): <code>{store.length ? store.map(e => `${e.index}: ${e.value}`).join(', ') : 'none yet'}</code></p>
      <p>Running total: <strong>{total}</strong></p>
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

export default function SparseDotProduct() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisual} renderReasoning={() => <>
    <p><strong>Store only what matters:</strong> a zero in a never contributes, so the table keeps only the nonzero entries of a.</p>
    <p><strong>Walk b once:</strong> each nonzero b entry is looked up in the table; a hit adds one product.</p>
  </>} />
}
