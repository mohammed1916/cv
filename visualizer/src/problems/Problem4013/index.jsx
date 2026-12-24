import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'The empty prefix has score 0.' },
    { id: 'count', label: 'Count', description: 'Count earlier prefixes whose score is at least the current score.' },
    { id: 'done', label: 'Complete', description: 'Report the number of valid subarrays.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Numbers and ratio (JSON object with nums, a and b)',
  url: 'https://leetcode.doocs.org/en/lc/4013/',
  complexity: 'O(n log n) time with the sorted list shown here, using a list insert. The visualization caps input at 12 numbers.',
  question: "Count subarrays that satisfy an even-to-odd ratio test using running scores.",
  approaches: [
    { name: "Sorted prefix scores", intuition: "Keep the prefix scores in sorted order and count the earlier ones that are large enough.", time: "O(n log n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"nums":[1,2,1,2],"a":3,"b":2}' },
    { label: 'Example 2', input: '{"nums":[2,2,1],"a":2,"b":1}' },
    { label: "Single value", input: '{"nums":[7],"a":2,"b":5}' },
    { label: "Equal values tie", input: '{"nums":[4,4,4,4],"a":2,"b":2}' },
    { label: "Largest values at the limit", input: '{"nums":[1000000000,1,1000000000],"a":1000000000,"b":1}' },
    { label: "Long run: 12 numbers", input: '{"nums":[40,14,28,11,46,10,5,9,50,7,30,45],"a":7,"b":3}' },
  ],
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <>
    <IndexedSequence label="Numbers" length={run.input.nums.length} valueAt={i => run.input.nums[i]} active={step.index} />
    <output aria-label="Score">{`Score ${step.score}, valid subarrays so far ${step.total}`}</output>
  </>

// Edge cases whose example input parses with this folder's parseInput; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function EvenOddRatioSubarrays() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisual} renderReasoning={() => <>
    <p>Give each even number a score of b and each odd number a score of minus a. A subarray is valid exactly when its score change is at most 0 and it contains an odd number.</p>
    <p>Counting earlier prefix scores that are at least the current score gives every valid subarray that ends here.</p>
  </>} />
}
