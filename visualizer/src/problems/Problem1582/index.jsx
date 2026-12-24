import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python, pythonLineMap, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import { examples } from './learningSteps.js'

const definition = {
  number: '1582',
  phases, parse: parseInput, build: buildTrace, code, python, pythonLineMap,
  inputLabel: 'Object with mat (JSON)',
  url: 'https://leetcode.com/problems/special-positions-in-a-binary-matrix/',
  complexity: 'O(m * n) time and O(m + n) extra space for the row and column tallies.',
  question: "Count the special positions in a binary matrix: ones that are alone in their row and column.",
  intuition: 'Tally each row and column once. After that, every cell is a constant-time check against its two tallies.',
  approaches: [
    { name: "Row and column tallies", intuition: "Count the ones in each row and column, then check each one.", time: "O(m * n)", space: "O(m + n)" },
  ],
  examples,
}

const renderVisual = ({ run, step }) => {
  const { mat } = run.input
  const { rows, cols, special, i, j } = step.snapshot
  const found = new Set(special.map(([a, b]) => `${a},${b}`))
  return <>
    <table aria-label="Matrix with tallies" style={{ borderCollapse: 'collapse', fontFamily: 'monospace' }}>
      <thead><tr><th />{cols.map((c, col) => <th key={col}>col {col}<br />{c}</th>)}<th>row sum</th></tr></thead>
      <tbody>{mat.map((row, r) => <tr key={r}>
        <th>row {r}</th>
        {row.map((v, c) => {
          const key = `${r},${c}`
          const current = r === i && c === j
          return <td key={c} data-cell={key} style={{
            width: 44, height: 40, textAlign: 'center', border: current ? '2px solid var(--text)' : '1px solid var(--border)',
            background: found.has(key) ? 'color-mix(in srgb, var(--success) 35%, transparent)' : 'transparent', color: 'var(--text)',
          }}>{v}</td>
        })}
        <td>{rows[r]}</td>
      </tr>)}</tbody>
    </table>
    <p>{found.size} special cell(s) so far.</p>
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

export default function SpecialPositions() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisual} renderReasoning={() => <>
    <p><strong>Tally first:</strong> a 1 is special only when its row and its column contain no other 1.</p>
    <p><strong>Then check:</strong> precomputed tallies make each cell a constant-time test.</p>
    <p><strong>Edge notes:</strong> an all-zero matrix has no special cell, a block of ones never has one, and a lone one on a diagonal is special.</p>
  </>} />
}
