import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import { buildTrace, parseInput, code, python } from './algorithm'
import RouteGridView from './RouteGridView'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'start', label: 'Starts', description: 'Each available bottom cell begins one route.' },
    { id: 'row', label: 'Row', description: 'Begin a row; its sideways counts start from the routes that arrived here.' },
    { id: 'side', label: 'Sideways', description: 'Routes move within the row, never twice in a row.' },
    { id: 'down', label: 'Step up', description: 'Routes step to the row above within the reach.' },
    { id: 'done', label: 'Result', description: 'Sum the routes that end on the top row.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with grid (rows of "." and "#") and d',
  url: 'https://leetcode.com/problems/count-routes-to-climb-a-rectangular-grid/',
  complexity: 'O(rows * cols) time per run with prefix sums, and O(cols) extra space per row. The official limit is 750 by 750 with d up to 750; the visualization caps the grid at 8 by 8 and keeps d up to 750.',
  question: "Count the routes that climb a grid of dot cells, moving to nearby cells and never making two sideways moves in a row.",
  approaches: [
    { name: "Row-by-row dynamic programme with prefix sums", intuition: "Count routes row by row, using prefix sums to add reachable columns in range.", time: "O(rows * cols)", space: "O(cols)" },
    { name: "Cell-by-cell dynamic programme", intuition: "Add the counts from each reachable cell directly.", time: "O(rows * cols * d)", space: "O(rows * cols)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"grid":["..."],"d":2}' },
    { label: 'Example 2', input: '{"grid":["..","..","#."],"d":1}' },
    { label: 'Single row', input: '{"grid":["#..",".#."],"d":2}' },
    { label: 'One cell', input: '{"grid":["."],"d":1}' },
    { label: 'Equal rows', input: '{"grid":["..",".."],"d":1}' },
    { label: 'Full wall with wide distance', input: '{"grid":["#.#",".#.","#.#"],"d":750}' },
    { label: 'Long run: 8 by 8 grid', input: '{"grid":[".#..#.##","......#.",".##.#...","#.......","....#.##","#......#","...#....","...#...."],"d":5}' },
  ],
}

const renderVisualStep = ({ run, step }) => <RouteGridView run={run} step={step} />

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function CountRoutesToClimbGrid() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>Every route ends on the top row. Arrivals are routes that reached a cell by a start or a step up. Sideways counts add the arrivals within distance d in the same row, excluding the cell itself.</p>
    <p>A sideways count is never summed again, so a sideways move cannot follow another sideways move. Only arrivals and sideways counts together can step up.</p>
    <p>Prefix sums over each row give every window in constant time.</p>
  </>} />
}
