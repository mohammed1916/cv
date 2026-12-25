import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import RecursiveCallTree from '../../components/shared/RecursiveCallTree'
import { buildTrace, parseInput, code, python, phases, inputLabel, complexity, examples } from './algorithm'

const definition = {
  question: "Find the maximum total gold collected on a path through a grid, starting anywhere and never revisiting a cell.",
  approaches: [
    { name: "Depth-first with backtracking", intuition: "Explore every path from each cell, adding its gold and removing it again on return.", time: "O(4^(cells))", space: "O(cells)" },
  ],
  phases, parse: parseInput, build: buildTrace, code, python, inputLabel, complexity, examples,
  url: 'https://leetcode.com/problems/path-with-maximum-gold/',
}

const cell = { width: 46, height: 46, boxSizing: 'border-box', display: 'grid', placeItems: 'center', border: '1px solid var(--border)', borderRadius: 4, fontFamily: 'monospace' }

export default function PathWithMaximumGold() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={({ run, step }) => {
    const usedKeys = new Set(step.snapshot.used.map(([r, c]) => `${r},${c}`))
    const current = step.snapshot.cell
    const isCurrent = (r, c) => current && current[0] === r && current[1] === c
    const next = step.snapshot.next
    return <>
      <div aria-label="Gold grid" role="img" style={{ display: 'grid', gridTemplateColumns: `repeat(${run.input[0].length}, 46px)`, gap: 4, width: 'max-content' }}>
        {run.input.flatMap((row, r) => row.map((gold, c) => {
          const key = `${r},${c}`
          return <span key={key} data-cell={key} style={{
            ...cell,
            background: isCurrent(r, c) ? 'color-mix(in srgb, var(--primary) 45%, transparent)' : usedKeys.has(key) ? 'color-mix(in srgb, var(--primary) 22%, transparent)' : gold > 0 ? 'var(--surface2)' : 'transparent',
            color: 'var(--text)',
            borderWidth: next && next[0] === r && next[1] === c ? 2 : 1,
            borderColor: next && next[0] === r && next[1] === c ? 'var(--text)' : 'var(--border)',
          }}>{gold}</span>
        }))}
      </div>
      <p aria-label="Current path total">Best so far: {step.snapshot.answer}{step.snapshot.value !== undefined ? ` · this path from here: ${step.snapshot.value}` : ''}</p>
      <RecursiveCallTree nodes={step.snapshot.tree} activeNodeId={step.snapshot.activeNodeId} getTitle={n => n.title} getSubtitle={n => n.subtitle} emptyLabel="No search calls yet." />
    </>
  }} renderReasoning={() => <>
    <p><strong>Why unmark:</strong> a path may not revisit a cell, but a different path may pass through the same cell. Releasing the cell on return keeps every start independent.</p>
    <p>Each cell's answer is its own gold plus the best continuation through an unused neighbour, so the recursion returns the best total from that cell.</p>
  </>} />
}
