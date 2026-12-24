import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import { template } from './templates'
import OverviewVisual from './OverviewVisual'

const definition = {
  number: 3925,
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with an empty answer.' },
    { id: 'copy', label: 'Copy', description: 'Copy nums in order into the first half.' },
    { id: 'reverse', label: 'Reverse', description: 'Append nums from last to first.' },
    { id: 'done', label: 'Return', description: 'The answer has twice the length.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON: {"nums": [...]}',
  url: 'https://leetcode.com/problems/concatenate-array-with-reverse/',
  complexity: 'O(n) time for the output of length 2n.',
  question: "Given an array, return it followed by a copy of itself in reverse order.",
  approaches: [
    { name: "Copy then reverse append", intuition: "Copy the values in order, then append them again from last to first.", time: "O(n)", space: "O(n) for the output" },
  ],
  examples: [
    { label: 'Example 1', input: '{"nums":[1,2,3]}' },
    { label: 'Example 2', input: '{"nums":[1]}' },
    { label: 'Single value', input: '{"nums":[7]}' },
    { label: 'Equal values', input: '{"nums":[5,5,5]}' },
    { label: 'Extreme values', input: '{"nums":[100,1,100,1,50,100,1,2]}' },
    { label: 'Long run: 8 values', input: '{"nums":[93,45,40,17,75,54,59,94]}' },
  ],
}

const renderTrace = ({ run, step }) => <>
    <IndexedSequence label="nums" length={run.input.nums.length} valueAt={j => run.input.nums[j]} active={step.index} />
    <IndexedSequence label="Answer so far" length={step.ans.length} valueAt={j => step.ans[j]} active={step.ans.length - 1} />
    <output aria-label="Step message">{step.message}</output>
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

export default function ConcatenateWithReverse() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} template={template} edgeCases={edgeCases} renderVisual={renderTrace} renderReasoning={() => <>
    <p>The first n answers copy nums, and the next n answers read nums backward.</p>
    <p>A single pass for the copy and a single pass backward for the reverse build the whole answer in linear time.</p>
  </>} />
}
