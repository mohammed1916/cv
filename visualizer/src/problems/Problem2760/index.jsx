import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Set the best length to zero.' },
    { id: 'skip', label: 'Skip', description: 'Odd values and values above the threshold cannot start a run.' },
    { id: 'begin', label: 'Begin run', description: 'An even value under the threshold starts a run.' },
    { id: 'extend', label: 'Extend', description: 'Add the next value while parity alternates and it stays under the threshold.' },
    { id: 'record', label: 'Record', description: 'Keep the longest run seen so far.' },
    { id: 'done', label: 'Complete', description: 'Report the longest run.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with nums and threshold',
  url: 'https://leetcode.com/problems/longest-even-odd-subarray-with-threshold/',
  complexity: 'O(n) time and O(1) extra space. The visualization caps input at 12 values.',
  question: "Given an array of integers and a threshold, find the longest subarray that alternates between even and odd, with every value at most the threshold.",
  approaches: [
    { name: "Sliding window", intuition: "Extend the subarray while it alternates parity and stays under the threshold, restarting otherwise.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Split at a value above threshold', input: '{"nums":[2,5,4,9,6,3],"threshold":6}' },
    { label: 'Only odd values: no run', input: '{"nums":[1,3,5,7,9],"threshold":9}' },
    { label: 'Single element', input: '{"nums":[7],"threshold":7}' },
    { label: 'Equal values', input: '{"nums":[4,4,4],"threshold":4}' },
    { label: 'Boundary: alternating 10 and 1 at threshold 10', input: '{"nums":[10,1,10,1,10,1,10,1,10,1,10,1],"threshold":10}' },
    { label: 'Long run: 12 values', input: '{"nums":[2,7,3,4,8,2,5,2,3,2,2,7],"threshold":5}' },
  ],
}

const renderVisual = ({ run, step }) => <>
    <IndexedSequence label="Values" length={run.input.nums.length} valueAt={i => run.input.nums[i]} active={step.end}
      roleAt={i => (i >= step.start && i <= step.end ? 'run' : '')} />
    <output aria-label="Run">{`Threshold ${run.input.threshold}. Run ${step.start} to ${step.end}, best ${step.best}`}</output>
  </>

// Edge cases: only the cases whose input parses with this problem's parser are shown.
const parsesInput = text => { try { definition.parse(text); return true } catch { return false } }
const edgeCaseList = edgeCaseData.cases.filter(item => parsesInput(item.inputExample))
const edgeCases = {
  requirements: edgeCaseList.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseList.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => definition.build(definition.parse(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function LongestEvenOddSubarray() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisual} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>Every candidate run starts at an even value, so each start is checked once and the run extends while the parity alternates.</p>
  </>} />
}
