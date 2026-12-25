import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with an empty list of answers.' },
    { id: 'bit', label: 'Lowest zero', description: 'Find the index of the lowest zero bit of the prime.' },
    { id: 'candidate', label: 'Candidate', description: 'Clear the bit just below that zero, or record -1.' },
    { id: 'done', label: 'Complete', description: 'Report every answer.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Primes from 2 to 1000 (JSON object with nums)',
  url: 'https://leetcode.com/problems/construct-the-minimum-bitwise-array-ii/',
  complexity: 'O(n * log p) time, O(n) space. The visualization caps the list at 12 primes; the statement allows larger primes.',
  question: "Construct the smallest bitwise value for each prime in a list so that it meets the stated relationship, for larger primes.",
  approaches: [
    { name: "Lowest set bit per prime", intuition: "Use the lowest set bit of each prime to find the smallest valid value directly.", time: "O(n * log p)", space: "O(n)" },
  ],
  examples: [
    { label: 'Example', input: '{"nums":[11,13,31]}' },
    { label: 'Even prime', input: '{"nums":[2,3,5,7]}' },
    { label: 'Smallest prime', input: '{"nums":[2]}' },
    { label: 'Largest allowed prime', input: '{"nums":[997]}' },
    { label: 'Equal primes', input: '{"nums":[13,13]}' },
    { label: 'Long run: 12 primes', input: '{"nums":[557,389,97,823,359,137,769,991,223,983,863,853]}' },
  ],
}

const renderVisualStep = ({ run, step }) => {
    const roleAt = index => (index === step.index ? 'current' : '')
    return <>
      <IndexedSequence label="Primes in nums" length={run.input.nums.length} valueAt={index => run.input.nums[index]}
        active={step.index} roleAt={roleAt} />
      <IndexedSequence label="Answers" length={run.result.length} valueAt={index => step.answers[index] ?? '-'}
        active={step.answers.length > 0 ? step.answers.length - 1 : -1} />
      <output aria-label="Lowest zero bit">{step.bit !== undefined ? `Lowest zero bit of ${step.prime}: index ${step.bit}` : 'No prime examined yet'}</output>
    </>
  }

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MinimumBitwiseArrayII() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderVisualStep} edgeCases={edgeCases} renderReasoning={() => <>
    <p>If the lowest zero bit of p sits at index b, clearing bit b-1 gives x such that x OR (x + 1) equals p, and no smaller x works.</p>
    <p>The number 2 has bit 0 equal to zero, so no x exists and its answer is -1.</p>
  </>} />
}
