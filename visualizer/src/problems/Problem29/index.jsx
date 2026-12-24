import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import { StoryGuideContext } from '../../components/shared/StoryGuideContext';
import authoredExamples from '../../config/examples/divide-two-integers.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import DivideTwoIntegersScene from './DivideTwoIntegersScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '29',
  parse: parseInput,
  build: text => assertWorkspaceRun(algorithm, buildTrace(text)),
  inputLabel: 'Input as JSON: {"dividend": n, "divisor": m}',
  examples: authoredExamples.map(example => ({
    label: example.label,
    input: JSON.stringify({ dividend: Number(example.values.dividend), divisor: Number(example.values.divisor) }),
  })),
  complexity: 'Time is O(log² q) for quotient q: each committed chunk doubles, and each chunk search doubles at most 31 times. Space is O(1) apart from the visual record of chunks.',
  question: 'Given a dividend and a divisor (both signed 32-bit integers), return the quotient truncated toward zero, without multiplication, division or modulo. The only overflowing case is clamped to the 32-bit maximum.',
  approaches: [
    { name: 'Repeated subtraction', intuition: 'Subtract the divisor until less than it remains. Correct, but a quotient near 2^31 needs billions of steps.', time: 'O(q)', space: 'O(1)' },
    { name: 'Doubling chunks', intuition: 'Subtract the largest divisor-multiple chunk (divisor × 2^k) that fits, then repeat with what remains. Each committed chunk removes about half of what is left.', time: 'O(log² q)', space: 'O(1)' },
  ],
}

function DivideTwoIntegersVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <DivideTwoIntegersScene run={run} step={step} />} />
}

export default function WithStoryGuide() {
  return <StoryGuideContext.Provider value={storyGuide}><DivideTwoIntegersVisualizer /></StoryGuideContext.Provider>
}
