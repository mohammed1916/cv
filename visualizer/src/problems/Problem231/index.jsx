import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/power-of-two.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import PowerOfTwoScene from './PowerOfTwoScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap });

const definition = {
  ...algorithm,
  number: '231',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Integer n',
  examples: authoredExamples.map(example => ({ label: example.label, input: String(example.n) })),
  complexity: 'Time is O(1): one subtraction and one AND on a fixed-width integer. Space is O(1).',
  question: 'Given an integer n, decide whether it equals 2 raised to some non-negative integer power.',
  approaches: [
    { name: 'Bit trick: n AND (n - 1) is zero', intuition: 'A positive power of two has one set bit. Subtracting one clears that bit and sets the lower bits, so the AND of n and n - 1 is zero only for powers of two.', time: 'O(1)', space: 'O(1)' },
  ],
};

function PowerOfTwoVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <PowerOfTwoScene run={run} step={step} />} />;
}

export default withProblemStory(PowerOfTwoVisualizer, storyGuide);
