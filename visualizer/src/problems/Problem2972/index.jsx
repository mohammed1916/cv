import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'prefix', label: 'Prefix', description: 'Find where the strictly increasing prefix ends.' },
    { id: 'suffix', label: 'Suffix', description: 'Find where the strictly increasing suffix starts.' },
    { id: 'pair', label: 'Count', description: 'For a kept prefix, count the valid starts of the kept suffix.' },
    { id: 'done', label: 'Complete', description: 'Report the total.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with positive nums array (JSON)',
  url: 'https://leetcode.com/problems/count-the-number-of-incremovable-subarrays-ii/',
  complexity: 'O(n) time with two pointers. The visualization caps input at 20 values.',
  question: "Count the subarrays whose removal leaves a strictly increasing array, for a large input.",
  approaches: [
    { name: "Two pointers over runs", intuition: "Take the increasing prefix and suffix runs and advance two pointers to count valid removal intervals.", time: "O(n)", space: "O(1)" },
    { name: "Binary search per left end", intuition: "For each left end, binary search for the smallest right end that makes the rest increasing.", time: "O(n log n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"nums":[1,2,3,4]}' },
    { label: 'Example 2', input: '{"nums":[6,5,7,8]}' },
    { label: "Single value", input: '{"nums":[7]}' },
    { label: "Equal values", input: '{"nums":[3,3,3,3]}' },
    { label: "Largest value at both ends", input: '{"nums":[10,1,10,10,1]}' },
    { label: "Long run: 20 values", input: '{"nums":[9,3,9,1,8,2,7,6,6,7,4,1,5,10,4,10,7,5,4,5]}' },
  ],
}

// Visual for one run frame; the page and the edge-case panel draw with it.
const renderStep = ({ run, step }) => <>
    <IndexedSequence label="nums" length={run.input.nums.length} valueAt={i => run.input.nums[i]} active={step.j >= 0 ? step.j : step.i}
      roleAt={i => (i <= step.i ? 'prefix' : step.j >= 0 && i >= step.j ? 'suffix' : '')} />
    <output aria-label="Total">{`Prefix ends at ${step.i}${step.j >= 0 ? `, suffix starts at ${step.j}` : ''}.`}</output>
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

export default function Incremovable() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderStep} edgeCases={edgeCases} renderReasoning={() => <>
    <p>Removing a subarray leaves a prefix and a suffix. Both must be strictly increasing and the prefix end must be below the suffix start in value.</p>
    <p>For each prefix end, the valid suffix starts form a tail of the array, so one moving pointer counts them.</p>
  </>} />
}
