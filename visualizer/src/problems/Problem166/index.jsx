import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/fraction-to-recurring-decimal.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import FractionToRecurringDecimalScene from './FractionToRecurringDecimalScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '166',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'JSON object {"numerator": n, "denominator": d}',
  examples: authoredExamples.map(example => ({
    label: example.label,
    input: JSON.stringify({ numerator: example.numerator, denominator: example.denominator }),
  })),
  complexity: 'Time is O(d) for denominator d, because there are at most d − 1 distinct remainders. Space is O(d) for the remainder table.',
  question: 'Given a numerator and a non-zero denominator, return the fraction as a string. If the decimal part repeats, wrap the repeating digits in parentheses.',
  approaches: [
    { name: 'Long division with a remainder table', intuition: 'Each digit comes from the remainder times 10. A remainder that appears twice means the digits from its first appearance repeat forever.', time: 'O(d)', space: 'O(d)' },
  ],
}

function FractionToRecurringDecimalVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <FractionToRecurringDecimalScene run={run} step={step} />} />
}

export default withProblemStory(FractionToRecurringDecimalVisualizer, storyGuide);
