import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Ends', description: 'Start at the low and high ends of the zig-zag range.' },
    { id: 'place', label: 'Zig-zag', description: 'Alternate low and high values.' },
    { id: 'stop', label: 'Zig-zag stops', description: 'Enough numbers are placed, so the loop stops.' },
    { id: 'tail', label: 'Consecutive tail', description: 'Finish in order; differences of 1 are already counted.' },
    { id: 'done', label: 'Complete', description: 'Return the permutation.' },
  ],
  parse: parseInput, build: buildTrace, code, python, inputLabel: 'Parameters (JSON object with n and k)',
  url: 'https://leetcode.com/problems/beautiful-arrangement-ii/',
  complexity: 'O(n) time and O(n) space for the output.',
  intuition: 'We zig-zag between the low and high ends, and repeat until k+1 numbers are placed; then we finish in order.',
  question: "Build a permutation of 1 to n whose adjacent differences contain exactly k distinct values.",
  approaches: [
    { name: "Zig-zag between range ends", intuition: "Alternate between the two ends of an unused range to produce k distinct differences, then finish in order.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Three distinct', input: '{"n":3,"k":1}' },
    { label: 'Two distinct', input: '{"n":3,"k":2}' },
    { label: 'Longer', input: '{"n":6,"k":3}' },
    { label: 'Two values', input: '{"n":2,"k":1}' },
    { label: 'Largest k at n 60', input: '{"n":60,"k":59}' },
    { label: 'Single distinct difference', input: '{"n":200,"k":1}' },
    { label: 'Long run: n 120', input: '{"n":120,"k":60}' },
  ],
}

export default function BeautifulArrangement() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={({ step }) => <>
    <IndexedSequence label="Permutation (zig-zag from both ends, then the rest in order)" length={step.perm.length || 1} active={step.perm.length - 1}
      valueAt={i => (step.perm[i] ?? '…')}
      roleAt={i => (step.k === undefined ? '' : i > step.k ? 'tail' : i % 2 === 0 ? 'from lo' : 'from hi')} />
    {step.lo !== undefined && <p style={{ color: 'var(--text)' }}>Pointers: lo = {step.lo} (next low value), hi = {step.hi} (next high value). Each zig-zag step moves one pointer inward.</p>}
    <output aria-label="Distinct differences">Distinct differences: {step.diffs.length ? step.diffs.join(', ') : '—'}</output>
  </>} renderReasoning={({ run, step }) => <>
    <p>{step.message}</p>
    <p><strong>Construction:</strong> the zig-zag uses differences k, k−1, …, 1 exactly once each, and the consecutive tail adds only difference 1.</p>
    <p>Target: {run.input.n} numbers with exactly {run.input.k} distinct differences.</p>
  </>} />
}
