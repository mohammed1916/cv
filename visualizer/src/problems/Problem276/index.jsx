import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/276.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import PaintFenceScene from './PaintFenceScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '276',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Posts and colours (n,k)',
  examples: authoredExamples.map(example => ({ label: example.label, input: `${example.input[0]},${example.input[1]}` })),
  complexity: 'Time is O(n) for the recurrence. Space is O(1).',
  question: 'Paint n fence posts with k colours so that no three neighbouring posts share one colour. Count the ways.',
  approaches: [
    { name: 'Two running counts', intuition: 'Track arrangements whose last two posts match (same) and whose last two differ (different); each step updates both from the previous totals.', time: 'O(n)', space: 'O(1)' },
  ],
}

function PaintFenceVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <PaintFenceScene run={run} step={step} />} />
}

export default withProblemStory(PaintFenceVisualizer, storyGuide);
