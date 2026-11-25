import withProblemStory from '../../components/shared/withProblemStory';
import AlgorithmWorkspace from '../../components/shared/AlgorithmWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/local--171.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import ExcelSheetColumnNumberScene from './ExcelSheetColumnNumberScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '171',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Column title (1 to 7 uppercase letters, from A to FXSHRXW)',
  examples: authoredExamples.map(example => ({ label: example.label, input: example.s })),
  complexity: 'Time is O(n) for a title of length n. Space is O(1) for the running result.',
  question: 'Given a spreadsheet column title made of capital letters, return its column number, where A is 1 and Z is 26.',
  approaches: [
    { name: 'Left-to-right shift and add', intuition: 'Multiply the running result by 26 and add the value of each letter as it is read.', time: 'O(n)', space: 'O(1)' },
  ],
}

function ExcelSheetColumnNumberVisualizer() {
  return <AlgorithmWorkspace definition={definition} renderVisual={({ run, step }) => <ExcelSheetColumnNumberScene run={run} step={step} />} />
}

export default withProblemStory(ExcelSheetColumnNumberVisualizer, storyGuide);
