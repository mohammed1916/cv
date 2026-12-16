import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/erect-fence.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import ErectFenceScene from './ErectFenceScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '587',
  intuition: 'We walk the points in angle order, popping only on right turns, and repeat until every candidate is tried.',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'JSON array of [x, y] points',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.points) })),
  complexity: 'Time is O(n log n) for the angular sort plus O(n) for the scan. Space is O(n). The visual traces at most 60 points.',
  question: 'Given distinct points in the plane, return every point that lies on the boundary of their convex hull, including points on the boundary edges.',
  approaches: [
    { name: 'Graham scan with collinear retention', intuition: 'Start at the lowest point, sort the others by angle, and keep a stack. Pop only on right turns, so points on an edge survive. Reverse the last collinear group so its farthest point is pushed first.', time: 'O(n log n)', space: 'O(n)' },
  ],
}

function ErectFenceVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <ErectFenceScene run={run} step={step} />} />
}

export default withProblemStory(ErectFenceVisualizer, storyGuide);
