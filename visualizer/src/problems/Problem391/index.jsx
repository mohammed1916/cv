import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/perfect-rectangles.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import RectangleCoverScene from './RectangleCoverScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '391',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Rectangles as JSON: [[x1, y1, x2, y2], ...]',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.rectangles) })),
  complexity: 'Time is O(n log n) for n rectangles, dominated by the corner set operations; the area check is O(n). Space is O(n) for the corner set.',
  intuition: 'We do this step and repeat it for each rectangle: add its area, toggle its corners, then compare the total area and the leftover corners with the bounding box.',
  question: 'Given axis-aligned rectangles, decide whether together they cover one rectangular region exactly, with no gaps and no overlaps.',
  approaches: [
    { name: 'Area plus corner parity', intuition: 'The tiles must fill the bounding box, so their areas must sum to the box area. Shared interior corners appear twice and cancel; only the four outer corners of the box may remain.', time: 'O(n)', space: 'O(n)' },
  ],
}

function RectangleCoverVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <RectangleCoverScene run={run} step={step} />} />
}

export default withProblemStory(RectangleCoverVisualizer, storyGuide);
