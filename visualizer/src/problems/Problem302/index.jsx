import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/smallest-rectangle-black-pixels.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import SmallestRectangleScene from './SmallestRectangleScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '302',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Image rows, x and y as JSON',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify({ image: example.image, x: example.x, y: example.y }) })),
  complexity: 'Time is O(m log n + n log m) for an m by n image, because each binary search probes a full row or column. Space is O(1) beyond the image.',
  question: 'Given a binary image whose black pixels form one connected region, and one black pixel, return the area of the smallest axis-aligned rectangle that covers all black pixels.',
  intuition: 'Connectivity makes the black columns and rows contiguous, so each edge is the boundary of a monotone predicate.',
  approaches: [
    { name: 'Four binary searches from the known pixel', intuition: 'Connectivity makes the black columns and rows contiguous, so each edge is the boundary of a monotone predicate.', time: 'O(m log n + n log m)', space: 'O(1)' },
  ],
}

function SmallestRectangleVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <SmallestRectangleScene run={run} step={step} />} />
}

export default withProblemStory(SmallestRectangleVisualizer, storyGuide);
