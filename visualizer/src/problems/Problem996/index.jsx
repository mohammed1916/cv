import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { StackLane } from '../../components/shared/AlgorithmStatePrimitives'
import RecursiveCallTree from '../../components/shared/RecursiveCallTree'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Sort', description: 'Sort the values so repeats sit next to each other.' },
    { id: 'place', label: 'Place', description: 'The new value keeps the adjacent sum a perfect square.' },
    { id: 'reject', label: 'Reject', description: 'The adjacent sum is not a perfect square, so skip this value.' },
    { id: 'duplicate', label: 'Repeat', description: 'An equal value was already tried at this position.' },
    { id: 'complete', label: 'Count', description: 'A full arrangement is squareful; add one to the count.' },
    { id: 'backtrack', label: 'Backtrack', description: 'Undo the last value and try the next index.' },
    { id: 'done', label: 'Return', description: 'Report the number of distinct squareful arrangements.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Integers from 0 to 20 (JSON): {"nums": [...]}',
  url: 'https://leetcode.com/problems/number-of-squareful-arrays/',
  complexity: 'Worst case O(n!) time for backtracking over at most 8 values; duplicate skipping prunes equal values.',
  intuition: 'We place one value at a time and repeat until every value is used, keeping only steps whose neighbours sum to a perfect square.',
  question: "Count the permutations of an array in which every adjacent pair sums to a perfect square.",
  approaches: [
    { name: "Backtracking with duplicate skipping", intuition: "Build permutations one value at a time, allowing only values whose sum with the previous value is a square.", time: "O(n!) worst case, pruned", space: "O(n)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"nums":[1,17,8]}' },
    { label: 'Example 2', input: '{"nums":[2,2,2]}' },
    { label: 'Smallest: one value', input: '{"nums":[0]}' },
    { label: 'Equal values repeat', input: '{"nums":[4,4,4,4]}' },
    { label: 'Largest values at the limit', input: '{"nums":[20,0,20,0,20,0,20,0]}' },
    { label: 'Long run: 8 values', input: '{"nums":[4,9,8,3,19,0,14,3]}' },
  ],
}

export default function NumberOfSquarefulArrays() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={({ run, step }) => {
    const sorted = [...run.input.nums].sort((a, b) => a - b)
    return <>
      <IndexedSequence label="Sorted values (used marks a placed value)" length={sorted.length} valueAt={j => sorted[j]} active={step.index ?? -1}
        roleAt={j => step.used[j] ? 'used' : ''} />
      <StackLane title="Arrangement so far" items={step.sequence.map(String)} note={`${step.sequence.length} of ${sorted.length}`} />
      <output aria-label="Squareful count">{`Squareful arrangements found: ${step.count}`}</output>
      <RecursiveCallTree emptyLabel="No placements yet."
        nodes={run.tree.slice(0, step.treeCount)}
        activeNodeId={step.nodeId ?? null}
        getTitle={node => node.title} getSubtitle={node => node.subtitle} />
    </>
  }} renderReasoning={() => <>
    <p>Each step appends one value and checks only the adjacent pair, so a failing pair prunes the whole branch below it.</p>
    <p>Sorting puts equal values together; at each position, trying a repeated value only once keeps the same arrangement from being counted twice.</p>
  </>} />
}
