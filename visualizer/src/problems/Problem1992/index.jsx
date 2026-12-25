import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual';

const definition = {
  number: '1992',
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Grid of 0 (forest) and 1 (farmland) as JSON rows',
  url: 'https://leetcode.com/problems/find-all-groups-of-farmland/',
  complexity: 'O(m * n) time for the scan; each group is walked once along its top row and left column.',
  question: "Find the rectangular groups of farmland in a grid, each given by its top-left and bottom-right corners.",
  approaches: [
    { name: "Corner scan and extend", intuition: "Scan for top-left corners and extend each group down and right to its bottom-right corner.", time: "O(m n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Two diagonal groups', input: '[[1,0],[0,1]]' },
    { label: 'Separated groups', input: '[[1,0,1],[0,0,0],[1,1,0]]' },
    { label: 'Strips', input: '[[1,0,1,1,1],[1,0,0,0,0],[1,0,0,0,0]]' },
    { label: 'Only forest', input: '[[0,0,0],[0,0,0]]' },
  ],
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ step }) => {
    const { land, cell, groups, group } = step.snapshot
    const inGroup = (r, c) => groups.some(([t, l, b, rr]) => r >= t && r <= b && c >= l && c <= rr)
    return <>
      <table aria-label="Land grid" style={{ borderCollapse: 'collapse', color: 'var(--text)' }}>
        <tbody>{land.map((row, r) => <tr key={r}>{row.map((v, c) => {
          const isCell = cell && cell[0] === r && cell[1] === c
          const done = inGroup(r, c)
          return <td key={c} style={{
            width: 28, height: 28, textAlign: 'center', fontFamily: 'monospace',
            border: `${isCell ? 2 : 1}px solid ${isCell ? 'var(--primary)' : 'var(--border)'}`,
            background: v === 1 ? (done ? 'var(--primary-glow)' : 'var(--surface2)') : 'transparent',
          }}>{v}</td>
        })}</tr>)}</tbody>
      </table>
      <p>Groups found: <strong>{groups.length}</strong>{group ? `; latest group [top ${group[0]}, left ${group[1]}, bottom ${group[2]}, right ${group[3]}]` : ''}.</p>
      <p>Each group is reported by its top-left and bottom-right corners, since groups are rectangles that do not touch.</p>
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

export default function FindAllGroupsOfFarmland() {
  return <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases}
    renderVisual={renderVisual} renderReasoning={() => <p>Because groups are rectangles and never touch, the first farmland cell met in row-major order is always a top-left corner. The bottom-right corner is found by walking the top row and left column.</p>} />
}
