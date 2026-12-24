import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { meta } from './meta'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import { edgeExamples } from './learningSteps'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: meta.number,
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with nums and k (JSON)',
  url: `https://leetcode.com/problems/${meta.slug}/`,
  complexity: 'O(n) expected time and O(n) space: one pass with counts of numbers still waiting for a partner.',
  question: "Pair up numbers whose sum equals k, using each number at most once, to maximise the number of pairs.",
  approaches: [
    { name: "Waiting counts", intuition: "Keep a count of numbers still waiting for their partner and pair each new number when its partner is waiting.", time: "O(n)", space: "O(n)" },
  ],
  examples: edgeExamples.map(({ label, input }) => ({ label, input })),
}

const cell = (state) => ({
  minWidth: 52, padding: '6px 8px', boxSizing: 'border-box', textAlign: 'center', fontFamily: 'monospace',
  borderRadius: 8, border: `2px solid ${state === 'current' ? 'var(--primary)' : state === 'used' ? 'var(--border)' : 'transparent'}`,
  background: state === 'current' ? 'var(--primary)' : state === 'used' ? 'var(--surface2)' : 'var(--surface)',
  color: state === 'current' ? 'var(--on-primary, #fff)' : 'var(--text)',
})

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => {
    const { index, value, need, pairs, counts, outcome } = step.snapshot
    const k = run.input.k
    return <>
      <p style={{ margin: '0 0 6px' }}>Target sum <strong>{k}</strong>. Each value needs a partner equal to {k} minus itself.</p>
      <div role="img" aria-label="Numbers in order" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 12 }}>
        {run.input.nums.map((v, i) => {
          const state = i === index ? 'current' : (index !== null && i < index) || (index === null && step.phase === 'done') ? 'used' : 'ahead'
          return <div key={i} data-index={i} style={cell(state)}>
            <div>{v}</div><small>{i}</small>
            {i === index && <div style={{ fontSize: 11 }}>{outcome === 'paired' ? 'paired' : outcome === 'waiting' ? 'waits' : 'now'}</div>}
          </div>
        })}
      </div>
      <p>{need === null ? 'Scan the numbers from left to right.' : `Current value ${value} looks for a waiting ${need}.`}</p>
      <div aria-label="Waiting pool" style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
        <span>Waiting:</span>
        {counts.length === 0 && <span style={{ color: 'var(--text-muted, var(--text))' }}>nothing waiting</span>}
        {counts.map(entry => <span key={entry.value} style={{
          padding: '4px 10px', borderRadius: 999, border: '1px solid var(--border)', background: entry.value === need ? 'var(--primary)' : 'var(--surface2)',
          color: entry.value === need ? 'var(--on-primary, #fff)' : 'var(--text)', fontFamily: 'monospace',
        }}>{entry.value} × {entry.count}</span>)}
      </div>
      <output aria-label="Operations so far" style={{ display: 'block', marginTop: 12 }}>Operations: <strong>{pairs}</strong></output>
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

export default function MaxKSumPairs() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisual} renderReasoning={() => <>
    <p><strong>Pair on arrival:</strong> a value can only pair with a partner that is already waiting, so the scan decides each number once.</p>
    <p><strong>Why counts are enough:</strong> the order of pairing does not change how many pairs exist, so a map of waiting counts answers every lookup.</p>
  </>} />
}
