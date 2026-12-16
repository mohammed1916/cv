import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/sudoku-solver.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import SudokuSolverScene from './SudokuSolverScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '37',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'JSON array of nine rows of nine strings ("1"-"9" for clues, "." for empty)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.board) })),
  complexity: 'Worst case is exponential in the number of empty cells, since each may need up to nine trials. Space is O(81) for the recursion depth and the board.',
  question: 'Fill every empty cell of a 9 by 9 board so that each row, column and 3 by 3 box holds the digits 1 to 9 exactly once. Clues stay fixed.',
  approaches: [
    { name: 'Backtracking in reading order', intuition: 'Fill cells one at a time. Try each digit that fits, go deeper, and clear the guess when the rest of the board cannot be completed.', time: 'Exponential worst case; fast on typical boards', space: 'O(81)' },
  ],
}

function SudokuSolverVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <SudokuSolverScene run={run} step={step} />} />
}

export default withProblemStory(SudokuSolverVisualizer, storyGuide);
