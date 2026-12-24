import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  number: 3878,
  phases: [
    { id: 'window', label: 'Windows', description: 'Extend the window to the right and update the OR.' },
    { id: 'done', label: 'Result', description: 'Report the number of good subarrays.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with nums, a list of integers from 0 to 15',
  url: 'https://leetcode.com/problems/count-good-subarrays/',
  complexity: 'This visual tries every subarray: O(n^2) windows with an O(n) membership check. The visual caps nums at 12 values.',
  question: "Count the subarrays whose bitwise OR equals one of the values inside them.",
  approaches: [
    { name: "Try every subarray", intuition: "Check each subarray's OR against its own elements.", time: "O(n^2) windows with an O(n) check", space: "O(n)" },
  ],
  examples: [
    { label: 'Example', input: '{"nums":[5,1,4]}' },
    { label: 'Repeats', input: '{"nums":[2,2,6]}' },
    { label: 'Single zero', input: '{"nums":[0]}' },
    { label: 'Single maximum', input: '{"nums":[15]}' },
    { label: 'Equal values', input: '{"nums":[4,4,4,4]}' },
    { label: 'Long run: 12 values', input: '{"nums":[10,5,0,15,15,1,3,13,13,13,13,7]}' },
  ],
}

const renderTrace = ({ run, step }) => <>
    <IndexedSequence label="nums" length={run.input.nums.length} valueAt={i => run.input.nums[i]} active={-1}
      roleAt={i => (step.left < 0 ? '' : i === step.left && i === step.right ? 'l = r' : i === step.left ? 'l' : i === step.right ? 'r' : i > step.left && i < step.right ? 'window' : '')} />
    <output aria-label="Window status">{step.running === null ? `Count ${step.count}` : `Window [${step.left}..${step.right}] OR ${step.running}, count ${step.count}, ${step.good ? 'good' : 'not good'}`}</output>
  </>

// Edge cases: only cases whose inputExample parses with this folder's parseInput are shown.
const parses = item => {
  try { parseInput(item.inputExample); return true } catch { return false }
}
const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements' && parses(item)),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy' && parses(item)),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (_item, run) => renderTrace({ run, step: run.frames.at(-1) }),
}

export default function CountGoodSubarrays() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderTrace} renderReasoning={() => <>
    <p>A subarray is good when its OR is one of its own elements. The OR only gains bits as the window grows, so every window is checked against its current OR.</p>
    <p>Each window is checked directly here, which keeps the logic easy to follow on small inputs.</p>
  </>} />
}
