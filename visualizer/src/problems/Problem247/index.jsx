import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/strobogrammatic-number-ii.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import StrobogrammaticNumberIiScene from './StrobogrammaticNumberIiScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '247',
  parse: parseInput,
  build: n => assertWorkspaceRun(algorithm, buildTrace(n)),
  inputLabel: 'Length n (whole number, 1 to 14; the step view covers up to 6)',
  examples: authoredExamples.map(example => ({ label: example.label, input: String(example.input[0]) })),
  complexity: 'Time and output size are O(5^(n/2) * n): every layer multiplies the count by five pairs and each string is copied. Space is the output plus one layer.',
  intuition: 'We do this step and repeat it until every layer has added one mirrored pair. Start from the centre, wrap each string outward, and forbid a leading 0 on the outermost layer.',
  question: 'Given n, list every n-digit number that looks the same after a 180-degree turn. Leading zeros are not allowed, except that the single digit 0 is valid when n is 1.',
  approaches: [
    { name: 'Build outward from the centre', intuition: 'Start with the centre digit for odd n (or an empty string for even n). Each layer wraps every string with a mirrored pair, and the outermost layer forbids a leading 0.', time: 'O(5^(n/2) * n)', space: 'O(5^(n/2) * n)' },
    { name: 'Recurse on the inner length', intuition: 'Recursively build the inner length, then wrap each result. Same count, with recursion depth n/2.', time: 'O(5^(n/2) * n)', space: 'O(n) stack plus output' },
  ],
}

function StrobogrammaticNumberIiVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <StrobogrammaticNumberIiScene run={run} step={step} />} />
}

export default withProblemStory(StrobogrammaticNumberIiVisualizer, storyGuide);
