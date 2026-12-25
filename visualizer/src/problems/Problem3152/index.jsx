import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Start the count of same-parity neighbours at zero.' },
    { id: 'count', label: 'Count pairs', description: 'Mark each adjacent pair that shares a parity.' },
    { id: 'query', label: 'Queries', description: 'Compare two prefix counts for each query.' },
    { id: 'done', label: 'Complete', description: 'Report every answer.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'An object with nums (1 to 12 integers from 1 to 10) and queries ([from, to] pairs)',
  url: 'https://leetcode.com/problems/special-array-ii/',
  complexity: 'O(n + q) time after the prefix pass. The visualization caps input at 12 numbers and 6 queries.',
  question: "Answer queries asking whether a range of an array has no neighbouring pair with the same parity.",
  approaches: [
    { name: "Prefix count of bad pairs", intuition: "Count the bad neighbouring pairs in a prefix table, so each query is a difference of two counts.", time: "O(n + q)", space: "O(n)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"nums":[4,3,1,6],"queries":[[0,2],[2,3],[0,3]]}' },
    { label: 'Single', input: '{"nums":[2,2],"queries":[[1,1]]}' },
    { label: "Single element", input: "{\"nums\":[7],\"queries\":[[0,0]]}" },
    { label: "Whole range and inner block", input: "{\"nums\":[1,10,1,10,5,5,2,2,9,3,7,8],\"queries\":[[0,11],[4,7]]}" },
    { label: "Long run: 12 numbers, six queries", input: "{\"nums\":[4,9,2,7,1,8,3,10,5,6,2,9],\"queries\":[[0,11],[3,5],[6,6],[2,9],[1,4],[0,3]]}" },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="nums" length={run.input.nums.length} valueAt={index => run.input.nums[index]} active={step.index}
      roleAt={index => step.range && index >= step.range[0] && index <= step.range[1] ? 'in query' : ''} />
    <output aria-label="Prefix counts">{`Same-parity pairs up to each index: ${step.bad.join(', ')}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function SpecialArrayII() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>A range is special when no adjacent pair inside it shares a parity, so counting the bad pairs turns every query into a comparison of two prefix counts.</p>
    <p>The count for a range is the difference of the prefix counts at its ends, so each query costs constant time.</p>
  </>} />
}
