import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: '1471',
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with arr (integers) and k',
  url: 'https://leetcode.com/problems/the-k-strongest-values-in-an-array/',
  complexity: 'O(n log n) time for the sort and the ranking. O(n) extra space for the sorted copy and the ranking.',
  question: 'Pick the k entries that sit farthest from a central reference value.',
  approaches: [
    { name: 'Sort by distance from median', intuition: 'Sort by distance from the median and break ties by value, then take the strongest k.', time: 'O(n log n)', space: 'O(n)' },
  ],
  examples: [
    { label: 'Mixed signs', input: '{"arr":[9,-4,2,-8,5],"k":2}' },
    { label: 'Distance tie', input: '{"arr":[12,0,6,6,-6],"k":3}' },
    { label: 'All equal', input: '{"arr":[5,5,5],"k":2}' },
    { label: 'Single value', input: '{"arr":[-1],"k":1}' },
    { label: 'Longer run: 14 values', input: '{"arr":[31,-17,44,8,-29,50,12,-3,27,-40,19,6,-22,38],"k":5}' },
  ],
}

const chip = { minWidth: 46, padding: '4px 6px', textAlign: 'center', fontFamily: 'monospace', border: '1px solid var(--border)', borderRadius: 6, color: 'var(--text)', background: 'var(--surface2)' }

function StrongestValues({ run, step }) {
  const { k, arr } = { k: run.input.k, arr: run.input.arr }
  const { sorted = [], median, medianIndex, ranked = [], chosen = [] } = step.snapshot
  const hasSorted = sorted.length > 0
  return <>
    {hasSorted && <IndexedSequence label="Sorted values; the lower median is the middle element" length={sorted.length}
      active={medianIndex ?? -1} valueAt={i => sorted[i]}
      roleAt={i => (i === medianIndex ? 'median' : '')} />}
    {median !== null && median !== undefined && <p style={{ color: 'var(--text)' }}>
      Median = sorted[{medianIndex}] = <strong>{median}</strong>. Strength of a value = its distance from the median; ties go to the larger value.
    </p>}
    {ranked.length > 0 && <div style={{ marginBottom: 8 }}>
      <small style={{ color: 'var(--text)' }}>Ranked by strength (largest distance first)</small>
      <div role="list" aria-label="Ranked values" style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
        {ranked.map((item, i) => <span key={i} role="listitem" style={{
          ...chip, borderWidth: chosen.includes(item.value) ? 2 : 1, borderColor: chosen.includes(item.value) ? 'var(--primary)' : 'var(--border)',
          opacity: chosen.length && !chosen.includes(item.value) && i >= k ? 0.4 : 1,
        }}>{item.value}<br /><small>|{item.value}-{median}| = {item.distance}</small></span>)}
      </div>
    </div>}
    <p style={{ color: 'var(--text)' }}>Chosen so far: [{chosen.join(', ')}] · input size {arr.length}, k = {k}</p>
    <p style={{ color: 'var(--text)' }}>{step.message}</p>
  </>
}

const renderVisual = ({ run, step }) => <StrongestValues run={run} step={step} />
const renderReasoning = () => <>
      <p><strong>Median first:</strong> the strength of each value depends only on its distance from the middle of the sorted list.</p>
      <p><strong>Ties:</strong> two values at the same distance are ordered by the larger value, so the answer is unique.</p>
    </>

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

export default function StrongestValuesPage() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases} renderVisual={renderVisual} renderReasoning={renderReasoning}
    />
  );
}
