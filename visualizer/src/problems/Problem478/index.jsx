import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/generate-random-point-in-a-circle.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import CirclePointScene from './CirclePointScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '478',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'JSON object with radius, x_center and y_center',
  examples: authoredExamples.map(example => ({
    label: example.label,
    input: JSON.stringify({ radius: example.radius, x_center: example.x_center, y_center: example.y_center }),
  })),
  complexity: 'Each draw is O(1) time and O(1) extra space. The walkthrough shows a fixed seeded sequence of five draws.',
  question: 'Given a circle, return a random point that lies uniformly inside it, so every region of equal area is equally likely.',
  approaches: [
    { name: 'Polar sampling with sqrt', intuition: 'Choose a uniform angle and a radius r = sqrt(u) × R. The square root compensates for the larger area of outer rings.', time: 'O(1) per draw', space: 'O(1)' },
    { name: 'Rejection from the square', intuition: 'Draw uniform points in the bounding square and keep the ones inside the circle. Simple, but it can reject many draws.', time: 'Expected O(4/π) draws per accepted point', space: 'O(1)' },
  ],
}

function CircleSamplingVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <CirclePointScene run={run} step={step} />} />
}

export default withProblemStory(CircleSamplingVisualizer, storyGuide);
