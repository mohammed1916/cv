import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import BoardView from './BoardView'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Place the source at distance zero.' },
    { id: 'pop', label: 'Expand', description: 'Take the next square from the queue.' },
    { id: 'visit', label: 'Reach', description: 'Slide along a diagonal to a new square.' },
    { id: 'done', label: 'Result', description: 'Report the target distance or -1.' },
  ],
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Object with source and target as [row, column] from 1 to 8',
  url: 'https://leetcode.com/problems/minimum-bishop-moves-to-reach-target/',
  complexity: 'O(64 * 4 * 8) time and O(64) space: a fixed-size breadth-first search over the board.',
  question: "Find the fewest bishop diagonal slides from a source square to a target square.",
  approaches: [
    { name: "Breadth-first search over the board", intuition: "Spread outward one diagonal slide at a time; the first wave to reach the target gives the fewest moves.", time: "O(64 x 4 x 8)", space: "O(64)" },
  ],
  examples: [
    { label: 'Two moves', input: '{"source":[3,2],"target":[6,7]}' },
    { label: 'Different colours', input: '{"source":[1,1],"target":[2,3]}' },
    { label: "Adjacent squares", input: "{\"source\":[1,1],\"target\":[1,2]}" },
    { label: "Symmetric corners", input: "{\"source\":[1,1],\"target\":[8,8]}" },
    { label: "Opposite corners", input: "{\"source\":[1,8],\"target\":[8,1]}" },
    { label: "Long run: distant squares", input: "{\"source\":[2,7],\"target\":[7,2]}" },
  ],
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <BoardView run={run} step={step} />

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

export default function MinimumBishopMoves() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => <p>{step.message}</p>}
    />
  )
}
