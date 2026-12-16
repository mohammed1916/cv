import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/256.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import PaintHouseScene from './PaintHouseScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '256',
  parse: parseInput,
  build: costs => assertWorkspaceRun(algorithm, buildTrace(costs)),
  inputLabel: 'Cost rows as JSON, [red, blue, green] per house',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.input) })),
  complexity: 'Time is O(n) for n houses with constant work per colour. Space is O(1) because only the previous row of three totals is kept.',
  question: 'Paint a row of houses with three colours, where each house has a cost per colour and neighbouring houses must differ. Find the cheapest total.',
  approaches: [
    { name: 'Rolling three-colour DP', intuition: 'The best total ending in a colour is that colour\'s cost plus the cheapest total of the other two colours for the previous house. Keep only the last row.', time: 'O(n)', space: 'O(1)' },
  ],
}

function PaintHouseVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <PaintHouseScene run={run} step={step} />} />
}

export default withProblemStory(PaintHouseVisualizer, storyGuide);
