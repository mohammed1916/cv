import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import Problem3865View from './Problem3865View'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import { template } from './templates'
import IndexedSequence from '../../components/shared/IndexedSequence'
import OverviewVisual from './OverviewVisual'

const definition = {
  number: 3865,
  phases: [
    { id: 'start', label: 'Setup', description: 'Work out the block size and copy the array.' },
    { id: 'block', label: 'Block', description: 'Choose the next block.' },
    { id: 'compare', label: 'Pair', description: 'Pick the outer pair of the block.' },
    { id: 'swap', label: 'Swap', description: 'Exchange the pair.' },
    { id: 'blockDone', label: 'Block done', description: 'This block is reversed.' },
    { id: 'done', label: 'Result', description: 'Return the rearranged array.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with nums and k (k must divide the length)',
  url: 'https://leetcode.com/problems/reverse-k-subarrays/',
  complexity: 'O(n) time and O(n) space for the result copy. Each element moves at most once. The visualization caps the array at 16 values.',
  question: "Split an array into k equal blocks and reverse each block in place.",
  approaches: [
    { name: "Reverse each block", intuition: "Split the array into equal blocks and reverse each one.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Two blocks', input: '{"nums":[1,2,3,4,5,6,7,8],"k":2}' },
    { label: 'Three blocks', input: '{"nums":[5,-1,0,3,9,9],"k":3}' },
    { label: 'Single block', input: '{"nums":[4],"k":1}' },
    { label: 'Equal values', input: '{"nums":[2,2,2,2],"k":2}' },
    { label: 'Extreme values, one block', input: '{"nums":[-9,9,-9,9,-9,9,-9,9,-9,9,-9,9,-9,9,-9,9],"k":16}' },
    { label: 'Long run: 16 values', input: '{"nums":[3,2,1,-5,-7,-6,4,6,-8,-4,9,2,-1,-7,1,-6],"k":4}' },
  ],
}

const renderTrace = ({ run, step }) => <><IndexedSequence label="nums" length={run.input.nums.length} valueAt={i => run.input.nums[i]} roleAt={i => i === step.lo ? 'l' : i === step.hi ? 'r' : ''} /><Problem3865View run={run} step={step} /></>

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

export default function Problem3865Visualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} template={template} edgeCases={edgeCases} renderVisual={renderTrace} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>Blocks never overlap, so each block is reversed on its own with two indices walking inward.</p>
  </>} />
}
