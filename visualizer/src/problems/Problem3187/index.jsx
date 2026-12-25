import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import FenwickView from '../../components/shared/FenwickView'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Mark peaks', description: 'Store a peak flag at each position in the Fenwick tree.' },
    { id: 'count', label: 'Count range', description: 'Subtract two prefix sums to count peaks strictly inside.' },
    { id: 'update', label: 'Update value', description: 'Re-check the three positions around the change.' },
    { id: 'done', label: 'Complete', description: 'Report the answers in order.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON {"nums": [...], "queries": [[1, l, r] or [2, index, value], ...]}',
  url: 'https://leetcode.com/problems/peaks-in-array/',
  complexity: 'O(log n) per query with the Fenwick tree and O(1) peak rechecks per update. The visualization caps input at 12 values.',
  question: "Answer peak queries on an array where updates change values and a range query counts peaks inside the range.",
  approaches: [
    { name: "Fenwick tree of peak marks", intuition: "A peak changes only near an update, so three positions are rechecked, and range counts come from a Fenwick tree.", time: "O(log n) per query", space: "O(n)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"nums":[3,1,4,2,5],"queries":[[2,2,4],[1,0,2],[1,0,4]]}' },
    { label: 'Example 2', input: '{"nums":[4,1,4,2,1,5],"queries":[[2,2,4],[1,0,2],[1,0,5]]}' },
    { label: "Shortest allowed array", input: "{\"nums\":[5,5,5],\"queries\":[[1,0,2]]}" },
    { label: "Update creates a tie", input: "{\"nums\":[2,9,2,9,2],\"queries\":[[2,1,2],[1,0,4]]}" },
    { label: "Long run: twelve numbers, eight queries", input: "{\"nums\":[7,3,12,5,9,1,15,4,11,6,2,8],\"queries\":[[1,0,11],[2,5,14],[1,2,9],[2,0,20],[1,0,11],[2,11,1],[1,4,7],[1,1,3]]}" },
  ],
}

const renderVisualStep = ({ step }) => <>
    <IndexedSequence label="nums (peaks marked)" length={step.arr.length} active={step.query ? step.query[1] : -1}
      valueAt={i => step.arr[i]} roleAt={i => (step.flags[i] ? 'peak' : '')} />
    <FenwickView title="Peak marks by position" tree={step.tree} ops={step.ops} />
    <output aria-label="Answers">{`Answers: [${step.answers.join(', ')}]`}</output>
    <p>{step.message}</p>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function PeaksInArray() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>A peak can only change when its value or a neighbour's value changes, so an update re-checks three positions.</p>
    <p>A range count is the sum of peak marks strictly between the bounds, which a Fenwick tree answers as a prefix difference.</p>
  </>} />
}
