import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python, phases } from './algorithm'

const definition = {
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Arrangement (JSON object with arr)',
  url: 'https://leetcode.com/problems/previous-permutation-with-one-swap/',
  complexity: 'O(n) time and O(n) space for the copy used by the trace. The visualization caps input at 40 values.',
  question: "Make the lexicographically largest permutation smaller using exactly one swap.",
  approaches: [
    { name: "Find pivot and swap", intuition: "Scan from the right for the first descent; swap that value with the largest smaller value to its right, taking the leftmost copy.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Late descent', input: '{"arr":[7,4,9,6,8,5,3,3,4]}' },
    { label: 'Leftmost duplicate', input: '{"arr":[8,3,3,6,6]}' },
    { label: 'Smallest already', input: '{"arr":[1,2,2,4,7]}' },
    { label: 'Single value', input: '{"arr":[9]}' },
    { label: 'Two equal values', input: '{"arr":[4,4]}' },
    { label: 'Strictly falling', input: '{"arr":[10,9,8,7,6,5,4,3,2,1]}' },
    { label: 'Long run: 40 values', input: '{"arr":[49,14,18,98,25,73,100,69,47,80,27,58,25,89,18,72,4,54,65,46,98,46,83,89,41,63,75,99,38,11,74,58,27,59,75,24,19,78,78,84]}' },
  ],
}

export default function PreviousPermutationWithOneSwap() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={({ run, step }) => {
    const { arr, i, j, k, swapped } = step.snapshot
    const role = idx => {
      if (swapped && (idx === swapped[0] || idx === swapped[1])) return 'swapped'
      if (idx === i) return 'pivot'
      if (idx === k && k >= 0) return 'partner'
      if (idx === j && j >= 0) return 'candidate'
      return ''
    }
    return <>
      <IndexedSequence label="Arrangement" length={arr.length} valueAt={idx => arr[idx]} active={i >= 0 ? i : 0} roleAt={role} />
      <p>{swapped ? `Swapped positions ${swapped[0]} and ${swapped[1]}.` : i >= 0 ? `Pivot at position ${i}.` : 'No pivot yet.'}</p>
    </>
  }} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>Changing the rightmost possible position keeps the longest possible prefix. Among values smaller than the pivot, the largest one gives the greatest result, and its leftmost copy keeps the suffix as large as possible.</p>
  </>} />
}
