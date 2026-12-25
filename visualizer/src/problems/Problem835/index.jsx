import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { DPTable } from '../../components/shared/AlgorithmStatePrimitives'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Collect ones', description: 'List the cells holding a 1 in each image.' },
    { id: 'vote', label: 'Vote for shift', description: 'Each pair of 1s votes for the translation that aligns them.' },
    { id: 'done', label: 'Complete', description: 'Return the highest vote count.' },
  ],
  parse: parseInput, build: buildTrace, code, python, inputLabel: 'Object with matrices A and B (JSON)',
  intuition: 'We do this step and repeat it until every pair of 1s has been compared; the shift with the most matching pairs wins.',
  url: 'https://leetcode.com/problems/image-overlap/',
  complexity: 'O(a * b) time for a ones in A and b ones in B (at most n^4); O(n^2) space for the vote table.',
  question: "Two binary images of equal size can be shifted over each other; find the largest number of positions where both have a 1.",
  approaches: [
    { name: "Vote for shifts", intuition: "For every pair of 1 cells from the two images, count the shift that aligns them and keep the largest count.", time: "O(m^2) for m ones", space: "O(m^2) in the vote map" },
  ],
  examples: [
    { label: 'Official example', input: '{"A": [[1,1,0],[0,1,0],[0,1,0]], "B": [[0,0,0],[0,1,1],[0,0,1]]}' },
    { label: 'Single cell', input: '{"A": [[1]], "B": [[1]]}' },
    { label: 'No overlap', input: '{"A": [[0]], "B": [[0]]}' },
    { label: 'Identical full matrices', input: '{"A": [[1,1],[1,1]], "B": [[1,1],[1,1]]}' },
    { label: 'Largest size, all ones', input: '{"A":[[1,1,1,1,1,1,1,1],[1,1,1,1,1,1,1,1],[1,1,1,1,1,1,1,1],[1,1,1,1,1,1,1,1],[1,1,1,1,1,1,1,1],[1,1,1,1,1,1,1,1],[1,1,1,1,1,1,1,1],[1,1,1,1,1,1,1,1]],"B":[[1,1,1,1,1,1,1,1],[1,1,1,1,1,1,1,1],[1,1,1,1,1,1,1,1],[1,1,1,1,1,1,1,1],[1,1,1,1,1,1,1,1],[1,1,1,1,1,1,1,1],[1,1,1,1,1,1,1,1],[1,1,1,1,1,1,1,1]]}' },
    { label: 'Largest size, single shared cell', input: '{"A":[[0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,1]],"B":[[1,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0]]}' },
    { label: 'Long run: random 8 by 8 pair', input: '{"A":[[1,1,0,1,1,0,1,0],[1,0,1,0,0,1,0,0],[0,0,0,1,1,0,1,0],[0,1,1,0,0,1,1,0],[1,0,0,1,0,0,0,0],[0,0,0,0,1,0,0,1],[0,0,1,0,0,0,0,0],[0,1,0,0,0,0,1,0]],"B":[[1,1,1,0,0,0,1,1],[0,0,1,0,0,1,1,1],[0,1,1,1,1,1,0,1],[1,1,1,0,1,1,0,1],[0,1,1,1,0,1,0,0],[0,1,0,1,0,0,0,1],[1,0,1,0,1,0,1,0],[0,1,1,1,1,0,1,0]]}' },
  ],
}
export default function ImageOverlap() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={({ run, step }) => {
    const tally = new Map()
    for (let i = 0; i <= step.pair; i++) tally.set(run.pairs[i], (tally.get(run.pairs[i]) || 0) + 1)
    const top = [...tally.entries()].sort((x, y) => y[1] - x[1]).slice(0, 8)
    const cell = p => p ? { row: p[0], column: p[1] } : null
    return <>
      <DPTable title="Image A" values={run.input.A} activeCell={cell(step.a)} />
      <DPTable title="Image B" values={run.input.B} activeCell={cell(step.b)} />
      <IndexedSequence label="Top shifts (dr,dc: votes)" length={top.length} active={top.findIndex(([k]) => k === step.key)} valueAt={i => `${top[i][0]}: ${top[i][1]}`}
        roleAt={i => top[i][0] === step.bestKey ? 'best' : ''} />
      <output aria-label="Best overlap">{step.phase === 'done' ? 'Largest overlap' : 'Best so far'}: {step.best}</output>
    </>
  }} renderReasoning={({ step }) => <>
    <p>Trying every translation costs O(n^4) cell comparisons. Voting is better: a translation overlaps a 1 of A with a 1 of B precisely when it equals their coordinate difference, so each pair adds one vote to one shift.</p>
    <p>The overlap for a shift is its vote total, and the answer is the maximum of those totals.</p>
    {step.key && <p>Current pair suggests shift ({step.key}).</p>}
  </>} />
}
