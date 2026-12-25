import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'start', label: 'Sort pairs', description: 'Order the pairs by nums2, largest first.' },
    { id: 'add', label: 'Add', description: 'Add the current nums1 value to the heap and total.' },
    { id: 'drop', label: 'Drop', description: 'Remove the smallest value when more than k are kept.' },
    { id: 'score', label: 'Score', description: 'Score the current pair as the smallest nums2.' },
    { id: 'done', label: 'Complete', description: 'Report the best score.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with nums1, nums2 and k (JSON)',
  url: 'https://leetcode.com/problems/maximum-subsequence-score/',
  complexity: 'O(n log n) time for sorting and heap work. The visualization caps n at 8.',
  question: "Choose k indices to maximise the sum of nums1 values times the smallest nums2 value among them.",
  approaches: [
    { name: "Sort by nums2 with a min heap", intuition: "Sort pairs by nums2 descending and keep a min heap of the k largest nums1 values seen.", time: "O(n log n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Six pairs, k four', input: '{"nums1":[0,6,3,9,1,5],"nums2":[4,2,7,0,8,3],"k":4}' },
    { label: 'Take every pair', input: '{"nums1":[11,11,11],"nums2":[2,15,6],"k":3}' },
    { label: 'Single entry', input: '{"nums1":[0],"nums2":[0],"k":1}' },
    { label: 'Equal entries', input: '{"nums1":[4,4,4],"nums2":[4,4,4],"k":2}' },
    { label: 'Extremes, all eight picked', input: '{"nums1":[20,0,20,0,20,0,20,0],"nums2":[0,20,0,20,0,20,0,20],"k":8}' },
    { label: 'Long run: eight entries, five picks', input: '{"nums1":[14,7,0,12,1,9,0,6],"nums2":[1,4,5,0,12,4,16,17],"k":5}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Pairs by nums2 (nums1/nums2)" length={step.order.length}
      valueAt={i => `${run.input.nums1[step.order[i]]}/${run.input.nums2[step.order[i]]}`}
      active={step.current} roleAt={i => (step.order[i] === undefined ? '' : `pair ${step.order[i]}`)} />
    <output aria-label="Heap and total">{`Heap: [${step.heap.join(', ')}]  total: ${step.total}  best: ${step.best}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MaximumSubsequenceScore() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderVisualStep} edgeCases={edgeCases} renderReasoning={() => <>
    <p>The score is the sum of the chosen nums1 values times the smallest chosen nums2. Fixing a pair as the one with the smallest nums2 means every other chosen pair has a larger nums2.</p>
    <p>Sweeping from the largest nums2 down, a min-heap keeps the k largest nums1 values seen so far, so the running total is the best sum for that threshold.</p>
  </>} />
}
