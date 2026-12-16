import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/251.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import Flatten2DVectorScene from './Flatten2DVectorScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '251',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Rows (JSON array of number arrays)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.input) })),
  complexity: 'Each next or hasNext call costs amortised O(1) because the position only moves forward past empty rows. Space is O(1) beyond the input.',
  question: 'Design an iterator over a two-dimensional vector that returns its values row by row, with hasNext and next methods.',
  intuition: 'Keep a row and a column cursor. Before reading, skip rows that are used up, so hasNext can only look and never loses a value.',
  approaches: [
    { name: 'Row and column cursor', intuition: 'Keep a row and a column. Before reading, skip rows that have no unread values; hasNext only looks, so repeated calls never lose a value.', time: 'O(1) amortised per call', space: 'O(1)' },
  ],
}

function Flatten2DVectorVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <Flatten2DVectorScene run={run} step={step} />} />
}

export default withProblemStory(Flatten2DVectorVisualizer, storyGuide);
