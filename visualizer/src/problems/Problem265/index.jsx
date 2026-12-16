import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/265.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import Problem265Scene from './Problem265Scene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '265',
  parse: parseInput,
  build: text => assertWorkspaceRun(algorithm, buildTrace(text)),
  inputLabel: 'Costs (JSON array of house rows)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.input) })),
  complexity: 'Time is O(n × k) using the two-smallest shortcut (k colours, n houses). Space is O(k) for dp.',
  question: 'Given a row of houses where each house has a cost per colour, paint every house so that no two adjacent houses share a colour, at the lowest total cost.',
  approaches: [
    { name: 'Two cheapest previous colours', intuition: 'Each colour takes the cheapest previous colour that differs from it; keeping only the two smallest previous values avoids a full scan per colour.', time: 'O(n × k)', space: 'O(k)' },
  ],
}

function Problem265Visualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <Problem265Scene run={run} step={step} />} />
}

export default withProblemStory(Problem265Visualizer, storyGuide);
