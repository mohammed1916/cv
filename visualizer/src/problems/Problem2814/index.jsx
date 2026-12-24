import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import FloodRouteView from './FloodRouteView'
import { buildTrace, parseInput, code, python, phases } from './algorithm'

const definition = {
  phases,
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Grid as a JSON list of row strings using S . * X D (e.g. ["S.D"])',
  url: 'https://leetcode.com/problems/minimum-time-takes-to-reach-destination-without-drowning/',
  complexity: 'O(m * n) time and space for an m x n grid: one BFS floods the grid and one BFS finds the traveler route. The visualization caps the grid at 8 x 8.',
  question: "On a flooding grid, find the least time to reach the destination without being caught by the water, with the flood spreading each step.",
  approaches: [
    { name: "Flood BFS then traveler BFS", intuition: "First compute when each cell floods; then search for the traveler's path, allowing only cells reached before the flood.", time: "O(m n)", space: "O(m n)" },
    { name: "Time-layered search", intuition: "Advance the flood and the traveler together one step at a time.", time: "O(m n)", space: "O(m n)" },
  ],
  examples: [
    { label: 'Dry detour', input: '["S...D", ".....", "*...."]' },
    { label: 'Caught by water', input: '["S..*", ".X..", "...D"]' },
    { label: 'Short hop', input: '["S.D"]' },
    { label: "Adjacent start and goal", input: "[\"SD\"]" },
    { label: "Water between start and goal", input: "[\"S*D\"]" },
    { label: "Blocked corridor", input: "[\"S*X*D\"]" },
    { label: "Long run: 8 by 8 seeded grid", input: "[\"SX*X**.X\",\".X*****X\",\"**X*.***\",\"..***.*X\",\"*X**.*.X\",\"X**XXX*.\",\"*XXX*X**\",\"X.****XD\"]" },
  ],
}

const renderVisual = ({ run, step }) => <FloodRouteView run={run} step={step} />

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

export default function Problem2814Visualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition}
    renderVisual={renderVisual}
    renderReasoning={({ run, step }) => <>
      <p>Water spreads first each minute, then the traveler steps. A cell is usable to leave at minute m only if its flood time is greater than m.</p>
      <p>{run ? `Result: ${run.result}.` : ''}</p>
    </>} />
}
