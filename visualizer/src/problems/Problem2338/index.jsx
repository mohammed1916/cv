import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Set the answer to zero.' },
    { id: 'chains', label: 'Chains', description: 'Count the divisor chains that end at this value.' },
    { id: 'add', label: 'Add', description: 'Weight those chains by the ways to repeat their values.' },
    { id: 'done', label: 'Complete', description: 'Report the count modulo 1e9+7.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with n and max_value (JSON)',
  url: 'https://leetcode.com/problems/count-the-number-of-ideal-arrays/',
  complexity: 'O(maxValue^2) time for the chain table plus a log factor per binomial. The visualization caps n at 12 and max_value at 40.',
  question: "Count arrays of length n with values up to maxValue in which each element divides the next one.",
  approaches: [
    { name: "Chain DP with binomials", intuition: "Count chains of divisors with a DP over values, and distribute repeated values using binomial coefficients.", time: "O(maxValue^2)", space: "O(maxValue)" },
  ],
  examples: [
    { label: 'Own: three values up to four', input: '{"n":3,"max_value":4}' },
    { label: 'Own: four values up to six', input: '{"n":4,"max_value":6}' },
    { label: 'Smallest case', input: '{"n":1,"max_value":1}' },
    { label: 'Only the value one', input: '{"n":3,"max_value":1}' },
    { label: 'Largest input', input: '{"n":12,"max_value":40}' },
    { label: 'Long run: n 11, max 35', input: '{"n":11,"max_value":35}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Chains ending at each value" length={run.input.max_value} indexOffset={1}
      valueAt={i => run.chainTotals[i + 1]} active={Math.max(0, step.v - 1)}
      roleAt={i => (i + 1 <= step.v ? 'done' : '')} />
    <output aria-label="Running total">{`Running total: ${step.total}`}</output>
  </>;

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
};

export default function IdealArrays() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Each element is a multiple of the one before it, so the array is a divisor chain of distinct values with repeats.</p>
    <p>A chain of k distinct values stretched to length n can be formed in choose(n - 1, k - 1) ways.</p>
  </>} />
}
