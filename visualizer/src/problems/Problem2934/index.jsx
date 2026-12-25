import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'start', label: 'Choices', description: 'There are two choices for the last index.' },
    { id: 'choice', label: 'Check', description: 'Charge one swap for each index that needs its pair flipped.' },
    { id: 'done', label: 'Complete', description: 'Report the cheapest valid choice.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with nums1 and nums2 of equal length (values 1 to 9)',
  url: 'https://leetcode.com/problems/minimum-operations-to-maximize-last-elements-in-arrays/',
  complexity: 'O(n) time. The visualization caps the arrays at eight entries.',
  question: "Find the minimum number of swaps between two arrays so that each array's last element is its maximum.",
  approaches: [
    { name: "Try both final orientations", intuition: "Try keeping the last elements in place and swapping them, count forced swaps at each index, and keep the cheaper valid option.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Four pairs, mixed order', input: '{"nums1":[7,2,9,4],"nums2":[3,8,5,6]}' },
    { label: 'Example 2', input: '{"nums1":[1,9],"nums2":[9,2]}' },
    { label: 'One pair', input: '{"nums1":[3],"nums2":[3]}' },
    { label: 'Equal pairs', input: '{"nums1":[2,2],"nums2":[2,2]}' },
    { label: 'Extreme values', input: '{"nums1":[9,9,9,9,9,9,9,9],"nums2":[1,1,1,1,1,1,1,1]}' },
    { label: 'Long run: 8 pairs', input: '{"nums1":[3,1,7,3,3,4,1,6],"nums2":[9,7,8,1,7,3,1,9]}' },
  ],
}

// Visual for one run frame; the page and the edge-case panel draw with it.
const renderStep = ({ run, step }) => <>
    <IndexedSequence label="nums1" length={run.input.nums1.length} valueAt={index => run.input.nums1[index]} active={-1} />
    <IndexedSequence label="nums2" length={run.input.nums2.length} valueAt={index => run.input.nums2[index]} active={-1} />
    <output aria-label="Choice">{`Choice: ${step.choice ?? 'pending'}, cost: ${step.cost ?? '-'}, answer so far: ${step.answer ?? '-'}`}</output>
  </>

// Only cases whose inputExample parses with this folder's parseInput become edge cases.
const usableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const edgeCases = usableCases.length ? {
  requirements: usableCases.filter(item => item.origin === 'requirements'),
  strategy: usableCases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags.filter(tag => usableCases.some(item => item.tag === tag)),
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStep({ run, step: run.frames.at(-1) }),
} : undefined

export default function MaximizeLastElements() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderStep} edgeCases={edgeCases} renderReasoning={() => <>
    <p>Only the last index has a fixed goal, so two cases are tried: the last pair stays, or it is swapped once.</p>
    <p>For every earlier index, keeping the pair costs nothing if both values fit under the final last values; otherwise a swap costs one, and if neither works the choice is impossible.</p>
  </>} />
}
