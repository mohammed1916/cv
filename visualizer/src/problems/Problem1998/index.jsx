import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual';

const definition = {
  number: '1998',
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Positive integers (JSON)',
  url: 'https://leetcode.com/problems/gcd-sort-of-an-array/',
  complexity: 'Factorisation by trial division plus near-constant union-find operations on the primes.',
  question: "Decide whether an array can be sorted by swapping elements whose values share a common divisor greater than one.",
  approaches: [
    { name: "Union-find over prime factors", intuition: "Connect each value to its prime factors, then check that sorted positions lie in the same component.", time: "O(n log V)", space: "O(V)" },
  ],
  examples: [
    { label: 'Shared factor', input: '[6,9,4,8]' },
    { label: 'Isolated one', input: '[1,3,2]' },
    { label: 'Mixed', input: '[12,18,5,25,15]' },
  ],
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ step }) => {
    const { nums, sorted, index, groups } = step.snapshot
    const targetValues = sorted ?? []
    return <>
      <IndexedSequence
        label="Original array"
        length={nums.length}
        active={index >= 0 ? index : -1}
        valueAt={i => nums[i]}
      />
      <p>Groups formed by shared primes: {groups.length ? groups.map(g => `{${g.join(', ')}}`).join('  ') : 'none (values with no shared prime cannot move)'}</p>
      {targetValues.length > 0 && <p>Target order: {targetValues.join(', ')}</p>}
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

export default function GcdSortOfArray() {
  return <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisual} renderReasoning={() => <p>Two values can swap only when they share a prime factor, directly or through a chain. Each position must receive a value from its own group, so the group sums must match in order.</p>} />
}
