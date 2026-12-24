import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'sort', label: 'Sort', description: 'Line both arrays up in order.' },
    { id: 'candidate', label: 'Candidate', description: 'Pick which nums2 value is the appended copy.' },
    { id: 'done', label: 'Result', description: 'Keep the cheapest candidate.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with nums1 and nums2 (nums2 has one more value)',
  url: 'https://leetcode.com/problems/minimum-operations-to-transform-array/description/',
  complexity: 'O(n^2) for the visualization; sorting plus prefix sums would make it O(n log n).',
  question: "Find the fewest operations that transform one array into another.",
  approaches: [
    { name: "Sort and prefix sums", intuition: "Sort the values and use prefix sums to evaluate candidate targets.", time: "O(n log n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Example', input: '{"nums1":[4,9],"nums2":[1,6,12]}' },
    { label: 'Single value', input: '{"nums1":[5],"nums2":[5,5]}' },
    { label: 'Single value', input: '{"nums1":[1],"nums2":[1,1]}' },
    { label: 'Extreme values', input: '{"nums1":[-100],"nums2":[100,-100]}' },
    { label: 'Equal values', input: '{"nums1":[3,3],"nums2":[3,3,3]}' },
    { label: 'Long run: 8 values', input: '{"nums1":[-35,24,-67,-90,-54,36,-31,34],"nums2":[9,-29,27,26,79,74,-72,-10,-69]}' },
  ],
}

const renderVisual = ({ run, step }) => <>
    <IndexedSequence label="nums2 sorted" length={run.input.nums2.length} valueAt={i => [...run.input.nums2].sort((x, y) => x - y)[i]}
      active={step.target >= 0 ? step.target : -1} roleAt={i => (i === step.target ? 'appended' : '')} />
    <output aria-label="Operation total">{`best so far: ${step.best ?? 'none'}`}</output>
  </>

const renderReasoning = () => <>
    <p>Only one append is needed, and it copies a value already in nums1. Every other nums2 value is matched to a nums1 value by a single increase or decrease run.</p>
    <p>Sorting both arrays makes the cheapest pairing the one that matches neighbours in order.</p>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function MinimumOperationsToTransformArray() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderVisual} renderReasoning={renderReasoning} edgeCases={edgeCases} />
}
