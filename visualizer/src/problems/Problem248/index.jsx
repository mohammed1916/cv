import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/strobogrammatic-number-iii.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import StrobogrammaticNumberIiiScene from './StrobogrammaticNumberIiiScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '248',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Bounds: low, high (inclusive; the step view covers up to 6 digits)',
  examples: authoredExamples.map(example => ({ label: example.label, input: `${example.input[0]}, ${example.input[1]}` })),
  complexity: 'Time is O(5^(m/2) * m) for m = the longest bound, because every length up to m is generated and checked. Space is the largest candidate list, O(5^(m/2)).',
  intuition: 'We check each candidate length and each candidate, and repeat until every length from the low bound to the high bound has been checked.',
  question: 'Given two decimal bounds, count the whole numbers in the inclusive range that look the same after a 180-degree turn. Leading zeros are not allowed, except the single number 0.',
  approaches: [
    { name: 'Generate by length and check the bounds', intuition: 'Only lengths from the low bound length to the high bound length can contribute. Generate each length outside-in and count the candidates within the bounds.', time: 'O(5^(m/2) * m)', space: 'O(5^(m/2))' },
    { name: 'Scan every integer in the range', intuition: 'Test each integer from low to high with a rotate-and-compare check.', time: 'O(high - low) * O(m)', space: 'O(m)' },
  ],
}

function StrobogrammaticNumberIiiVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <StrobogrammaticNumberIiiScene run={run} step={step} />} />
}

export default withProblemStory(StrobogrammaticNumberIiiVisualizer, storyGuide);
