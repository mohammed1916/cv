import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Build', description: 'Build the segment tree of ones over nums1.' },
    { id: 'flip', label: 'Flip', description: 'Flip a range of nums1 with a lazy tag.' },
    { id: 'add', label: 'Add', description: 'Add p times the ones count to the sum.' },
    { id: 'query', label: 'Sum', description: 'Report the current sum of nums2.' },
    { id: 'done', label: 'Complete', description: 'Report every sum query answer.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with nums1, nums2 and queries',
  url: 'https://leetcode.com/problems/handling-sum-queries-after-update/',
  complexity: 'O((n + q) log n) time. The visualization caps nums1 at 10 values and queries at 8.',
  question: "Process queries that flip bits of one array over a range, add to a running total, or report the sum.",
  approaches: [
    { name: "Segment tree with lazy flips", intuition: "Store counts of ones in a segment tree and flip whole ranges lazily.", time: "O((n + q) log n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Five bits, mixed updates', input: '{"nums1":[0,1,1,0,1],"nums2":[2,0,3,1,4],"queries":[[1,0,4],[3,0,0],[2,3,0],[3,0,0]]}' },
    { label: 'Two flips', input: '{"nums1":[0,0],"nums2":[1,0],"queries":[[1,0,1],[2,2,0],[3,0,0],[1,0,0],[2,1,0],[3,0,0]]}' },
    { label: 'Single sum query', input: '{"nums1":[0],"nums2":[0],"queries":[[3,0,0]]}' },
    { label: 'Flip and sum on equal lengths', input: '{"nums1":[1,1],"nums2":[2,2],"queries":[[1,0,1],[3,0,0]]}' },
    { label: 'Ten entries, every query type', input: '{"nums1":[1,0,1,0,1,0,1,0,1,0],"nums2":[5,5,5,5,5,5,5,5,5,5],"queries":[[1,0,9],[2,5,0],[3,0,0],[1,3,3],[2,0,0],[3,0,0]]}' },
    { label: 'Long run: ten entries, eight queries', input: '{"nums1":[0,0,0,1,1,0,0,1,0,0],"nums2":[4,2,5,1,0,5,2,5,2,2],"queries":[[3,0,0],[3,0,0],[1,6,7],[1,1,1],[2,1,0],[1,6,7],[3,0,0],[1,2,8]]}' },
  ],
}

const renderVisualStep = ({ step }) => <>
    <IndexedSequence label="nums1 bits" length={step.bits.length} valueAt={index => step.bits[index]} />
    <output aria-label="Ones and sum">{`Ones in nums1: ${step.ones} · Sum of nums2: ${step.sum}`}</output>
    <output aria-label="Answers">{`Answers so far: [${step.answers.join(', ')}]`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function HandlingSumQueries() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>A flip changes every bit in its range, so each node keeps its ones count and a flag saying its children still need flipping.</p>
    <p>An add query needs only the number of ones in nums1, because each one adds p to the matching nums2 entry.</p>
  </>} />
}
