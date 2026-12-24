import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Last value', description: 'Start with the last value as the current block.' },
    { id: 'scan', label: 'Scan left', description: 'Merge a value into the block on its right, or start a new block.' },
    { id: 'done', label: 'Complete', description: 'Report the largest block value seen.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with an integer array nums (values 1 to 1000)',
  url: 'https://leetcode.com/problems/largest-element-in-an-array-after-merge-operations/',
  complexity: 'O(n) time and O(1) extra space. The visualization caps the array at twenty values.',
  question: "Repeatedly merge each element into a larger neighbour on its right, and return the largest value that can be formed.",
  approaches: [
    { name: "Right-to-left greedy merge", intuition: "Scan from the end keeping a running sum; merge an element into it whenever it is not larger.", time: "O(n)", space: "O(1)" },
    { name: "Stack of merged values", intuition: "Keep merged blocks on a stack and combine them as the rule allows.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"nums":[2,3,7,9,3]}' },
    { label: 'Example 2', input: '{"nums":[5,3,3]}' },
    { label: 'Single value', input: '{"nums":[1]}' },
    { label: 'Equal values', input: '{"nums":[7,7,7,7]}' },
    { label: 'Boundary: 20 values alternating 1000 and 1', input: '{"nums":[1000,1,1000,1,1000,1,1000,1,1000,1,1000,1,1000,1,1000,1,1000,1,1000,1]}' },
    { label: 'Long run: 20 values', input: '{"nums":[493,777,222,812,643,2,911,958,33,429,356,601,960,186,65,859,367,723,598,553]}' },
  ],
}

const renderVisual = ({ run, step }) => <>
    <IndexedSequence label="Values" length={run.input.nums.length} valueAt={index => run.input.nums[index]} active={step.index} roleAt={index => (step.index >= 0 && index > step.index && step.merged ? 'merged' : '')} />
    <output aria-label="Block">{`Current block: ${step.current}, best: ${step.best}`}</output>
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

export default function LargestAfterMerge() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisual} renderReasoning={() => <>
    <p>A value can merge into its right neighbour only when it is no larger, and merging only grows the right side.</p>
    <p>Scanning from the right tracks the largest block that can be built ending at each position, and the answer is the largest block seen.</p>
  </>} />
}
