import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'start', label: 'Total', description: 'Find the sum of 1 to n.' },
    { id: 'check', label: 'Check x', description: 'Compare the sum from 1 to x with the sum from x to n.' },
    { id: 'done', label: 'Complete', description: 'Report the pivot, or -1.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with n from 1 to 1000, for example {"n":8}',
  url: 'https://leetcode.com/problems/find-the-pivot-integer/',
  complexity: 'O(n) time for this scan. The visualization caps n at 1000.',
  question: "Find an integer x where the sum from 1 to x equals the sum from x to n, or return -1.",
  approaches: [
    { name: "Running totals", intuition: "Scan candidates while tracking the prefix sum and the remaining sum.", time: "O(n)", space: "O(1)" },
    { name: "Closed form", intuition: "The condition reduces to x squared equal to n(n+1)/2, so check that directly.", time: "O(1)", space: "O(1)" },
  ],
  examples: [
    { label: 'Own: n equals 11', input: '{"n":11}' },
    { label: 'No pivot', input: '{"n":4}' },
    { label: 'Smallest n', input: '{"n":1}' },
    { label: 'Perfect square total', input: '{"n":49}' },
    { label: 'Largest n', input: '{"n":1000}' },
    { label: 'Long run: n = 997', input: '{"n":997}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
  <IndexedSequence label="Numbers 1 to n" length={run.input.n} valueAt={index => index + 1} roleAt={index => (index + 1 === step.x ? 'pivot' : index + 1 < step.x ? 'left' : '')} active={Math.max(step.x - 1, -1)} indexOffset={1} />
  <output aria-label="Sums">{`Left sum: ${step.left}. Right sum: ${step.right}.`}</output>
</>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function PivotInteger() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>The sum from 1 to x grows as x grows, and the sum from x to n shrinks, so there is at most one x where they are equal.</p>
    <p>Keeping the left sum as a running total gives the right sum from the overall total, so each check is constant time.</p>
  </>} />
}
