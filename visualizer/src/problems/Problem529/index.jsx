import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import authoredExamples from '../../config/examples/minesweeper.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import edgeCaseData from './edgeCaseData.json';
import MinesweeperScene from './MinesweeperScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '529',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Board and click (JSON object with board and click)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify({ board: example.board, click: example.click }) })),
  complexity: 'Time is O(m × n) because each cell is revealed once and checks eight neighbours. Space is O(m × n) for the queue and the board copy.',
  question: 'Given a minesweeper board and a click, reveal the board: a mine becomes X, and an empty cell spreads only through cells with no adjacent mines.',
  approaches: [
    { name: 'Breadth-first reveal', intuition: 'Start from the clicked cell. Count adjacent mines; show a number and stop when it is above zero, or mark it blank and queue every unrevealed empty neighbour when it is zero.', time: 'O(m × n)', space: 'O(m × n)' },
  ],
}

const renderVisual = ({ run, step }) => <MinesweeperScene run={run} step={step} />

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

export default function MinesweeperVisualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisual}
    renderReasoning={({ step }) => <><p>{step.message}</p><p>{"The board is revealed with a breadth-first search from the clicked empty cell, and the search stops at cells that touch a mine."}</p></>} />
}
