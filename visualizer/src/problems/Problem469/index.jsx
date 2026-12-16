import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/convex-polygon.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import Problem469Scene from './Problem469Scene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '469',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Vertices as JSON [x, y] pairs in boundary order',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.points) })),
  complexity: 'Time is O(n) for n vertices, one cross product per vertex. Space is O(1) beyond the input.',
  question: 'Given polygon vertices in boundary order, decide whether the polygon is convex. Collinear neighbouring edges do not count as a turn.',
  approaches: [
    { name: 'Sign of consecutive turns', intuition: 'Compute the cross product of each pair of consecutive edges. Skip zeros, and require every non-zero value to share one sign.', time: 'O(n)', space: 'O(1)' },
  ],
}

function Problem469Visualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <Problem469Scene run={run} step={step} />} />
}

export default withProblemStory(Problem469Visualizer, storyGuide);
