import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with zero.' },
    { id: 'nums1', label: 'nums1 values', description: 'Decide whether nums1 values survive, by the length of nums2.' },
    { id: 'nums2', label: 'nums2 values', description: 'Decide whether nums2 values survive, by the length of nums1.' },
    { id: 'done', label: 'Complete', description: 'Report the xor of all pairings.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with nums1 and nums2, for example {"nums1":[2,1,3],"nums2":[10,2,5,0]}',
  url: 'https://leetcode.com/problems/bitwise-xor-of-all-pairings/',
  complexity: 'O(n + m) time and O(1) extra space.',
  question: "Find the bitwise XOR of all pairings, where each element of one array is paired with each element of the other.",
  approaches: [
    { name: "Parity of lengths", intuition: "Each element of one array appears once per element of the other, so only the parity of the lengths matters.", time: "O(n + m)", space: "O(1)" },
  ],
  examples: [
    { label: 'Odd nums2', input: '{"nums1":[4,1,2,7],"nums2":[3,8,5]}' },
    { label: 'Two by two', input: '{"nums1":[6,1],"nums2":[2,9]}' },
    { label: 'Single pair', input: '{"nums1":[7],"nums2":[9]}' },
    { label: 'Equal values', input: '{"nums1":[5,5],"nums2":[5,5]}' },
    { label: 'Largest values', input: '{"nums1":[15,15,15,15,15,15],"nums2":[0,0,0,0,0,0]}' },
    { label: 'Long run: 6 by 6', input: '{"nums1":[2,10,8,11,14,11],"nums2":[10,13,1,3,9,13]}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="nums1" length={run.input.nums1.length} valueAt={i => run.input.nums1[i]} roleAt={() => (step.phase === 'nums1' ? 'counted' : '')} />
    <IndexedSequence label="nums2" length={run.input.nums2.length} valueAt={i => run.input.nums2[i]} roleAt={() => (step.phase === 'nums2' ? 'counted' : '')} />
    <output aria-label="Result">{`Running xor: ${step.result}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function PairingXor() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Each nums1 value is paired with every nums2 value, so it appears nums2.length times in the pairs. Equal copies cancel, so it survives only when nums2.length is odd.</p>
    <p>The same argument gives the nums2 values a survival test based on nums1.length.</p>
  </>} />
}
