import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from "../../components/shared/GuidedProblemWorkspace"
import IndexedSequence from '../../components/shared/IndexedSequence'
import RecursiveCallTree from '../../components/shared/RecursiveCallTree'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Input', description: 'Begin backtracking at digit 0.' },
    { id: 'push', label: 'Take segment', description: 'Accept a segment into the sequence.' },
    { id: 'reject', label: 'Prune', description: 'Leading zero, overflow, or wrong sum.' },
    { id: 'pop', label: 'Backtrack', description: 'Undo the last segment and try a longer one.' },
    { id: 'done', label: 'Complete', description: 'Return the sequence, or an empty list.' },
  ],
  parse: parseInput, build: buildTrace, code, python, inputLabel: 'Digit string (JSON)',
  url: 'https://leetcode.com/problems/split-array-into-fibonacci-sequence/',
  complexity: 'Only the first two numbers branch (at most 10 digits each); the rest are forced by the sum, so about O(n^2 * n) time. The recursion stack is O(n).',
  question: "Split a digit string into a Fibonacci-like sequence of non-negative 32-bit integers.",
  intuition: "We extend the sequence one segment at a time and repeat, backtracking whenever a segment breaks the Fibonacci rule, until all digits are used.",
  approaches: [
    { name: "Backtracking on the first two terms", intuition: "Choose the first two lengths, then extend the sequence greedily and backtrack when a term does not match the digits.", time: "O(n^2) starts, each checked in O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Three-piece Fibonacci', input: '"5813"' },
    { label: 'Repeating pattern', input: '"1212"' },
    { label: 'Short digits', input: '"123"' },
    { label: 'Long sequence', input: '"123456579"' },
    { label: 'Single digit', input: '"1"' },
    { label: 'Equal digits', input: '"111"' },
    { label: 'Longest allowed (30 nines)', input: '"999999999999999999999999999999"' },
    { label: 'Long run: 30 digits', input: '"854384452915923178784631904948"' },
  ],
}
export default function SplitFibonacci() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={({ run, step }) => <>
    <IndexedSequence label="Digits" length={run.input.length} active={step.j} valueAt={i => run.input[i]} roleAt={i => (step.i >= 0 && step.j >= 0 && i >= step.i && i <= step.j ? 'segment' : '')} />
    <IndexedSequence label="Sequence so far" length={step.res.length} active={step.res.length - 1} valueAt={i => step.res[i]} />
    <RecursiveCallTree label="Search tree" emptyLabel="No segments tried yet."
      nodes={run.tree.slice(0, step.treeCount).map(node => ({ ...node, status: step.returnedIds.includes(node.id) ? 'returned' : node.status }))}
      activeNodeId={step.nodeId ?? null}
      getTitle={node => node.choice} getSubtitle={node => node.subtitle} />
    <output aria-label="Result">{step.phase === 'done' ? `Result: [${run.result.join(', ')}]` : `${step.res.length} numbers chosen`}</output>
  </>} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p><strong>Why prune by sum:</strong> once two numbers are fixed the third is forced, so a candidate that is too small needs more digits and one that is too big (or exceeds 2^31 - 1) can never recover, since longer segments only increase the value.</p>
    <p>Backtracking guarantees that if any valid split exists the search finds it.</p>
  </>} />
}
