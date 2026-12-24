import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Empty window and deques.' },
    { id: 'extend', label: 'Extend', description: 'Add the right end and shrink until the window is continuous.' },
    { id: 'done', label: 'Complete', description: 'Report the total count.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Integers as JSON array (1 to 10, up to 12 values)',
  url: 'https://leetcode.com/problems/continuous-subarrays/',
  complexity: 'O(n) time with two monotonic deques, O(n) space.',
  question: "Count the subarrays in which the largest and smallest values differ by at most 2.",
  approaches: [
    { name: "Two pointers with monotonic deques", intuition: "Track the running maximum and minimum of the window with deques, and shrink from the left only while the spread exceeds 2.", time: "O(n)", space: "O(n)" },
    { name: "Brute force over all subarrays", intuition: "Try every start and extend the end while tracking min and max; simple but quadratic.", time: "O(n^2)", space: "O(1)" },
  ],
  examples: [
    { label: 'Six mixed values', input: '[4,7,2,9,10,1]' },
    { label: 'Ascending', input: '[1,2,3]' },
    { label: 'Single value', input: '[1]' },
    { label: 'Equal values', input: '[4,4,4,4]' },
    { label: 'Boundary: all 10s', input: '[10,10,10,10,10,10,10,10,10,10,10,10]' },
    { label: 'Long run: 12 values', input: '[1,7,5,9,8,3,6,6,6,3,6,5]' },
  ],
}

const renderVisual = ({ run, step }) => {
    const { left } = step
    return <>
      <IndexedSequence label="nums (window marked)" length={run.input.length} active={step.right ?? -1}
        valueAt={i => run.input[i]} roleAt={i => (step.right !== null && i >= left && i <= step.right ? 'window' : '')} />
      <output aria-label="Deques">{`Max queue [${step.maxQ.join(', ')}], min queue [${step.minQ.join(', ')}]`}</output>
      <p>{`Total continuous subarrays: ${step.total}`}</p>
      <p>{step.message}</p>
    </>
  }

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

export default function ContinuousSubarrays() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisual} renderReasoning={() => <>
    <p>The largest and smallest values of a window are the fronts of two monotonic deques, so the test costs O(1) per check.</p>
    <p>Every window ending at the current index that starts at or after left is continuous, which adds right minus left plus 1 subarrays.</p>
  </>} />
}
