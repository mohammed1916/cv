import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Range', description: 'Set the candidate range to the smaller number.' },
    { id: 'scan', label: 'Test x', description: 'Check whether x divides both numbers.' },
    { id: 'done', label: 'Complete', description: 'Report the count.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with a and b (JSON)',
  url: 'https://leetcode.com/problems/number-of-common-factors/',
  complexity: 'O(min(a, b)) time and O(1) space. The visualization caps a and b at 60.',
  question: "Count the positive integers that divide both of two given numbers.",
  approaches: [
    { name: "Loop over the smaller number", intuition: "Test each candidate up to the smaller number and count the common divisors.", time: "O(min(a, b))", space: "O(1)" },
  ],
  examples: [
    { label: 'Shared factors', input: '{"a":18,"b":24}' },
    { label: 'Sevens', input: '{"a":35,"b":14}' },
    { label: 'Smallest values', input: '{"a":1,"b":1}' },
    { label: 'Equal values', input: '{"a":36,"b":36}' },
    { label: 'Largest values', input: '{"a":60,"b":48}' },
    { label: 'Long run: large mixed values', input: '{"a":44,"b":49}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Candidates x" length={run.limit} valueAt={i => i + 1} active={step.x - 1}
      roleAt={i => (step.factors.includes(i + 1) ? 'common' : '')} />
    <output aria-label="Count">{step.message}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function NumberOfCommonFactors() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>A common factor cannot be larger than either number, so only candidates up to the smaller value need checking.</p>
    <p>Each candidate is kept exactly when it divides both numbers.</p>
  </>} />
}
