import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/consecutive-numbers.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import ConsecutiveNumbersScene from './ConsecutiveNumbersScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '180',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Logs (JSON array of { id, num })',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.logs) })),
  complexity: 'Time is O(n log n) for n rows (sorting by id, then one pass). Space is O(n) for the ordered copy and the answer set.',
  question: 'Find every number that appears at least three times in a row, where rows are consecutive by id.',
  approaches: [
    { name: 'Sort by id and track the run', intuition: 'Walk the rows in id order and extend a run while the next id matches the same num. Record the num when a run reaches three.', time: 'O(n log n)', space: 'O(n)' },
  ],
}

function ConsecutiveNumbersVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <ConsecutiveNumbersScene run={run} step={step} />} />
}

export default withProblemStory(ConsecutiveNumbersVisualizer, storyGuide);
