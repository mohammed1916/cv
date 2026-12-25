import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Count parity', description: 'Count the even and odd values.' },
    { id: 'switch', label: 'Parity switch', description: 'Neighbours differ in parity, so the alternating run grows.' },
    { id: 'same', label: 'Same parity', description: 'Neighbours share parity, so the alternating run stops growing here.' },
    { id: 'done', label: 'Complete', description: 'Report the best of the three options.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Array of integers 1 to 9 (JSON array, up to 12 entries)',
  url: 'https://leetcode.com/problems/find-the-maximum-length-of-valid-subsequence-i/',
  complexity: 'O(n) time and O(1) extra space. The visualization caps input at 12 entries.',
  question: "Find the length of the longest valid subsequence of an array in which every neighbouring pair sum has the same parity.",
  approaches: [
    { name: "Parity classes or alternating runs", intuition: "If neighbouring sums are all even the values share one parity, and if they are all odd the parity alternates, so the answer is the larger class or the alternating run count.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Alternating', input: '[1,2,3,4]' },
    { label: 'Mixed parity', input: '[1,2,1,1,2,1,2]' },
    { label: 'Single value', input: '[9]' },
    { label: 'Equal values', input: '[4,4,4,4,4]' },
    { label: 'Extremes alternate at full length', input: '[1,9,1,9,1,9,1,9,1,9,1,9]' },
    { label: 'Long run: 12 values', input: '[8,1,4,8,5,9,2,6,9,8,7,4]' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="nums" length={run.input.length} valueAt={i => run.input[i]} active={step.index}
      roleAt={i => (run.input[i] % 2 === 0 ? 'even' : 'odd')} />
    <p aria-label="Counts">{`Evens: ${step.evens}; odds: ${step.odds}; alternating runs: ${step.runs}`}</p>
    <output aria-label="Status">{step.message}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function ValidSubsequenceI() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>If every neighbouring sum has the same parity, the neighbours either all share one parity (sums even) or alternate (sums odd). The answer is the larger class or the number of alternating runs.</p>
  </>} />
}
