import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/bulb-switcher.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import BulbSwitcherScene from './BulbSwitcherScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '319',
  parse: parseInput,
  build: text => assertWorkspaceRun(algorithm, buildTrace(text)),
  inputLabel: 'n (whole number, 0 to 1,000,000,000)',
  examples: authoredExamples.map(example => ({ label: example.label, input: String(example.n) })),
  complexity: 'Time is O(√n) for the loop, which is the answer floor(√n). Space is O(1).',
  question: 'Bulbs 1 to n start OFF. Round r toggles every bulb whose number is a multiple of r. How many bulbs are ON at the end?',
  approaches: [
    { name: 'Perfect squares', intuition: 'A bulb is toggled once per divisor, so it ends ON only when it has an odd number of divisors, which happens exactly for perfect squares.', time: 'O(√n)', space: 'O(1)' },
  ],
}

function BulbSwitcherVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <BulbSwitcherScene run={run} step={step} />} />
}

export default withProblemStory(BulbSwitcherVisualizer, storyGuide);
