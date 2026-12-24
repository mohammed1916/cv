import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import DistanceMatrixView from '../../components/shared/DistanceMatrixView'
import MatrixGrid from '../../components/shared/MatrixGrid'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'bfs', label: 'Distance to thieves', description: 'Spread outward from every thief to measure each cell.' },
    { id: 'search', label: 'Safest search', description: 'Expand the path with the highest safeness first.' },
    { id: 'done', label: 'Complete', description: 'Report the largest safeness reaching the far corner.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Square grid of 0 (empty) and 1 (thief) (JSON)',
  url: 'https://leetcode.com/problems/find-the-safest-path-in-a-grid/',
  complexity: 'O(n^2 log n^2) time for a square grid of side n. The visualization caps the side at 6.',
  question: "On a grid with thieves, find the path from the top-left to the bottom-right that keeps the largest minimum distance from any thief.",
  approaches: [
    { name: "Multi-source BFS plus max-heap search", intuition: "Compute each cell's distance to the nearest thief, then search outward preferring larger safety, similar to a widest-path search.", time: "O(n^2 log n)", space: "O(n^2)" },
    { name: "Binary search on safety with BFS", intuition: "Check whether a path exists where every cell is at least a given distance from thieves.", time: "O(n^2 log n)", space: "O(n^2)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"grid":[[1,0,0],[0,0,0],[0,0,1]]}' },
    { label: 'Example 2', input: '{"grid":[[0,0,1],[0,0,0],[0,0,0]]}' },
    { label: "Smallest grid, all land", input: "{\"grid\":[[1,1],[1,1]]}" },
    { label: "Opposite corners", input: "{\"grid\":[[1,0,0,0,0,0],[0,0,0,0,0,0],[0,0,0,0,0,0],[0,0,0,0,0,0],[0,0,0,0,0,0],[0,0,0,0,0,1]]}" },
    { label: "Single land cell in 6 by 6", input: "{\"grid\":[[0,0,0,0,0,0],[0,0,0,0,0,0],[0,0,0,0,0,0],[0,0,0,0,0,0],[0,0,0,0,0,0],[0,0,0,0,1,0]]}" },
    { label: "Long run: seeded 6 by 6 grid", input: "{\"grid\":[[0,0,0,0,0,1],[1,0,0,0,0,1],[0,0,0,1,0,1],[1,0,1,0,1,1],[0,1,1,0,0,1],[0,0,1,0,0,0]]}" },
  ],
}

const renderVisual = ({ run, step }) => {
    const thieves = []
    run.input.grid.forEach((row, r) => row.forEach((v, c) => { if (v === 1) thieves.push({ row: r, col: c }) }))
    const active = step.cell ? { row: step.cell[0], col: step.cell[1] } : null
    return <>
      <MatrixGrid matrix={run.input.grid} label="Thieves (1)" highlightedCells={thieves} activeCell={active} cellWidth={44} cellHeight={40} />
      <DistanceMatrixView label={step.best ? 'Best safeness reaching each cell' : 'Distance to the nearest thief'} matrix={step.best ?? step.dist} activeCell={active} />
      <output aria-label="Safeness">{step.phase === 'done' ? `Maximum safeness: ${run.result}` : 'Searching...'}</output>
    </>
  }

// Edge cases: only the cases whose input parses with this problem's parser are shown.
const parsesInput = text => { try { definition.parse(text); return true } catch { return false } }
const edgeCaseList = edgeCaseData.cases.filter(item => parsesInput(item.inputExample))
const edgeCases = {
  requirements: edgeCaseList.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseList.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => definition.build(definition.parse(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function SafestPath() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisual} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>A path is only as safe as its closest cell to a thief, so each step keeps the smaller of the current safeness and the next cell’s distance. Expanding the largest value first finds the best achievable bottleneck.</p>
  </>} />
}
