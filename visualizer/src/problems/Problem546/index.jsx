import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/remove-boxes.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap, VISUAL_LIMIT } from './algorithm';
import RemoveBoxesScene from './RemoveBoxesScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  intuition: 'We do this step and repeat it over every sub-row until the whole row is removed, keeping the best score for each state.',
  number: '546',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: `Box colours (comma-separated; trace up to ${VISUAL_LIMIT} boxes)`,
  examples: authoredExamples.map(example => ({ label: example.label, input: example.text })),
  complexity: 'Time is O(n^4) over the (i, j, k) states with an O(n) merge loop. Space is O(n^3) for the memo table. The trace is limited to 12 boxes for display.',
  question: 'Remove groups of equal, contiguous boxes. Removing k boxes scores k*k. Find the largest total score that removing every box can achieve.',
  approaches: [
    { name: 'Interval DP with a counter', intuition: 'Keep the front group and either remove it now, or merge it with a later box of the same colour so that the groups can be removed together for more points.', time: 'O(n^4)', space: 'O(n^3)' },
  ],
}

function RemoveBoxesVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <RemoveBoxesScene run={run} step={step} />} />
}

export default withProblemStory(RemoveBoxesVisualizer, storyGuide);
