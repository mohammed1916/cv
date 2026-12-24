import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  number: '2395',
  phases: [
    { id: 'record', label: 'Record', description: 'Store the sum of this adjacent pair with its start index.' },
    { id: 'match', label: 'Match', description: 'The sum was already stored, so two different pairs match.' },
    { id: 'done', label: 'Result', description: 'Return whether a match was found.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON {"nums": [1, 2, 1, 2]}',
  url: 'https://leetcode.com/problems/find-subarrays-with-equal-sum/',
  complexity: 'O(n) expected time and O(n) space with a hash map of pair sums.',
  question: "Find whether an array has two different adjacent pairs with the same sum.",
  approaches: [
    { name: "Hash set of pair sums", intuition: "Store each adjacent pair sum in a set and report a repeat.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Overlap, three values', input: '{"nums":[3,3,3]}' },
    { label: 'Separated match', input: '{"nums":[5,-1,-1,5]}' },
    { label: 'Two values, one pair', input: '{"nums":[6,-2]}' },
    { label: 'Mixed signs, no repeat', input: '{"nums":[7,-4,2,-9,6]}' },
    { label: 'Zero sums, overlapping match', input: '{"nums":[0,4,-4,0,-4]}' },
    { label: 'Longer run, 10 values', input: '{"nums":[-9,0,-8,1,-7,2,-6,3,-5,4]}' },
  ],
}

const renderVisual = ({ run, step }) => {
    const nums = run.input.nums
    return <>
      <IndexedSequence label="values" length={nums.length} valueAt={i => nums[i]} active={step.i < 0 ? -1 : step.i}
        roleAt={i => (step.found && (i === step.found[0] || i === step.found[0] + 1) ? 'match' : step.i >= 0 && (i === step.i || i === step.i + 1) ? 'pair' : '')} />
      <table aria-label="Pair sums seen">
        <thead><tr><th scope="col">Sum</th><th scope="col">Start index</th></tr></thead>
        <tbody>{step.sums.map(([sum, index]) => <tr key={sum}><td>{sum}</td><td>{index}</td></tr>)}</tbody>
      </table>
      <p role="status">{step.message}</p>
    </>
  }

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

export default function EqualPairSums() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisual} renderReasoning={() => <>
    <p>Two length-2 subarrays with equal sums are two adjacent pairs whose totals match. Scan the pairs left to right, remembering each sum and where it first appeared.</p>
  </>} />
}
