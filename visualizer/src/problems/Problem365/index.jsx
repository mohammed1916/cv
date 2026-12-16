import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/local--365.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import Problem365Scene from './Problem365Scene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '365',
  parse: parseInput,
  build: text => assertWorkspaceRun(algorithm, buildTrace(parseInput(text))),
  inputLabel: 'JSON: {"a": jug capacity, "b": jug capacity, "z": target}',
  examples: authoredExamples.map(example => ({
    label: example.label,
    input: JSON.stringify({ a: example.a, b: example.b, z: example.z }),
  })),
  complexity: 'Time is O(log(min(a, b))) for the Euclid steps. Space is O(1).',
  question: 'Two jugs have fixed capacities. Using fill, empty and pour actions, decide whether exactly z litres can be left in them.',
  approaches: [
    { name: 'GCD and divisibility', intuition: 'Check z ≤ a + b, then check that gcd(a, b) divides z. The state-search oracle in the tests confirms the rule on small cases.', time: 'O(log(min(a, b)))', space: 'O(1)' },
  ],
}

function Problem365Visualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <Problem365Scene run={run} step={step} />} />
}

export default withProblemStory(Problem365Visualizer, storyGuide);
