import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/construct-the-rectangle.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import RectangleScene from './RectangleScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '492',
  parse: parseInput,
  build: area => assertWorkspaceRun(algorithm, buildTrace(area)),
  inputLabel: 'area (whole number from 1 to 10^7)',
  examples: authoredExamples.map(example => ({ label: example.label, input: String(example.area) })),
  complexity: 'Time is O(sqrt(area)) because the width scan starts at floor(sqrt(area)) and stops at the first divisor. Space is O(1).',
  question: 'Given an area, build a rectangle whose length is at least its width, whose area is exactly the given area, and whose length and width are as close as possible. Return [length, width].',
  approaches: [
    { name: 'Scan widths down from the square root', intuition: 'The width is at most the square root, and the first width that divides the area gives the closest pair, so stop there.', time: 'O(sqrt(area))', space: 'O(1)' },
  ],
}

function RectangleVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <RectangleScene run={run} step={step} />} />
}

export default withProblemStory(RectangleVisualizer, storyGuide);
