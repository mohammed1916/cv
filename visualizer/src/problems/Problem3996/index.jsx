import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import BoardParityView from './BoardParityView'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  number: '3996',
  phases: [
    { id: 'start', label: 'Start colour', description: 'Colour the knight square.' },
    { id: 'target', label: 'Target colour', description: 'Colour the target square.' },
    { id: 'compare', label: 'Compare', description: 'Check whether the colours agree.' },
    { id: 'done', label: 'Result', description: 'Report whether an even walk exists.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with start and target as [row, column] (e.g. {"start":[0,0],"target":[1,1]})',
  url: 'https://leetcode.com/problems/even-number-of-knight-moves/',
  complexity: 'O(1) time and O(1) space: two parity computations.',
  question: "Decide whether a knight can reach a target square in an even number of moves.",
  approaches: [
    { name: "Colour parity", intuition: "Each knight move switches square colour, so the parity of the move count is fixed by the two squares.", time: "O(1)", space: "O(1)" },
  ],
  examples: [
    { label: 'Different colours', input: '{"start":[0,0],"target":[2,1]}' },
    { label: 'Same colour', input: '{"start":[0,0],"target":[1,1]}' },
    { label: 'Zero moves', input: '{"start":[4,4],"target":[4,4]}' },
    { label: "Opposite corners share a colour", input: '{"start":[0,0],"target":[7,7]}' },
    { label: "Adjacent squares", input: '{"start":[0,0],"target":[0,1]}' },
    { label: "Corner to the other colour", input: '{"start":[0,0],"target":[7,6]}' },
    { label: "Long run: a far pair of squares", input: '{"start":[6,2],"target":[7,6]}' },
  ],
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <BoardParityView run={run} step={step} />

// Edge cases whose example input parses with this folder's parseInput; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function EvenKnightMoves() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases}
    renderVisual={renderVisual}
    renderReasoning={({ step }) => <>
      <p>{step.message}</p>
      <p>A knight always lands on the opposite colour, and the board is connected, so the colour pattern alone decides the answer.</p>
    </>} />
}
