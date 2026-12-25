import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'start', label: 'Clashes', description: 'Find the positions where both arrays hold the same value.' },
    { id: 'cost', label: 'Clash cost', description: 'Swapping the clashing positions among themselves costs the sum of their indices.' },
    { id: 'borrow', label: 'Borrow', description: 'Borrow an index that holds neither the dominant value; it costs its index.' },
    { id: 'done', label: 'Complete', description: 'Report the minimum total cost, or -1 if impossible.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with nums1 and nums2 (equal-length arrays, 1 to 6 entries, values 1 to 9)',
  url: 'https://leetcode.com/problems/minimum-total-cost-to-make-arrays-unequal/',
  complexity: 'O(n) time after counting the clashes. The visualization caps input at 6 entries.',
  question: "Swap elements between two arrays at a cost per index so that no position matches; find the minimum total cost.",
  approaches: [
    { name: "Greedy on clashing indices", intuition: "Count clashes by value, then borrow the cheapest swap indices that break the most clashes.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Four pairs, no equal start', input: '{"nums1":[1,7,4,9],"nums2":[8,3,6,2]}' },
    { label: 'Example 2', input: '{"nums1":[1,1],"nums2":[1,1]}' },
    { label: 'Single pair', input: '{"nums1":[1],"nums2":[2]}' },
    { label: 'Equal values', input: '{"nums1":[2,2],"nums2":[3,3]}' },
    { label: 'Largest values, all equal', input: '{"nums1":[9,9,9,9,9,9],"nums2":[9,9,9,9,9,9]}' },
    { label: 'Long run: 6 pairs', input: '{"nums1":[8,7,9,3,7,5],"nums2":[3,6,4,9,7,2]}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
  <IndexedSequence label="Positions (nums1 / nums2)" length={run.input.nums1.length} valueAt={i => `${run.input.nums1[i]} / ${run.input.nums2[i]}`} active={step.index} roleAt={i => (step.extra.includes(i) ? 'borrowed' : run.input.nums1[i] === run.input.nums2[i] ? 'clash' : '')} />
  <output aria-label="Running cost">{`Cost so far: ${step.cost}`}</output>
</>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MinimumTotalCostUnequal() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Every position where the arrays match must receive a new value, and swaps among clashing positions cost their indices.</p>
    <p>If one value clashes more than half the time, extra positions that hold neither that value are needed; the smallest such indices are the cheapest to borrow.</p>
  </>} />
}
