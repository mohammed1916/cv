import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import PathGridView from './PathGridView'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  number: 3963,
  phases: [
    { id: 'start', label: 'Start', description: 'Fill the grid with obstacles.' },
    { id: 'top', label: 'Top row', description: 'Open the top row.' },
    { id: 'right', label: 'Right column', description: 'Open the right column.' },
    { id: 'count', label: 'Count', description: 'Count the paths into each free cell.' },
    { id: 'done', label: 'Result', description: 'Check the bottom-right count.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with rows and cols (e.g. {"rows":3,"cols":4})',
  url: 'https://leetcode.com/problems/create-grid-with-exactly-one-path/',
  complexity: 'O(m * n) time and space for the grid and the path counts.',
  question: "Build a grid whose only right-and-down route from top-left to bottom-right is a single corridor.",
  approaches: [
    { name: "Corridor construction and route counting", intuition: "Open the top row and right column, wall off the other cells, and count routes to confirm exactly one.", time: "O(m x n)", space: "O(m x n)" },
  ],
  examples: [
    { label: 'Three by four', input: '{"rows":3,"cols":4}' },
    { label: 'Single row', input: '{"rows":1,"cols":5}' },
    { label: "Single cell", input: '{"rows":1,"cols":1}' },
    { label: "Square grid ties rows and columns", input: '{"rows":6,"cols":6}' },
    { label: "Tallest allowed grid", input: '{"rows":25,"cols":1}' },
    { label: "Long run: 24 by 23 grid", input: '{"rows":24,"cols":23}' },
  ],
}

const renderTrace = ({ run, step }) => <PathGridView run={run} step={step} />

// Edge cases: only cases whose inputExample parses with this folder's parseInput are shown.
const parses = item => {
  try { parseInput(item.inputExample); return true } catch { return false }
}
const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements' && parses(item)),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy' && parses(item)),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (_item, run) => renderTrace({ run, step: run.frames.at(-1) }),
}

export default function CreateGridWithExactlyOnePath() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderTrace} renderReasoning={({ step }) => (
    <p>An L-shaped corridor along the top row and right column is the only open route, so every other cell stays an obstacle. {step.message}</p>
  )} />
}
