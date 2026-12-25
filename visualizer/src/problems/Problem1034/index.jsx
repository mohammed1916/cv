import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Read the value of the starting cell.' },
    { id: 'flood', label: 'Flood', description: 'Visit every cell connected to the start with the same value.' },
    { id: 'border', label: 'Recolor', description: 'A component cell on the edge or next to another value is a border cell.' },
    { id: 'done', label: 'Complete', description: 'Return the recolored grid.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with grid, row, col and color (JSON)',
  url: 'https://leetcode.com/problems/coloring-a-border/',
  complexity: 'O(R * C) time and space for a grid of R rows and C columns.',
  question: "Recolour the border cells of the connected component containing a given cell.",
  approaches: [
    { name: "DFS for component and border", intuition: "Explore the same-colour region; a cell is border when it touches the grid edge or a different colour.", time: "O(R * C)", space: "O(R * C)" },
  ],
  examples: [
    { label: 'Corner cell recolored', input: '{"grid":[[1,1,3],[2,1,1],[1,3,2]],"row":0,"col":2,"color":5}' },
    { label: 'Recolor to zero', input: '{"grid":[[0,1,1,2],[1,1,2,2],[2,0,1,1]],"row":1,"col":3,"color":0}' },
    { label: 'Single cell', input: '{"grid":[[2]],"row":0,"col":0,"color":1}' },
    { label: 'Whole grid is one region', input: '{"grid":[[1,1],[1,1]],"row":0,"col":0,"color":2}' },
    { label: 'Largest grid, one region', input: '{"grid":[[3,3,3,3,3,3],[3,3,3,3,3,3],[3,3,3,3,3,3],[3,3,3,3,3,3],[3,3,3,3,3,3],[3,3,3,3,3,3]],"row":2,"col":3,"color":5}' },
    { label: 'Long run: 6 by 6 mixed regions', input: '{"grid":[[0,3,0,2,0,2],[3,2,2,0,1,2],[1,0,3,3,2,3],[3,3,1,1,0,3],[2,2,3,0,1,3],[0,0,1,2,2,0]],"row":3,"col":2,"color":4}' },
  ],
}

export default function ColoringBorder() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={({ run, step }) => {
    const inComp = new Set(step.members.map(([r, c]) => `${r},${c}`))
    const border = new Set(step.borders.map(([r, c]) => `${r},${c}`))
    const cur = step.cell ? `${step.cell[0]},${step.cell[1]}` : null
    const roleStyle = {
      current: { background: 'var(--primary)', color: 'var(--text)', fontWeight: 700 },
      border: { background: 'var(--surface2)', color: 'var(--text)', borderStyle: 'double' },
      member: { background: 'transparent', color: 'var(--text)', outline: '1px dashed var(--text)', outlineOffset: -4 },
      none: { background: 'transparent', color: 'var(--text)' },
    }
    return <>
      <table aria-label="Grid state" style={{ borderCollapse: 'collapse', fontFamily: 'monospace' }}>
        <tbody>
          {run.input.grid.map((line, r) => <tr key={r}>
            {line.map((value, c) => {
              const key = `${r},${c}`
              const role = key === cur ? 'current' : border.has(key) ? 'border' : inComp.has(key) ? 'member' : 'none'
              return <td key={c} data-role={role === 'none' ? undefined : role} style={{ width: 40, height: 40, textAlign: 'center', border: '2px solid var(--border)', ...roleStyle[role] }}>
                {value}{role !== 'none' && <small style={{ display: 'block', fontSize: 10 }}>{role === 'current' ? 'current' : role === 'border' ? 'border' : 'member'}</small>}
              </td>
            })}
          </tr>)}
        </tbody>
      </table>
      <p style={{ color: 'var(--text)' }}>Member cells belong to the component of the start cell; border cells are recolored.</p>
    </>
  }} renderReasoning={() => <>
    <p>The component is found by flood fill from the starting cell, following equal neighbours only.</p>
    <p>A cell is on the border when one of its four neighbours lies outside the grid or outside the component.</p>
  </>} />
}
