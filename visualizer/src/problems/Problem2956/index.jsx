import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import HashMapView from '../../components/shared/HashMapView'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'start', label: 'Sets', description: 'Prepare a set for each array.' },
    { id: 'first', label: 'nums1 entries', description: 'Check each nums1 entry against nums2.' },
    { id: 'second', label: 'nums2 entries', description: 'Check each nums2 entry against nums1.' },
    { id: 'done', label: 'Answer', description: 'Return both counts.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Two arrays as JSON: {"nums1": [...], "nums2": [...]}',
  url: 'https://leetcode.com/problems/find-common-elements-between-two-arrays/',
  complexity: 'O(n + m) time and O(n + m) space with two sets. The visualization caps each array at 20 numbers.',
  question: "For two arrays, count the elements of each array that also appear in the other array.",
  approaches: [
    { name: "Hash sets", intuition: "Build a set from each array and count the elements of one array that are in the other set.", time: "O(n + m)", space: "O(n + m)" },
    { name: "Sort and two pointers", intuition: "Sort both arrays and walk them together to find shared values.", time: "O((n + m) log(n + m))", space: "O(1) extra" },
  ],
  examples: [
    { label: 'Four and five values', input: '{"nums1":[6,2,6,1],"nums2":[4,4,7,9,2]}' },
    { label: 'Repeated values in both lists', input: '{"nums1":[8,8,3],"nums2":[5,12,5,1]}' },
    { label: 'Nothing shared', input: '{"nums1":[4],"nums2":[9]}' },
    { label: 'Equal lists', input: '{"nums1":[7,7],"nums2":[7,7]}' },
    { label: 'Extreme values', input: '{"nums1":[50,1,50,1,50,1,50,1,50,1,50,1,50,1,50,1,50,1,50,1],"nums2":[1,50,1,50,1,50,1,50,1,50,1,50,1,50,1,50,1,50,1,50]}' },
    { label: 'Long run: 20 values each', input: '{"nums1":[39,1,33,18,44,49,26,20,28,49,9,16,49,1,12,21,22,32,29,27],"nums2":[36,8,44,13,26,33,30,31,6,48,22,10,30,8,7,41,24,32,10,11]}' },
  ],
}

// Visual for one run frame; the page and the edge-case panel draw with it.
const renderStep = ({ run, step }) => <>
    <IndexedSequence label="nums1" length={run.input.nums1.length} valueAt={i => run.input.nums1[i]} active={step.side === 'nums1' ? step.index : -1} />
    <IndexedSequence label="nums2" length={run.input.nums2.length} valueAt={i => run.input.nums2[i]} active={step.side === 'nums2' ? step.index : -1} />
    <HashMapView maps={step.maps} ops={step.ops} />
    <output aria-label="Counts so far">{step.result ? `Counts: [${step.result.map(v => (v === null ? '…' : v)).join(', ')}]` : 'Counts not ready yet'}</output>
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

export default function CommonElementCounts() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderStep} edgeCases={edgeCases} renderReasoning={() => <>
    <p>Each array is turned into a set, so “is this value in the other array?” is a single lookup.</p>
    <p>The two answers count entries, not distinct values, so a repeated entry counts every time it appears.</p>
  </>} />
}
