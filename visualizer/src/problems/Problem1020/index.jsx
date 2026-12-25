import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import Problem1020Scene from './Problem1020Scene'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Grid', description: 'Read the sea and land layout.' },
    { id: 'seed', label: 'Edge land', description: 'Land on the edge can step off, so it starts the spread.' },
    { id: 'visit', label: 'Visit', description: 'Take a reached cell and look at what is beside it.' },
    { id: 'compare', label: 'Neighbour', description: 'Check a neighbour: sea, new land, or land already reached.' },
    { id: 'mark', label: 'Mark', description: 'New land joins the spread and is queued.' },
    { id: 'done', label: 'Result', description: 'Count the land the spread never reached.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with grid (rows of 0 for sea and 1 for land, up to 8 by 8)',
  url: 'https://leetcode.com/problems/number-of-enclaves/',
  complexity: 'O(m x n) time and space: each cell is reached and queued at most once. The visualization caps the grid at 8 by 8.',
  question: 'Count the land cells from which no walk along land can leave the grid.',
  approaches: [
    { name: 'Spread from the edge', intuition: 'Start from every land cell on the border and spread through land. Whatever is never reached is enclosed.', time: 'O(m x n)', space: 'O(m x n)' },
    { name: 'Try each land cell', intuition: 'Search from each land cell separately. Simpler to state, but it repeats work on large grids.', time: 'O((m x n)^2)', space: 'O(m x n)' },
  ],
  examples: [
    { label: 'Small island in a ring', input: '{"grid":[[0,0,0],[0,1,0],[0,0,0]]}' },
    { label: 'Land touching the edge', input: '{"grid":[[1,0,1],[0,1,0],[1,0,1]]}' },
    { label: 'Land strip with a pocket', input: '{"grid":[[0,0,0,0,0],[0,1,1,1,0],[0,1,0,1,0],[0,1,1,1,0],[0,0,0,0,0]]}' },
    { label: 'All sea', input: '{"grid":[[0,0],[0,0]]}' },
    { label: 'Long run: 6 by 6', input: '{"grid":[[0,0,0,0,0,0],[0,1,1,0,1,0],[0,1,0,0,1,0],[0,0,1,1,1,0],[0,1,0,0,0,0],[0,0,0,0,0,0]]}' },
  ],
}

export default function Problem1020Visualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={({ run, step }) => <Problem1020Scene run={run} step={step} />} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>Land that can reach the edge is found by spreading from the edge. Any land left unvisited has no way out.</p>
  </>} />
}
