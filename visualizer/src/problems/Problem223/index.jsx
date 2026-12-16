import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/rectangle-area.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import RectangleAreaScene from './RectangleAreaScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap });

const ORDER = ['ax1', 'ay1', 'ax2', 'ay2', 'bx1', 'by1', 'bx2', 'by2'];

const definition = {
  ...algorithm,
  number: '223',
  parse: parseInput,
  build: text => assertWorkspaceRun(algorithm, buildTrace(parseInput(text))),
  inputLabel: 'ax1 ay1 ax2 ay2 bx1 by1 bx2 by2',
  examples: authoredExamples.map(example => ({
    label: example.label,
    input: ORDER.map(field => example.vals[field]).join(' '),
  })),
  complexity: 'Time is O(1): a fixed set of arithmetic steps. Space is O(1).',
  intuition: 'Add the two areas, then subtract the overlap once so the shared part is not counted twice.',
  question: 'Given two axis-aligned rectangles by their corners, return the total area that they cover together.',
  approaches: [
    { name: 'Inclusion-exclusion', intuition: 'Add the two areas, then subtract the overlap once. The overlap width and height are clamped at 0.', time: 'O(1)', space: 'O(1)' },
  ],
};

function RectangleAreaVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <RectangleAreaScene run={run} step={step} />} />
}

export default withProblemStory(RectangleAreaVisualizer, storyGuide);
