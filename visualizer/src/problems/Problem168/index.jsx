import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/excel-sheet-column-title.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import ExcelSheetColumnTitleScene from './ExcelSheetColumnTitleScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '168',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Column number (whole number from 1 to 2147483647)',
  // The preset labelled "Smallest two-letter column" uses 26, which is the last one-letter column; it is skipped here.
  examples: authoredExamples
    .filter(example => example.label !== 'Smallest two-letter column')
    .map(example => ({ label: example.label, input: String(example.n) })),
  complexity: 'Time is O(log26 n), one step per letter written. Space is O(log26 n) for the letters.',
  question: 'Given a positive column number, return the spreadsheet column title that uses letters A to Z, where 1 is A and 27 is AA.',
  intuition: 'We do this step and repeat it until the remaining value reaches zero. Each pass writes one letter from the right, then divides by 26.',
  approaches: [
    { name: 'Bijective base-26 with a shift', intuition: 'Subtract one before each remainder so that A counts as zero, write letters from the right, then reverse them.', time: 'O(log n)', space: 'O(log n)' },
  ],
}

function ExcelSheetColumnTitleVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <ExcelSheetColumnTitleScene run={run} step={step} />} />
}

export default withProblemStory(ExcelSheetColumnTitleVisualizer, storyGuide);
