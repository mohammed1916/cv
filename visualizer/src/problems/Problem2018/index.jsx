import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual';

const definition = {
  number: '2018',
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Board rows and word (JSON)',
  url: 'https://leetcode.com/problems/check-if-word-can-be-placed-in-crossword/',
  complexity: 'O(m * n * L) time: each run is compared with the word and its reverse.',
  question: "Decide whether a word can be placed in a crossword grid, either across or down, into an empty space of its exact length.",
  approaches: [
    { name: "Check each row and column segment", intuition: "For every maximal run of empty cells in each row and column, test the word in both directions.", time: "O(m n max(m, n))", space: "O(max(m, n))" },
  ],
  examples: [
    { label: 'Vertical slot', input: '{"board":[" # ","   ","# #"],"word":"ab"}' },
    { label: 'Reversed across', input: '{"board":["ab#"],"word":"ba"}' },
    { label: 'Blocked slot', input: '{"board":["a#b"],"word":"ab"}' },
  ],
}

// Edge cases whose example input parses with this folder's parseInput; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const renderVisual = ({ step }) => {
    const { board, run, ok } = step.snapshot
    const inRun = (r, c) => run !== null && run.some(([y, x]) => y === r && x === c)
    return <>
      <table aria-label="Crossword board" style={{ borderCollapse: 'collapse' }}>
        <tbody>{board.map((row, r) => <tr key={r}>{[...row].map((ch, c) => <td key={c} style={{
          width: 30, height: 30, textAlign: 'center', fontFamily: 'monospace', color: 'var(--text)',
          border: '1px solid var(--border)',
          background: inRun(r, c) ? (ok ? 'var(--primary-glow)' : 'var(--surface2)') : 'transparent',
        }}>{ch === '#' ? '■' : ch === ' ' ? '' : ch}</td>)}</tr>)}</tbody>
      </table>
      <p>{run ? `Testing a run of ${run.length} open cells: ${ok ? 'it matches.' : 'it does not match.'}` : 'Open runs are the stretches between # cells.'}</p>
    </>
  }
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ step: run.frames.at(-1) }),
}

export default function CheckWordInCrossword() {
  return (
    <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />}
      definition={definition}
      edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={() => <p>A word fits only in a complete open run of its exact length, because the # cells and the board edges fix both ends. The word may be read forwards or backwards.</p>}
    />
  )
}
