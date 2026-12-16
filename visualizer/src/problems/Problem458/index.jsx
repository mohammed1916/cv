import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/poor-pigs.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import PoorPigsScene from './PoorPigsScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '458',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'buckets, minutesToDie, minutesToTest (three integers)',
  examples: authoredExamples.map(example => ({
    label: example.label,
    input: `${example.buckets}, ${example.minutesToDie}, ${example.minutesToTest}`,
  })),
  complexity: 'Time is O(log buckets) loop steps, because each pig multiplies the label count. Space is O(1).',
  question: 'Find the fewest pigs that can identify the single poisoned bucket among several, within a fixed testing window, when each pig dies after a fixed number of minutes of exposure.',
  approaches: [
    { name: 'Count outcome labellings', intuition: 'Each pig has rounds + 1 outcomes, so p pigs give (rounds + 1)^p labellings. Add pigs until that covers every bucket.', time: 'O(log buckets)', space: 'O(1)' },
  ],
}

function PoorPigsVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <PoorPigsScene run={run} step={step} />} />
}

export default withProblemStory(PoorPigsVisualizer, storyGuide);
