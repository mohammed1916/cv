import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin where the next value is one larger.' },
    { id: 'extend', label: 'Extend', description: 'Keep adding values while the rise and fall alternate by one.' },
    { id: 'stop', label: 'Break', description: 'The pattern fails, so this start is finished.' },
    { id: 'done', label: 'Complete', description: 'Report the longest run.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with nums (JSON)',
  url: 'https://leetcode.com/problems/longest-alternating-subarray/',
  complexity: 'O(n^2) time and O(1) space for this scan. The visualization caps n at 12.',
  question: "Find the length of the longest subarray whose consecutive differences alternate between +1 and -1, starting with +1.",
  approaches: [
    { name: "Extend from each valid start", intuition: "Start only where the first step is +1, then keep extending while the difference flips sign as expected.", time: "O(n^2)", space: "O(1)" },
    { name: "Single pass with a running length", intuition: "Carry the current alternating run forward and reset it whenever the next difference breaks the pattern.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"nums":[2,3,4,3,4]}' },
    { label: 'Example 2', input: '{"nums":[4,5,6]}' },
    { label: 'Smallest: two equal values', input: '{"nums":[5,5]}' },
    { label: 'Equal values', input: '{"nums":[7,7,7,7]}' },
    { label: 'Boundary: alternating 20 and 1', input: '{"nums":[20,1,20,1,20,1,20,1,20,1,20,1]}' },
    { label: 'Long run: 12 values', input: '{"nums":[18,6,12,4,4,2,4,17,16,12,8,9]}' },
  ],
}

const renderVisual = ({ run, step }) => <>
    <IndexedSequence label="nums" length={run.input.nums.length} valueAt={i => run.input.nums[i]} active={step.end}
      roleAt={i => (step.start >= 0 && i >= step.start && i <= step.end ? 'window' : '')} />
    <output aria-label="Best">{`Best so far: ${step.best}`}</output>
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

export default function LongestAlternatingSubarray() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisual} renderReasoning={() => <>
    <p>A run must start with a rise of exactly 1, then alternate between falls and rises of exactly 1.</p>
    <p>Each start is extended while the pattern holds, and the longest length is kept.</p>
  </>} />
}
