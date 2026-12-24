import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  number: 3940,
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with an empty answer.' },
    { id: 'keep', label: 'Keep', description: 'This value has fewer than k kept copies, so keep it.' },
    { id: 'drop', label: 'Drop', description: 'This value already has k kept copies, so skip it.' },
    { id: 'done', label: 'Return', description: 'The kept values form the answer in order.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON: {"nums": [...sorted], "k": k}',
  url: 'https://leetcode.com/problems/limit-occurrences-in-sorted-array/',
  complexity: 'O(n) time and O(n) extra space for the answer, or O(1) extra space when done in place.',
  question: "Given a sorted array and a limit k, keep each value at most k times while preserving order.",
  approaches: [
    { name: "Single pass with a run counter", intuition: "Walk once, keeping a value only while its kept count is below k.", time: "O(n)", space: "O(n) extra, or O(1) in place" },
  ],
  examples: [
    { label: 'Example 1', input: '{"nums":[1,1,1,2,2,3],"k":2}' },
    { label: 'Example 2', input: '{"nums":[1,2,3],"k":1}' },
    { label: 'Single value', input: '{"nums":[4],"k":1}' },
    { label: 'Equal values', input: '{"nums":[2,2,2,2],"k":3}' },
    { label: 'Full range, k at the end', input: '{"nums":[1,2,3,4,5,6,7,8,9,10],"k":10}' },
    { label: 'Long run: 10 values', input: '{"nums":[1,1,2,4,4,4,6,7,9,10],"k":5}' },
  ],
}

const renderTrace = ({ run, step }) => <>
    <IndexedSequence label="Input (sorted)" length={run.input.nums.length} valueAt={j => run.input.nums[j]} active={step.index} />
    <IndexedSequence label="Answer so far" length={step.answer.length} valueAt={j => step.answer[j]} active={step.answer.length - 1} />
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

export default function LimitOccurrences() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderTrace} renderReasoning={() => <>
    <p>Equal values are adjacent in a sorted array, so each value's copies arrive together and the first k are the ones to keep.</p>
    <p>Counting how many copies of the current value were kept is enough to decide each step.</p>
  </>} />
}
