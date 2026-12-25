import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { meta } from './meta'
import { buildTrace, parseInput, code, python, pythonLineMap, phases, inputLabel, complexity, examples } from './algorithm'

const definition = {
  number: meta.number, phases, parse: parseInput, build: buildTrace, code, python, pythonLineMap, inputLabel,
  question: "Find all pairs of values with the smallest absolute difference in a list of distinct integers.",
  intuition: "We compare each neighbouring pair in sorted order and repeat until the whole list has been checked.",
  approaches: [
    { name: "Sort then compare neighbours", intuition: "After sorting, the smallest difference always appears between adjacent values.", time: "O(n log n)", space: "O(n)" },
  ],
  url: `https://leetcode.com/problems/${meta.slug}/`, complexity, examples,
}

export default function MinimumAbsoluteDifferenceVisual() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={({ step }) => {
    const { sorted, index, pairs, best } = step.snapshot
    const left = index ?? -1
    const right = left + 1
    const isPair = i => i === left || i === right
    return <>
      <div role="list" aria-label="Sorted values" style={{ display: 'flex', flexWrap: 'wrap', gap: 6, alignItems: 'flex-end' }}>
        {sorted.map((value, position) => {
          const role = position === left && left >= 0 ? 'l' : position === right && left >= 0 ? 'r' : ''
          return <span key={position} role="listitem" data-index={position} style={{
            display: 'grid', justifyItems: 'center', padding: '6px 8px', borderRadius: 6, fontFamily: 'monospace',
            border: isPair(position) ? '2px solid var(--text)' : '1px solid var(--border)',
            background: isPair(position) ? 'color-mix(in srgb, var(--primary) 30%, transparent)' : 'var(--surface2)',
            color: 'var(--text)',
          }}>
            <strong>{value}</strong>
            <small style={{ color: 'var(--text-dim)', minHeight: '1em' }}>{role}</small>
          </span>
        })}
      </div>
      <p>Smallest gap so far: {best ?? 'not set'}. The pair being compared is l and r.</p>
      <output aria-label="Pairs so far">{`Pairs: ${pairs.map(([a, b]) => `[${a}, ${b}]`).join(', ') || 'none yet'}`}</output>
    </>
  }} renderReasoning={() => <p><strong>Sorting first:</strong> after sorting, the closest two values are always neighbours, so only adjacent gaps need checking. Each step compares the pair at l and r.</p>} />
}
