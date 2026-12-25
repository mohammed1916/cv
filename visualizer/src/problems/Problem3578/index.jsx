import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Empty prefix', description: 'The empty prefix has one partition.' },
    { id: 'start-of-part', label: 'Valid part', description: 'Add the partitions that end with this part.' },
    { id: 'stop', label: 'Gap too big', description: 'Longer parts to the left are also invalid.' },
    { id: 'done', label: 'Complete', description: 'Report the partitions of the whole array.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with nums (integers from 1 to 20) and k (0 to 20)',
  url: 'https://leetcode.com/problems/count-partitions-with-max-min-difference-at-most-k/',
  complexity: 'O(n^2) time for the direct scan and O(n) space. The visualization caps input at 12 numbers.',
  question: "Count the ways to split an array into contiguous parts where each part has max minus min at most k.",
  approaches: [
    { name: "Scan back from each end", intuition: "Let dp[i] count the valid splits of a prefix, and for each end scan backward while the spread stays within k.", time: "O(n^2)", space: "O(n)" },
    { name: "Sliding window with prefix sums", intuition: "Keep the earliest valid start with monotone deques and sum the dp values inside a moving window.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Five numbers, k six', input: '{"nums":[4,9,2,7,7],"k":6}' },
    { label: 'k = 0', input: '{"nums":[1,2,3,4],"k":0}' },
    { label: 'Single number, k 0', input: '{"nums":[7],"k":0}' },
    { label: 'Equal numbers', input: '{"nums":[5,5,5,5],"k":5}' },
    { label: 'Largest k and numbers', input: '{"nums":[20,1,20,1,20,1,20,1,20,1,20,1],"k":20}' },
    { label: 'Long run: 12 numbers', input: '{"nums":[6,4,2,4,13,13,2,17,15,7,7,10],"k":10}' },
  ],
}

// The problem visual: drawn at each trace frame and, through edgeCases, for each edge case.
const renderStateVisual = ({ run, step }) => <>
  <IndexedSequence label="Numbers" length={run.input.nums.length} valueAt={index => run.input.nums[index]} active={step.j ?? -1} />
  <IndexedSequence label="Partitions of each prefix (index i covers the first i numbers)" length={step.ways.length} valueAt={index => step.ways[index]} active={step.i} />
  <output aria-label="Step">{step.message}</output>
</>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStateVisual({ run, step: run.frames.at(-1) }),
}

export default function PartitionsMaxMin() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderStateVisual} renderReasoning={() => <>
    <p>The last part of a partition of the first i numbers starts at some j, and it is valid only when max minus min is at most k.</p>
    <p>Moving j to the left only widens the part, so the scan can stop at the first invalid start.</p>
  </>} />
}
