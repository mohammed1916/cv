import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'total', label: 'Total', description: 'Split the target into whole copies and a leftover sum.' },
    { id: 'extend', label: 'Extend', description: 'Add the next value of the two-copy array to the window.' },
    { id: 'shrink', label: 'Shrink', description: 'Move the window start forward while the sum is above the leftover.' },
    { id: 'record', label: 'Record', description: 'Keep the shortest window with exactly the leftover sum.' },
    { id: 'done', label: 'Complete', description: 'Add the whole copies back to the shortest window.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with nums (1 to 30 values from 1 to 100) and target, for example {"nums":[1,2,3],"target":5}',
  url: 'https://leetcode.com/problems/minimum-size-subarray-in-infinite-array/',
  complexity: 'O(n) time on the two-copy array. The visualization caps nums at 30 values.',
  question: "In an infinitely repeated array, find the shortest contiguous piece whose sum equals a target, or -1 if none exists.",
  approaches: [
    { name: "Whole copies plus two-copy sliding window", intuition: "Strip full copies of the total, then find the shortest window in the doubled array for the remainder.", time: "O(n)", space: "O(n)" },
    { name: "Prefix sums with map lookup", intuition: "Store prefix sums of the repeated array and look up the needed earlier sum.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Five values, target eleven', input: '{"nums":[4,9,2,6,5],"target":11}' },
    { label: 'Whole copies', input: '{"nums":[3,1],"target":8}' },
    { label: "Target smaller than the only entry", input: "{\"nums\":[7],\"target\":1}" },
    { label: "Equal values sum exactly to target", input: "{\"nums\":[4,4,4],\"target\":12}" },
    { label: "Largest entry and target", input: "{\"nums\":[100],\"target\":5000}" },
    { label: "Long run: 30 entries", input: "{\"nums\":[36,6,36,9,48,30,58,58,7,75,26,58,9,37,45,54,3,2,82,14,40,68,32,42,54,48,5,96,79,91],\"target\":5000}" },
  ],
}

// One recorded frame, drawn by the trace stage and by the edge-case stage.
const renderStep = ({ run, step }) => <>
    <IndexedSequence label="Two copies of nums" length={run.input.nums.length * 2} valueAt={index => run.input.nums[index % run.input.nums.length]}
      active={step.right} roleAt={index => (step.right >= 0 && step.left <= index && index <= step.right ? 'window' : '')} />
    <output aria-label="Window sum">{`Window sum ${step.window} against leftover ${step.rem} (whole copies ${step.full}). Best length: ${step.best ?? 'none'}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStep({ run, step: run.frames.at(-1) }),
}

export default function MinimumSizeInfiniteArray() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderStep} renderReasoning={() => <>
    <p>Every whole copy of nums adds the same total, so the target can be split into full copies and a leftover sum below one copy.</p>
    <p>The leftover is found as the shortest window in two copies, because a window with that sum never needs more than one wrap.</p>
  </>} />
}
