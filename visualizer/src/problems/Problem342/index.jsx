import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/power-of-four.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import PowerOfFourScene from './PowerOfFourScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap });

const definition = {
  ...algorithm,
  number: '342',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Integer n (32-bit signed range)',
  examples: authoredExamples.map(example => ({ label: example.label, input: String(example.n) })),
  complexity: 'Time is O(1): three bit operations. Space is O(1).',
  question: 'Given a 32-bit signed integer n, decide whether n is a power of four.',
  approaches: [
    { name: 'Bit checks', intuition: 'Rule out non-positive values, require exactly one set bit, then require that bit at an even position using a mask.', time: 'O(1)', space: 'O(1)' },
    { name: 'Repeated division', intuition: 'Divide by four while divisible. Reaching 1 means a power of four. Included in the test oracle only.', time: 'O(log n)', space: 'O(1)' },
  ],
};

function PowerOfFourVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <PowerOfFourScene run={run} step={step} />} />;
}

export default withProblemStory(PowerOfFourVisualizer, storyGuide);
