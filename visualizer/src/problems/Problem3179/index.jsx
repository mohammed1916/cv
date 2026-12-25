import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Ones', description: 'Every position starts with the value 1.' },
    { id: 'update', label: 'Running total', description: 'Each position takes the running total of the values before it.' },
    { id: 'done', label: 'Complete', description: 'Report the last value.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with n and k (JSON)',
  url: 'https://leetcode.com/problems/find-the-n-th-value-after-k-seconds/',
  complexity: 'O(n * k) time and O(n) space. The visualization caps n and k at 30.',
  question: "Find the value at the last position of an array after k rounds of prefix sums.",
  approaches: [
    { name: "Repeated prefix sums in place", intuition: "Each round replaces every value with the running total up to it, and updating left to right reuses the new totals.", time: "O(n * k)", space: "O(n)" },
  ],
  examples: [
    { label: 'Seven items, twelve steps', input: '{"n":7,"k":12}' },
    { label: 'Nine items, five steps', input: '{"n":9,"k":5}' },
    { label: "Single item", input: "{\"n\": 1, \"k\": 1}" },
    { label: "Largest n and k", input: "{\"n\": 30, \"k\": 30}" },
    { label: "Long run: 30 with step 7", input: "{\"n\": 30, \"k\": 7}" },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Values" length={step.a.length} valueAt={i => step.a[i]} active={step.index} roleAt={i => (i === step.index ? 'updated' : '')} />
    <output aria-label="Second">{`Second ${step.second} of ${run.input.k}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function NthValueAfterKSeconds() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>After one second, each position holds the sum of all values up to it. Repeating this k times makes the last position a binomial coefficient.</p>
    <p>Updating in place from left to right works because index i-1 already holds its new running total when index i reads it.</p>
  </>} />
}
