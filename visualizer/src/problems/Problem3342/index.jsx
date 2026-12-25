import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import DistanceMatrixView from '../../components/shared/DistanceMatrixView'
import MatrixGrid from '../../components/shared/MatrixGrid'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin in the top-left room at time 0 with a 1-second move next.' },
    { id: 'settle', label: 'Leave room', description: 'Take the earliest state and move with its alternating cost.' },
    { id: 'relax', label: 'Enter room', description: 'Wait for the room to open, then record the arrival for the next cost.' },
    { id: 'done', label: 'Complete', description: 'Report the time to reach the last room.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Opening times move_time (JSON)',
  url: 'https://leetcode.com/problems/find-minimum-time-to-reach-last-room-ii/',
  complexity: 'O(m n log(m n)) time with two states per room. The visualization caps the grid at 5 by 5.',
  question: "Find the least time to reach the bottom-right room in a grid where rooms have opening times and moves alternate in cost.",
  approaches: [
    { name: "Dijkstra with two move states", intuition: "Track each room with both move parities in a min-heap keyed by time.", time: "O(m n log(m n))", space: "O(m n)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"move_time":[[0,4],[4,4]]}' },
    { label: 'Zeros', input: '{"move_time":[[0,0,0],[0,0,0]]}' },
    { label: 'Equal times', input: '{"move_time":[[1,1],[1,1]]}' },
    { label: 'Diagonal extremes', input: '{"move_time":[[0,2],[2,0]]}' },
    { label: 'Largest 5 by 5 grid', input: '{"move_time":[[9,9,9,9,9],[9,9,9,9,9],[9,9,9,9,9],[9,9,9,9,9],[9,9,9,9,9]]}' },
    { label: 'Long run: 5 by 5 grid', input: '{"move_time":[[1,9,8,0,6],[2,2,3,3,7],[4,9,9,5,4],[5,6,3,7,8],[1,7,3,4,3]]}' },
  ],
}

const renderVisualStep = ({ run, step }) => {
    const active = step.cell ? { row: step.cell[0], col: step.cell[1] } : null
    return <>
      <MatrixGrid matrix={run.input.move_time} label="Room opens at second" activeCell={active} cellWidth={44} cellHeight={40} />
      <DistanceMatrixView label="Earliest arrival so far (either parity)" matrix={step.matrix} activeCell={active} />
      <output aria-label="Time">{step.phase === 'done' ? `Answer: ${run.result}` : `Current time: ${step.time}, next move takes ${step.next}s`}</output>
    </>
  }

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function LastRoomTwo() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>The move cost depends on how many moves came before, so a room is reached in two states: one where the next move takes one second and one where it takes two. Each state is settled separately.</p>
  </>} />
}
