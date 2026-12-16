import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/valid-sudoku.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import ValidSudokuScene from './ValidSudokuScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '36',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'JSON array of nine rows of nine strings ("1"-"9" or ".")',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.board) })),
  complexity: 'Time is O(1) for the 81 cells, since the board size is fixed. Space is O(1) for the 27 unit sets, each holding at most nine digits.',
  question: 'Decide whether a partly filled 9 by 9 board breaks any rule: each digit may appear at most once in every row, column and 3 by 3 box. Empty cells are ignored.',
  approaches: [
    { name: 'One pass with unit sets', intuition: 'Keep a set of seen digits for each row, column and box, and check each filled cell against all three before recording it.', time: 'O(1)', space: 'O(1)' },
  ],
}

function ValidSudokuVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <ValidSudokuScene run={run} step={step} />} />
}

export default withProblemStory(ValidSudokuVisualizer, storyGuide);
