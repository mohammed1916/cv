import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/random-point-in-non-overlapping-rectangles.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import RandomRectanglesScene from './RandomRectanglesScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

// Authored presets that break the official strict rule (x1 < x2 and y1 < y2) cannot be parsed,
// so they are left out of the example list rather than shown as broken inputs.
const usableExamples = authoredExamples.filter(example => {
  try {
    parseInput(JSON.stringify({ rects: example.rects }))
    return true
  } catch {
    return false
  }
})

const definition = {
  ...algorithm,
  number: '497',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'JSON object with rects as [x1, y1, x2, y2] (visual shows up to 8 rectangles)',
  examples: usableExamples.map(example => ({ label: example.label, input: JSON.stringify({ rects: example.rects }) })),
  complexity: 'Setup is O(n) for n rectangles. Each pick is O(log n) for the binary search plus O(1) for the offset mapping. Space is O(n) for the prefix sums.',
  question: 'Given non-overlapping rectangles on an integer grid, return a random lattice point inside their union, with every point equally likely.',
  approaches: [
    { name: 'Prefix sums with binary search', intuition: 'Store the running count of lattice points, draw one index in the total, binary search for its rectangle, then map the offset to a column and row.', time: 'O(n) setup, O(log n) per pick', space: 'O(n)' },
    { name: 'Rejection sampling', intuition: 'Draw a random point in the bounding box and retry until it lands in a rectangle. Simple, but the number of retries can be large.', time: 'expected cost depends on coverage', space: 'O(1)' },
  ],
}

function RandomRectanglesVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <RandomRectanglesScene run={run} step={step} />} />
}

export default withProblemStory(RandomRectanglesVisualizer, storyGuide);
