import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import MatrixGrid from '../../components/shared/MatrixGrid'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'The snake is in cell 0.' },
    { id: 'move', label: 'Move', description: 'Apply one command to the row and column.' },
    { id: 'done', label: 'Complete', description: 'Encode the final cell as row times n plus column.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with n and commands (UP, DOWN, LEFT, RIGHT)',
  url: 'https://leetcode.com/problems/snake-in-matrix/',
  complexity: 'O(commands) time. The visualization caps n at 8 and the commands at 40.',
  question: "Follow a snake that starts in cell 0 of an n by n grid through a list of UP, DOWN, LEFT and RIGHT moves, then report its final cell index.",
  approaches: [
    { name: "Simulate the row and column", intuition: "Apply each move to a row and column pair, then encode the final pair as row times n plus column.", time: "O(commands)", space: "O(1)" },
  ],
  examples: [
    { label: 'Three by three, right then left', input: '{"n":3,"commands":["RIGHT","RIGHT","DOWN","LEFT","LEFT"]}' },
    { label: 'Own: zigzag on 4 by 4', input: '{"n":4,"commands":["RIGHT","RIGHT","DOWN","LEFT","DOWN"]}' },
    { label: 'Smallest grid, one move', input: '{"n":2,"commands":["RIGHT"]}' },
    { label: 'Return to the start', input: '{"n":2,"commands":["RIGHT","DOWN","LEFT","UP"]}' },
    { label: 'Largest grid, full sweep', input: '{"n":8,"commands":["RIGHT","RIGHT","RIGHT","RIGHT","RIGHT","RIGHT","RIGHT","DOWN","LEFT","LEFT","LEFT","LEFT","LEFT","LEFT","LEFT"]}' },
    { label: 'Long run: 40 generated moves', input: '{"n":8,"commands":["RIGHT","RIGHT","DOWN","UP","LEFT","DOWN","RIGHT","UP","LEFT","DOWN","RIGHT","UP","LEFT","DOWN","RIGHT","UP","RIGHT","LEFT","RIGHT","LEFT","DOWN","LEFT","RIGHT","UP","DOWN","LEFT","RIGHT","UP","LEFT","DOWN","RIGHT","UP","LEFT","LEFT","RIGHT","RIGHT","RIGHT","LEFT","DOWN","UP"]}' },
  ],
}

const renderVisualStep = ({ run, step }) => {
    const matrix = Array.from({ length: run.input.n }, (_, r) => Array.from({ length: run.input.n }, (_, c) => r * run.input.n + c))
    return <>
      <MatrixGrid label="Cell indices" matrix={matrix} activeCell={step.row >= 0 ? { row: step.row, col: step.col } : null} cellWidth={44} cellHeight={40} />
      <output aria-label="Position">{`Row ${step.row}, column ${step.col}`}</output>
    </>
  }

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function SnakeInMatrix() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Each command changes one coordinate by one. The snake never leaves the grid, so the final cell is always valid.</p>
    <p>Cell (row, column) has index row times n plus column.</p>
  </>} />
}
