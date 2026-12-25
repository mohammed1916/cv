import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import DistanceMatrixView from '../../components/shared/DistanceMatrixView'
import MatrixGrid from '../../components/shared/MatrixGrid'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin in the top-left room at time 0.' },
    { id: 'settle', label: 'Leave room', description: 'Take the earliest known room and try its neighbours.' },
    { id: 'relax', label: 'Enter room', description: 'Wait for the room to open, then record the arrival.' },
    { id: 'done', label: 'Complete', description: 'Report the time to reach the last room.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Opening times move_time (JSON)',
  url: 'https://leetcode.com/problems/find-minimum-time-to-reach-last-room-i/',
  complexity: 'O(m n log(m n)) time. The visualization caps the grid at 5 by 5.',
  question: "Find the least time to reach the bottom-right room in a grid where each room can be entered only after its opening time.",
  approaches: [
    { name: "Dijkstra's algorithm", intuition: "Use a min-heap keyed by arrival time and expand the earliest reachable room first.", time: "O(m n log(m n))", space: "O(m n)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"move_time":[[0,4],[4,4]]}' },
    { label: 'Zeros', input: '{"move_time":[[0,0,0],[0,0,0]]}' },
    { label: 'Equal times', input: '{"move_time":[[1,1],[1,1]]}' },
    { label: 'Diagonal extremes', input: '{"move_time":[[0,9],[9,0]]}' },
    { label: 'Largest 5 by 5 grid', input: '{"move_time":[[9,9,9,9,9],[9,9,9,9,9],[9,9,9,9,9],[9,9,9,9,9],[9,9,9,9,9]]}' },
    { label: 'Long run: 5 by 5 grid', input: '{"move_time":[[1,0,8,6,5],[7,4,0,0,0],[8,9,8,1,3],[2,6,8,6,5],[5,9,4,4,0]]}' },
  ],
}

const renderVisualStep = ({ run, step }) => {
    const active = step.cell ? { row: step.cell[0], col: step.cell[1] } : null
    return <>
      <MatrixGrid matrix={run.input.move_time} label="Room opens at second" activeCell={active} cellWidth={44} cellHeight={40} />
      <DistanceMatrixView label="Earliest arrival so far" matrix={step.matrix} activeCell={active} />
      <output aria-label="Time">{step.phase === 'done' ? `Answer: ${run.result}` : `Current time: ${step.time}`}</output>
    </>
  }

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function LastRoomOne() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>Each move takes one second, but the destination room can only be entered once it opens. Arriving earlier at a room never hurts, so Dijkstra with the earliest arrival is exact.</p>
  </>} />
}
