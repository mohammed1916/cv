import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/296.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import BestMeetingPointScene from './BestMeetingPointScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

// Presets are stored as [grid]; the workspace input is the grid itself.
const unwrap = input => (input.length === 1 && Array.isArray(input[0]) ? input[0] : input)

const definition = {
  ...algorithm,
  number: '296',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Grid of 0 and 1 (JSON array of rows)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(unwrap(example.input)) })),
  complexity: 'Scanning the grid is O(m·n). Sorting the two coordinate lists is O(h log h) for h homes. Space is O(h).',
  question: 'Given a grid of homes (1) and empty cells (0), find the cell whose total Manhattan distance to all homes is smallest, and return that total.',
  intuition: 'Rows and columns add up separately, and the total of absolute differences is smallest at the middle value. So the middle home row and the middle home column give the best meeting point.',
  approaches: [
    { name: 'Median of rows and columns', intuition: 'Row distances and column distances add independently, and each sum of absolute deviations is smallest at a median. Pick the median row and the median column.', time: 'O(m·n + h log h)', space: 'O(h)' },
  ],
}

function BestMeetingPointVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <BestMeetingPointScene run={run} step={step} />} />
}

export default withProblemStory(BestMeetingPointVisualizer, storyGuide);
