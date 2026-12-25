import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Each array keeps half of its entries.' },
    { id: 'classify', label: 'Classify', description: 'Split the values into only-in-one and shared.' },
    { id: 'exclusive', label: 'Exclusive', description: 'Keep values that only one array has.' },
    { id: 'shared', label: 'Shared', description: 'Fill the spare slots with shared values.' },
    { id: 'done', label: 'Complete', description: 'Report the largest set size.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with nums1 and nums2, equal even lengths from 2 to 10 (JSON)',
  url: 'https://leetcode.com/problems/maximum-size-of-a-set-after-removals/',
  complexity: 'O(n) time with hash sets. The visualization caps each array at 10 values.',
  question: "Find the largest set size after removing half of each array, keeping distinct values.",
  approaches: [
    { name: "Greedy distinct counts", intuition: "Count values unique to each array and shared values, then keep as many distinct values as the halves allow.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Four pairs, small values', input: '{"nums1":[4,1,7,2],"nums2":[1,5,2,3]}' },
    { label: 'Six pairs, mixed order', input: '{"nums1":[9,8,1,2,3,3],"nums2":[1,4,6,7,9,2]}' },
    { label: "Smallest pair", input: '{"nums1":[1,1],"nums2":[1,1]}' },
    { label: "Equal arrays", input: '{"nums1":[9,9,9,9],"nums2":[9,9,9,9]}' },
    { label: "Swapped halves tie", input: '{"nums1":[2,2,1,1],"nums2":[1,1,2,2]}' },
    { label: "Long run: length 10", input: '{"nums1":[9,6,7,3,3,1,9,2,9,7],"nums2":[4,9,8,5,6,6,1,8,8,2]}' },
  ],
}

// Visual for one run frame; the page and the edge-case panel draw with it.
const renderStep = ({ run, step }) => {
    const { nums1, nums2 } = run.input
    const set1 = new Set(nums1)
    const set2 = new Set(nums2)
    return <>
      <IndexedSequence label="nums1" length={nums1.length} valueAt={i => nums1[i]}
        roleAt={i => (set2.has(nums1[i]) ? 'shared' : 'only in nums1')} />
      <IndexedSequence label="nums2" length={nums2.length} valueAt={i => nums2[i]}
        roleAt={i => (set1.has(nums2[i]) ? 'shared' : 'only in nums2')} />
      <output aria-label="Kept so far">{`Kept: ${step.keep1} from nums1-only, ${step.keep2} from nums2-only, ${step.sharedKept} shared; set size ${step.result}`}</output>
    </>
  }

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

export default function SetAfterRemovals() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderStep} edgeCases={edgeCases} renderReasoning={() => <>
    <p>Values that only one array contains can only be kept through that array, so they are kept first, up to half of each array.</p>
    <p>Shared values can be kept through either array, so they fill whatever slots remain.</p>
  </>} />
}
