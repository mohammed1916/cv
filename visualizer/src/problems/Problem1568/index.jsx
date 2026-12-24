import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Grid', description: 'Read the land cells.' },
    { id: 'count', label: 'Islands', description: 'Count the islands with a flood fill.' },
    { id: 'dfs', label: 'DFS', description: 'Visit land cells and record discovery and low times.' },
    { id: 'done', label: 'Answer', description: 'Report the number of days.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON grid of 0 (water) and 1 (land) rows',
  url: 'https://leetcode.com/problems/minimum-number-of-days-to-disconnect-island/',
  complexity: 'O(R * C) time and space for the grid. The visualization caps the grid at 6 by 6.',
  question: "Find the minimum number of days needed to disconnect the land cells of a grid.",
  approaches: [
    { name: "Articulation points", intuition: "Use Tarjan's low-link search to find cut cells; a single cut or zero land is the answer.", time: "O(R * C)", space: "O(R * C)" },
  ],
  examples: [
    { label: 'Two by two', input: '[[1,1],[1,1]]' },
    { label: 'Cut cell', input: '[[1,1,0],[0,1,0],[0,1,1]]' },
    { label: 'Single water cell', input: '[[0]]' },
    { label: 'Single land cell', input: '[[1]]' },
    { label: 'All water', input: '[[0,0],[0,0]]' },
    { label: 'Largest: 6 by 6 checkerboard', input: '[[0,1,0,1,0,1],[1,0,1,0,1,0],[0,1,0,1,0,1],[1,0,1,0,1,0],[0,1,0,1,0,1],[1,0,1,0,1,0]]' },
    { label: 'Long run: 6 by 6 grid', input: '[[0,1,0,0,1,1],[1,0,0,1,0,0],[0,1,0,0,0,0],[0,1,1,0,0,1],[1,1,0,1,1,1],[0,0,1,1,0,0]]' },
  ],
}

const renderVisualStep = ({ run, step }) => {
    const cuts = new Set(step.cuts)
    const current = step.cell ? `${step.cell[0]},${step.cell[1]}` : null
    return <>
      <table className="algorithm-grid" aria-label="Grid cells">
        <tbody>{run.input.map((row, r) => <tr key={r}>{row.map((value, c) => {
          const k = `${r},${c}`
          return <td key={c} data-land={value} data-current={k === current ? 'true' : undefined} data-cut={cuts.has(k) ? 'true' : undefined}
            style={{ background: value ? 'var(--surface2)' : 'var(--surface)', color: 'var(--text)', border: '1px solid var(--border)', width: 34, height: 34, textAlign: 'center', outline: k === current ? '3px solid var(--primary)' : 'none' }}>
            {cuts.has(k) ? 'cut' : value ? 'L' : ''}
          </td>
        })}</tr>)}</tbody>
      </table>
      <output aria-label="Cut cells" style={{ display: 'block', marginTop: 12, color: 'var(--text)' }}>{`Cut cells found: ${step.cuts.length}`}</output>
    </>
  };

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function DisconnectIsland() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>A cell whose removal splits the island is a cut point. A DFS tree finds them: a child that cannot reach above its parent makes the parent a cut point.</p>
    <p>If the island has no cut point and more than one cell, two removals always work, so the answer is 2.</p>
  </>} />
}
