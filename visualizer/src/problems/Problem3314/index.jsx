import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with an empty list of answers.' },
    { id: 'pick', label: 'Candidate', description: 'Find the lowest unset bit and derive the candidate.' },
    { id: 'check', label: 'Check', description: 'Verify the candidate ORs with its successor to give the prime.' },
    { id: 'done', label: 'Complete', description: 'Report every answer.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Primes from 2 to 1000 (JSON object with nums)',
  url: 'https://leetcode.com/problems/construct-the-minimum-bitwise-array-i/',
  complexity: 'O(n * sqrt(p)) time including the prime check, O(n) space. The visualization caps the list at 12 primes.',
  question: "Construct the smallest bitwise value for each prime in a list so that it meets the stated relationship.",
  approaches: [
    { name: "Prime check and bit trick", intuition: "Check primality with trial division, then build each answer from the lowest zero bit of the prime.", time: "O(n * sqrt(p))", space: "O(n)" },
  ],
  examples: [
    { label: 'Example', input: '{"nums":[2,3,5,7]}' },
    { label: 'Single', input: '{"nums":[11]}' },
    { label: 'Smallest prime', input: '{"nums":[2]}' },
    { label: 'Largest allowed prime', input: '{"nums":[997]}' },
    { label: 'Equal primes', input: '{"nums":[3,3,3]}' },
    { label: 'Long run: 12 primes', input: '{"nums":[521,487,137,373,239,659,5,641,977,229,179,883]}' },
  ],
}

const renderVisualStep = ({ run, step }) => {
    const roleAt = index => (index === step.index ? 'current' : '')
    return <>
      <IndexedSequence label="Primes in nums" length={run.input.nums.length} valueAt={index => run.input.nums[index]}
        active={step.index} roleAt={roleAt} />
      <IndexedSequence label="Answers" length={run.result.length} valueAt={index => step.answers[index] ?? '-'}
        active={step.answers.length > 0 ? step.answers.length - 1 : -1} />
      <output aria-label="Current candidate">{step.candidate !== undefined ? `Candidate ${step.candidate} for prime ${step.prime}` : 'No candidate yet'}</output>
    </>
  }

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MinimumBitwiseArrayI() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderVisualStep} edgeCases={edgeCases} renderReasoning={() => <>
    <p>Let low be the lowest bit that is 0 in p. Clearing the bit just below low gives the smallest x whose trailing ones, plus one, reproduce p under OR.</p>
    <p>If the check fails, no x works and the answer is -1, which happens for 2.</p>
  </>} />
}
