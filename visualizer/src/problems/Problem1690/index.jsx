import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: '1690',
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Stone values (JSON array)',
  url: 'https://leetcode.com/problems/stone-game-vii/',
  complexity: 'O(n^2) time and O(n^2) space for the interval table.',
  question: 'Two players alternately remove the leftmost or rightmost stone. Each removal scores the sum of the stones that remain, and the answer is the first player’s best score difference.',
  intuition: 'Each interval of stones has a best difference that depends only on the two shorter intervals it can lead to. Filling the table by growing length computes each one once.',
  approaches: [
    { name: 'Interval DP', intuition: 'Compute the best difference for every interval of the remaining stones.', time: 'O(n^2)', space: 'O(n^2)' },
  ],
  examples: [
    { label: 'Three stones', input: '[6,2,9]' },
    { label: 'Single stone', input: '[5]' },
    { label: 'Two stones', input: '[9,4]' },
    { label: 'Equal stones', input: '[6,6,6,6]' },
    { label: 'Large ends', input: '[100,2,3,100]' },
    { label: 'Long run: eight stones', input: '[8,15,3,21,9,12,4,18]' },
  ],
}

const cell = { padding: '4px 8px', border: '1px solid var(--border)', fontFamily: 'monospace', textAlign: 'center', color: 'var(--text)' }

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => {
      const { table, interval, takeLeft, takeRight, stones } = step.snapshot
      const values = stones ?? run.input
      const n = values.length
      const [l, r] = interval ?? []
      return <>
        <div role="img" aria-label="Stones with the current interval" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 8 }}>
          {values.map((v, k) => {
            const inside = l !== undefined && k >= l && k <= r
            return <div key={k} style={{ minWidth: 40, padding: '6px 6px 14px', textAlign: 'center', fontFamily: 'monospace', position: 'relative', boxSizing: 'border-box',
              border: `2px solid ${inside ? 'var(--primary)' : 'var(--border)'}`, borderRadius: 6,
              background: inside ? 'var(--surface2)' : 'var(--surface)', color: 'var(--text)' }}>
              {v}
              <small style={{ position: 'absolute', bottom: 1, left: 0, right: 0, fontSize: 10, color: 'var(--text-muted)' }}>{k}{k === l ? ' l' : ''}{k === r ? ' r' : ''}</small>
              {l === k && <span style={{ position: 'absolute', top: -16, left: 0, fontSize: 11, fontWeight: 700, color: 'var(--primary)' }}>l</span>}
              {r === k && <span style={{ position: 'absolute', top: -16, right: 0, fontSize: 11, fontWeight: 700, color: 'var(--primary)' }}>r</span>}
            </div>
          })}
        </div>
        {interval && takeLeft !== null && <p>Interval {l}..{r}: take left scores <strong>{takeLeft}</strong>, take right scores <strong>{takeRight}</strong>. The better one is kept.</p>}
        <table aria-label="Interval scores" style={{ borderCollapse: 'collapse', marginTop: 8 }}>
          <thead><tr><th style={cell}>i \ j</th>{Array.from({ length: n }, (_, j) => <th key={j} style={cell}>{j}</th>)}</tr></thead>
          <tbody>{table.map((row, i) => <tr key={i}><th style={cell}>{i}</th>{row.map((v, j) => {
            const active = i === l && j === r
            return <td key={j} style={{ ...cell, background: active ? 'var(--primary)' : j >= i ? 'var(--surface)' : 'var(--surface2)', color: active ? 'var(--on-primary, var(--primary-contrast))' : 'var(--text)' }}>{j >= i ? v : ''}</td>
          })}</tr>)}</tbody>
        </table>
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

export default function StoneGameVII() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition}
    edgeCases={edgeCases} renderVisual={renderVisual}
    renderReasoning={({ run }) => <>
      <p><strong>Key idea:</strong> whatever a player removes, the opponent then plays the remaining row. So each choice scores the remaining sum minus the opponent's best difference on that smaller row.</p>
      <p><strong>Table:</strong> the cell for the interval i..j only needs the two shorter intervals next to it, so we fill the table by growing length. {run.input.length === 1 ? 'A single stone scores 0.' : ''}</p>
    </>} />
}
