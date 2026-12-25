import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { DPTable } from '../../components/shared/AlgorithmStatePrimitives'
import GraphTraversalView from '../../components/shared/GraphTraversalView'
import { cellName } from '../../components/shared/graphTraversalModel'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Input', description: 'Two islands are present.' },
    { id: 'flood', label: 'DFS flood', description: 'Mark every cell of the first island and seed the frontier.' },
    { id: 'expand', label: 'BFS expand', description: 'Claim adjacent water cells layer by layer.' },
    { id: 'found', label: 'Touch', description: 'The frontier reaches the second island.' },
    { id: 'done', label: 'Complete', description: 'Return the number of flips.' },
  ],
  parse: parseInput, build: buildTrace, code, python, inputLabel: 'Grid (JSON 0/1 matrix)',
  url: 'https://leetcode.com/problems/shortest-bridge/',
  complexity: 'O(n^2) time and space. The visualization caps the grid at 12x12.',
  question: "Two islands sit in a grid of water; find the fewest water cells to flip so that they connect.",
  approaches: [
    { name: "Label one island then BFS", intuition: "Label the first island with DFS, then expand outward in breadth-first layers until the second island is reached.", time: "O(n^2)", space: "O(n^2)" },
  ],
  examples: [
    { label: 'Own: two single cells', input: '[[1,0,0],[0,0,1]]' },
    { label: 'Two domino islands', input: '[[1,1,0],[0,0,0],[0,1,1]]' },
    { label: 'Own: two L shapes', input: '[[1,1,0,0],[1,0,0,1],[0,0,1,1]]' },
    { label: 'Two diagonal cells', input: '[[1,0],[0,1]]' },
    { label: 'Two equal squares', input: '[[1,1,0,0],[1,1,0,0],[0,0,1,1],[0,0,1,1]]' },
    { label: 'Two corner cells', input: '[[1,0,0],[0,0,0],[0,0,1]]' },
    { label: 'Long run: 12 by 12 grid', input: '[[1,1,1,1,1,1,0,0,0,0,0,0],[1,1,1,1,1,1,0,0,0,0,0,0],[1,1,1,1,1,0,0,0,0,0,0,0],[1,1,1,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,1]]' },
  ],
}

const show = v => v === 0 ? '.' : v === 1 ? 'B' : v === 2 ? 'A' : `~${-v}`

export default function ShortestBridge() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={({ run, step }) => {
    const rows = step.grid.length, cols = step.grid[0].length, cells = (test) => step.grid.flatMap((row, r) => row.map((v, c) => (test(v) ? [r, c] : null)).filter(Boolean))
    const layer = step.phase === 'expand' || step.phase === 'found' ? cells(v => v === -(step.flips + 1)) : step.phase === 'flood' ? cells(v => v === 2) : []
    const prev = run.frames[run.frames.indexOf(step) - 1]
    const last = step.cell
    return <>
    <GraphTraversalView title="Grid BFS: first island (A) grows one ring of water at a time" grid={{ rows, cols, blocked: () => false, text: (r, c) => show(step.grid[r][c]) }}
      current={step.phase === 'found' || step.phase === 'done' ? null : last} neighbour={step.phase === 'found' ? last : null}
      visited={cells(v => v === 2 || v < 0)} frontier={layer} showFrontier
      frontierTitle="Cells in the BFS frontier (current ring)" frontierKind="queue" notes={last && prev ? [`Looking at cell ${cellName(last)}.`] : []}
      legend={{ current: 'cell just reached', neighbour: 'second island touched', frontier: 'current ring', visited: 'island A / bridge cell' }} />
    <DPTable title="Grid (A = first island, B = second island, ~k = bridge layer k)" values={step.grid.map(r => r.map(show))}
      activeCell={step.cell ? { row: step.cell[0], column: step.cell[1] } : null} />
    <output aria-label="Flips">Layers grown: {step.flips}</output>
  </>}} renderReasoning={() => <>
    <p>DFS isolates one island so the other is unambiguous. Every cell of the first island starts in the BFS frontier at distance zero.</p>
    <p>BFS adds one ring of water per layer, so the layer at which a frontier cell first touches the second island is the minimum number of water cells to flip.</p>
  </>} />
}
