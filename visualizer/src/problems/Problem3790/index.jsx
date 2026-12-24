import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with the empty number, remainder 0.' },
    { id: 'step', label: 'Append a one', description: 'Append a digit 1 and record the remainder.' },
    { id: 'found', label: 'Found', description: 'The number of ones is divisible by k.' },
    { id: 'none', label: 'No answer', description: 'No all-ones number is divisible by k.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Divisor (JSON object with k)',
  url: 'https://leetcode.com/problems/smallest-all-ones-multiple/',
  complexity: 'O(k) time and O(1) extra space. The visualization caps k at 60.',
  question: "Find the smallest positive number made only of ones that is divisible by k, or report it as not available.",
  approaches: [
    { name: "Remainder tracking", intuition: "Track the remainder of 1, 11, 111, and so on modulo k until one divides evenly.", time: "O(k)", space: "O(1)" },
  ],
  examples: [
    { label: 'k = 3', input: '{"k":3}' },
    { label: 'k = 7', input: '{"k":7}' },
    { label: 'k = 2', input: '{"k":2}' },
    { label: "Largest k", input: "{\"k\":60}" },
    { label: "Small odd k", input: "{\"k\":5}" },
    { label: "Long run: LCG k", input: "{\"k\":51}" },
  ],
}

const renderVisualStep = ({ step }) => (
    <IndexedSequence label="Remainders by length" length={step.remainders.length} valueAt={i => step.remainders[i]}
      active={step.remainders.length - 1} roleAt={i => (i === step.remainders.length - 1 && step.remainder === 0 ? 'divisible' : '')} />
  )

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function SmallestAllOnesMultiple() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={({ run, step }) => <>
    <p>{step.message}</p>
    <p>For k = {run.input.k}, the remainder of each all-ones number follows from the one before it: remainder times 10 plus 1, modulo k.</p>
  </>} />
}
