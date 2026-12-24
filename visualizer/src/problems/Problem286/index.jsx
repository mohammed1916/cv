import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import authoredExamples from '../../config/examples/286.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import edgeCaseData from './edgeCaseData.json';
import WallsAndGatesScene from './WallsAndGatesScene';
import OverviewVisual from './OverviewVisual';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '286',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'JSON grid: rows of -1 (wall), 0 (gate), 2147483647 (empty room)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.input) })),
  complexity: 'Time is O(m × n) because each cell enters the queue at most once and checks four neighbours. Space is O(m × n) for the distance grid and the queue.',
  question: 'Given a grid of walls, gates and empty rooms, fill each empty room with the distance to its nearest gate. Rooms that no gate can reach keep their placeholder value.',
  approaches: [
    { name: 'Multi-source BFS from all gates', intuition: 'Start one breadth-first search from every gate at once. The first time a room is reached is the shortest distance, because the search expands in rings of equal distance.', time: 'O(m × n)', space: 'O(m × n)' },
  ],
}

const renderVisual = ({ run, step }) => <WallsAndGatesScene run={run} step={step} />

// Edge cases whose example input parses with this folder's parser; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => definition.build(definition.parse(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function WallsAndGates() {
  return <GuidedProblemWorkspace definition={definition} renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} renderVisual={renderVisual}
    renderReasoning={({ step }) => <><p>{step.message}</p><p>{"A multi-source BFS starts from every gate at once, so each empty room receives the distance of its nearest gate."}</p></>} />
}
