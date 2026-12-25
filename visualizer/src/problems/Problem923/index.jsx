import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Sort', description: 'Sort the array.' },
    { id: 'fix', label: 'Fix i', description: 'Choose the first index and reset j and k.' },
    { id: 'move', label: 'Move pointer', description: 'Sum too small: advance j. Too large: retreat k.' },
    { id: 'count', label: 'Count runs', description: 'Sum matches with distinct ends: multiply the duplicate run lengths.' },
    { id: 'pairs', label: 'Equal block', description: 'Sum matches with j and k on equal values: count pairs in the block.' },
    { id: 'done', label: 'Complete', description: 'Return the count modulo 10^9 + 7.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object {arr, target} (JSON)',
  url: 'https://leetcode.com/problems/3sum-with-multiplicity/',
  complexity: 'O(n^2) time after sorting, O(1) extra space. arr is capped at 40 values here.',
  question: "Count the triples of array indices i < j < k whose values sum to a target, modulo 1000000007.",
  approaches: [
    { name: "Value counts", intuition: "Count each value, then combine value triples by the rule for distinct, pair and repeated values.", time: "O(n + V^2)", space: "O(V)" },
  ],
  examples: [
    { label: 'Even numbers to twelve', input: '{"arr":[2,4,6,8,10],"target":12}' },
    { label: 'Repeated middle values', input: '{"arr":[1,3,3,5,7,9],"target":10}' },
    { label: 'Many equal values', input: '{"arr":[5,5,5,5,1],"target":15}' },
    { label: 'Zero target', input: '{"arr":[0,0,0],"target":0}' },
    { label: 'Equal values', input: '{"arr":[5,5,5,5],"target":10}' },
    { label: 'Largest values and target', input: '{"arr":[100,100,100],"target":300}' },
    { label: 'Long run: 40 values', input: '{"arr":[64,39,70,61,78,71,100,99,85,51,42,39,37,0,74,26,41,86,55,21,25,51,43,24,26,34,51,43,96,86,16,2,64,26,55,43,57,47,42,1],"target":150}' },
  ],
}

export default function ThreeSumMultiplicity() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={({ run, step }) => <>
    <IndexedSequence label="Sorted arr (i, j, k pointers)" length={run.sorted.length} active={step.i} valueAt={i => run.sorted[i]}
      roleAt={i => i === step.j ? 'left' : i === step.k ? 'right' : step.j2 !== undefined && i > step.j && i <= step.j2 ? 'run' : step.k2 !== undefined && i < step.k && i >= step.k2 ? 'run' : ''} />
    <output aria-label="Total">{step.sum === undefined ? '' : `Current sum ${step.sum} (target ${run.input.target}). `}Triples counted: {step.ans}</output>
  </>} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>Equal values form blocks; when both pointers sit on matching sums, the choices on each side multiply (or choose pairs inside one block) instead of enumerating each duplicate.</p>
  </>} />
}
