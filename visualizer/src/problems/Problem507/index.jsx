import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import authoredExamples from '../../config/examples/local--507.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import PerfectNumberScene from './PerfectNumberScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '507',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Number num (1 to 10^8)',
  examples: authoredExamples.map(example => ({ label: example.label, input: String(example.n) })),
  complexity: 'Time is O(√num) because each divisor pair is found by scanning i up to √num. Space is O(d(num)) for the divisors found, where d is the divisor count.',
  intuition: 'We test each divisor i and repeat until i × i passes the number. Pair each divisor with its partner so every proper divisor is counted once.',
  question: 'Decide whether a number equals the sum of its proper divisors, meaning the divisors smaller than the number itself.',
  approaches: [
    { name: 'Paired divisors up to the square root', intuition: 'Every divisor i below √num has a partner num / i. Add both, counting the square root once and never the number itself.', time: 'O(√num)', space: 'O(d(num))' },
  ],
}

function PerfectNumberVisualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderReasoning={() => <p>{"One is not perfect; paired divisors must not count a square root twice or include the number itself."}</p>} renderVisual={({ run, step }) => <PerfectNumberScene run={run} step={step} />} />
}

export default PerfectNumberVisualizer;
