import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Range', description: 'Set the candidate range from 1 to the largest value.' },
    { id: 'check', label: 'Candidate g', description: 'Check whether some subsequence has gcd exactly g.' },
    { id: 'done', label: 'Complete', description: 'Report how many candidates passed.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with nums (JSON list of positive integers)',
  url: 'https://leetcode.com/problems/number-of-different-subsequences-gcds/',
  complexity: 'O(M log M) time for largest value M, after building the presence set. The visualization caps values at 30.',
  question: "Count the distinct gcd values of the non-empty subsequences of an array.",
  approaches: [
    { name: "Presence set and divisor check", intuition: "For each candidate gcd, check whether the multiples present in the set have a gcd of exactly that value.", time: "O(M log M)", space: "O(M)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"nums":[6,10,3]}' },
    { label: 'Example 2', input: '{"nums":[5,15,40,5,6]}' },
  { label: 'Single value', input: "{\"nums\":[1]}" },
  { label: 'Equal values', input: "{\"nums\":[6,6,6]}" },
  { label: 'Largest values, full length', input: "{\"nums\":[30,30,30,30,30,30,30,30]}" },
  { label: 'Long run: 8 values', input: "{\"nums\":[25,19,30,16,21,9,26,25]}" },
  ],
}

const renderVisualStep = ({ run, step }) => {
    const largest = Math.max(...run.input.nums)
    return <>
      <IndexedSequence label="Candidate g (1 to largest)" length={largest} valueAt={i => i + 1} active={step.g - 1}
        roleAt={i => (step.achieved.includes(i + 1) ? 'achieved' : '')} />
      <output aria-label="Count">{`Achieved so far: ${step.achieved.join(', ') || 'none'}. Count ${step.count}.`}</output>
    </>
  }

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function DifferentSubsequenceGcds() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>A value g is achieved by some subsequence exactly when the gcd of all array values divisible by g is g itself.</p>
    <p>Checking every candidate g up to the largest value counts each achievable gcd once.</p>
  </>} />
}
