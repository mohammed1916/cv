import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with no best length.' },
    { id: 'group', label: 'Group', description: 'Take the positions of one value.' },
    { id: 'shrink', label: 'Shrink', description: 'Move the left position forward while the deleted gaps cost more than k.' },
    { id: 'record', label: 'Record', description: 'Keep the largest count of this value that fits.' },
    { id: 'done', label: 'Complete', description: 'Report the longest equal subarray.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with nums and k',
  url: 'https://leetcode.com/problems/find-the-longest-equal-subarray/',
  complexity: 'O(n) time after grouping positions, with two pointers per value. The visualization caps input at 12 values.',
  question: "Find the longest subarray where, after deleting at most k elements, all remaining values are equal.",
  approaches: [
    { name: "Two pointers per value", intuition: "For each value, slide a window across its positions while the gaps removed stay within k.", time: "O(n)", space: "O(n)" },
    { name: "Sliding window over the whole array", intuition: "Keep a window and count the most frequent value inside it.", time: "O(n) expected with counts", space: "O(n)" },
  ],
  examples: [
    { label: 'Ten values, k of two', input: '{"nums":[1,3,3,2,4,1,3,3,4,2],"k":2}' },
    { label: 'k of zero, repeated runs', input: '{"nums":[4,4,4,4,1,1,2],"k":0}' },
    { label: "Single value", input: "{\"nums\":[2],\"k\":0}" },
    { label: "Equal values", input: "{\"nums\":[4,4,4,4],\"k\":5}" },
    { label: "Zero removals", input: "{\"nums\":[1,2,3,4],\"k\":0}" },
    { label: "Long run: 12 seeded values", input: "{\"nums\":[1,2,3,4,1,2,3,4,1,2,3,4],\"k\":5}" },
  ],
}

// One recorded frame, drawn by the trace stage and by the edge-case stage.
const renderStep = ({ run, step }) => <>
    <IndexedSequence label="Values" length={run.input.nums.length} valueAt={i => run.input.nums[i]} active={step.to}
      roleAt={i => (i >= step.from && i <= step.to ? 'window' : (step.value !== null && run.input.nums[i] === step.value ? 'match' : ''))} />
    <output aria-label="Window">{`Value ${step.value ?? 'none'}, window ${step.from} to ${step.to}, best ${step.best}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStep({ run, step: run.frames.at(-1) }),
}

export default function LongestEqualSubarray() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderStep} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>Within one value, the window from its left position to its right position needs one deletion for every element that is not that value.</p>
  </>} />
}
