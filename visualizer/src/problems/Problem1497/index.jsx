import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: '1497',
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with arr (even length) and k (JSON)',
  url: 'https://leetcode.com/problems/check-if-array-pairs-are-divisible-by-k/',
  complexity: 'O(n + k) time and O(k) space: one pass counts remainder classes, then one pass checks the classes.',
  question: 'Decide whether the array can be split into pairs whose sums are divisible by k.',
  intuition: 'Only the remainder of each value matters. Remainders r and k - r sum to a multiple of k, so counting how many values share each remainder is enough to decide the pairing.',
  approaches: [
    { name: 'Remainder counting', intuition: 'Count how many values fall in each remainder class and match classes r and k minus r.', time: 'O(n + k)', space: 'O(k)' },
  ],
  examples: [
    { label: 'Mixed signs', input: '{"arr":[-20,13,4,-1,9,-5],"k":4}' },
    { label: 'Lone zero remainder', input: '{"arr":[3,8,5,-2,7,4],"k":5}' },
    { label: 'All multiples of k', input: '{"arr":[15,-15,25,-5,35,5],"k":10}' },
    { label: 'Odd values, k = 4', input: '{"arr":[1,3,5,7,9,11],"k":4}' },
    { label: 'Twelve values, unequal classes', input: '{"arr":[1,4,2,3,6,9,7,8,-11,-6,12,-3],"k":5}' },
    { label: 'Counts differ', input: '{"arr":[100,-44,23,-17,41,8,-12,60],"k":5}' },
  ],
}

const renderVisual = ({ run, step }) => {
      const { counts, index, remainder, partner, ok } = step.snapshot
      const k = run.input.k
      const mod = v => ((v % k) + k) % k
      const cellStyle = { padding: '4px 8px', textAlign: 'center', border: '1px solid var(--border)', color: 'var(--text)' }
      return <>
        <section aria-label="Values with their remainders">
          <h3>Each value joins the class of its remainder</h3>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {run.input.arr.map((value, i) => <div key={i} data-index={i} style={{
              minWidth: 56, padding: '6px 8px', boxSizing: 'border-box', textAlign: 'center', fontFamily: 'monospace', color: 'var(--text)',
              border: `${i === index ? 2 : 1}px solid ${i === index ? 'var(--text)' : 'var(--border)'}`,
              background: i === index ? 'var(--surface2)' : 'transparent',
            }}><div>{value}</div><small>mod {k} = {mod(value)}</small></div>)}
          </div>
        </section>
        <section aria-label="Remainder classes">
          <h3>Remainder classes and their partner classes</h3>
          <table style={{ fontFamily: 'monospace', borderCollapse: 'collapse', marginTop: 8 }}>
            <thead><tr><th style={cellStyle}>class</th>{counts.map((_, r) => <th key={r} style={cellStyle}>{r}</th>)}</tr></thead>
            <tbody>
              <tr><th style={cellStyle}>count</th>{counts.map((c, r) => <td key={r} style={{
                ...cellStyle,
                background: r === remainder || r === partner ? 'var(--surface2)' : 'transparent',
                border: `${r === remainder || r === partner ? 2 : 1}px solid ${r === remainder || r === partner ? (ok === false ? 'var(--error)' : 'var(--success)') : 'var(--border)'}`,
              }}>{c}</td>)}</tr>
              <tr><th style={cellStyle}>partner</th>{counts.map((_, r) => <td key={r} style={cellStyle}>{(k - r) % k}</td>)}</tr>
            </tbody>
          </table>
          <p>Class {remainder ?? '-'} is checked against partner class {partner ?? '-'}. A class that partners with itself needs an even count.</p>
        </section>
      </>
    }
const renderReasoning = () => <>
      <p><strong>Pairs by remainder:</strong> two values pair up when their remainders add to k, or when both remainders are 0 (or both are k / 2).</p>
      <p><strong>Why counts are enough:</strong> only how many values share each remainder matters, so each partner pair of classes is compared once.</p>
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

export default function PairsDivisibleByK() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases} renderVisual={renderVisual} renderReasoning={renderReasoning}
    />
  );
}
