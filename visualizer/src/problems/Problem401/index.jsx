import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/binary-watch.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import BinaryWatchScene from './BinaryWatchScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '401',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Number of lit LEDs, n (0 to 10)',
  examples: authoredExamples.map(example => ({ label: example.label, input: String(example.n) })),
  complexity: 'Time is O(12 · 60) = O(720) candidate checks, independent of n. Space is O(number of results).',
  intuition: 'We do this step and repeat it for every hour and minute, and keep the times whose lit-LED count matches.',
  question:'A binary watch has 4 hour LEDs and 6 minute LEDs. Return every valid time that has exactly n LEDs lit.',
  approaches: [
    { name: 'Check every valid time', intuition: 'There are only 12 hours and 60 minutes. Count the lit bits of each pair and keep those whose total equals n.', time: 'O(720)', space: 'O(results)' },
  ],
}

function BinaryWatchVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <BinaryWatchScene run={run} step={step} />} />
}

export default withProblemStory(BinaryWatchVisualizer, storyGuide);
