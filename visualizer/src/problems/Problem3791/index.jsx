import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with a count of zero.' },
    { id: 'check', label: 'Check value', description: 'Compare the odd and even position digit sums.' },
    { id: 'done', label: 'Complete', description: 'Report how many values in the range are balanced.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Range (JSON object with low and high)',
  url: 'https://leetcode.com/problems/number-of-balanced-integers-in-a-range/',
  complexity: 'O(range * digits) time in this visualization. The problem allows values up to 10^15, which needs digit dynamic programming. The visualization caps the range at 301 values.',
  question: "Count the integers in a range whose digits at odd positions and even positions have equal sums.",
  approaches: [
    { name: "Digit-by-digit count over the range", intuition: "Check each integer in the range by its digit sums.", time: "O(range * d)", space: "O(d)" },
    { name: "Digit dynamic programme", intuition: "Count digit patterns that balance the two sums.", time: "O(d * states)", space: "O(states)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"low":2000,"high":2019}' },
    { label: 'Example 2', input: '{"low":1100,"high":1199}' },
    { label: "Single number", input: "{\"low\":1,\"high\":1}" },
    { label: "Equal bounds", input: "{\"low\":2000,\"high\":2000}" },
    { label: "Top of the range, 301 numbers", input: "{\"low\":2700,\"high\":3000}" },
    { label: "Long run: 301 numbers", input: "{\"low\":1222,\"high\":1522}" },
  ],
}

const renderVisualStep = ({ run, step }) => {
    const { low, high } = run.input
    return <IndexedSequence label="Values in range" length={high - low + 1} valueAt={i => low + i} active={step.offset}
      roleAt={i => (run.flags[i] ? 'balanced' : '')} indexOffset={low} />
  }

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function NumberOfBalancedIntegersInARange() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>A value is balanced when it has at least two digits and its odd-position digits sum to the same total as its even-position digits.</p>
  </>} />
}
