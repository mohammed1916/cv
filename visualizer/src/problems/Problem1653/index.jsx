import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import { EDGE_EXAMPLES } from './learningSteps'

const definition = {
  number: '1653',
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with s (JSON)',
  url: 'https://leetcode.com/problems/minimum-deletions-to-make-string-balanced/',
  complexity: 'O(n) time and O(1) space: one scan keeps the cheapest balanced cost and the count of earlier b characters.',
  question: "Delete the fewest characters so that all a's come before all b's.",
  approaches: [
    { name: "One scan with running cost", intuition: "Track the cheapest cost so far and the count of b's seen, updating at each character.", time: "O(n)", space: "O(1)" },
  ],
  examples: Object.values(EDGE_EXAMPLES).map(({ label, s }) => ({ label, input: JSON.stringify({ s }) })),
}

// Replays the same rule for every prefix, so each column shows the running cheapest cost after that character.
function prefixCosts(s) {
  let deleted = 0
  let bCount = 0
  return [...s].map(ch => {
    if (ch === 'b') bCount += 1
    else deleted = Math.min(deleted + 1, bCount)
    return deleted
  })
}

const renderVisual = ({ run, step }) => {
  const { s, index, char, bCount, deleted, choice } = step.snapshot
  const costs = prefixCosts(run.input.s)
  return <>
    <div role="img" aria-label="String characters" style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
      {[...s].map((c, i) => <div key={i} data-index={i} style={{ display: 'grid', justifyItems: 'center', gap: 2 }}>
        <small style={{ minHeight: 16, color: 'var(--text)', fontWeight: 700 }}>{i === index ? 'i' : ''}</small>
        <div style={{
          minWidth: 40, padding: '6px 8px', boxSizing: 'border-box', textAlign: 'center', fontFamily: 'monospace',
          border: `${i === index ? 2 : 1}px solid ${i === index ? 'var(--text)' : 'var(--border)'}`,
          background: index >= 0 && i <= index ? 'var(--surface2)' : 'transparent', color: 'var(--text)',
        }}><div>{c}</div><small>{i}</small></div>
        <div style={{ fontFamily: 'monospace', color: index >= 0 && i <= index ? 'var(--primary)' : 'var(--text-muted)' }}>{index >= 0 && i <= index ? costs[i] : '·'}</div>
      </div>)}
    </div>
    <p style={{ color: 'var(--text-muted)' }}>Bottom row: the cheapest deletion count after reading each character.</p>
    <p style={{ color: 'var(--text)' }}>{char ? `Reading ${char}${choice ? `: ${choice}` : ''}.` : 'No character is being read.'}</p>
    <p style={{ color: 'var(--text)' }}>Earlier b characters: {bCount} · Cheapest deletions so far: <strong>{deleted}</strong></p>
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

export default function MinimumDeletionsBalancedString() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisual}
    renderReasoning={() => <>
      <p><strong>Two choices for each a:</strong> delete this a, or delete every earlier b so that all remaining a characters come first.</p>
      <p><strong>One running minimum:</strong> the cheapest cost for the prefix is enough; no full table is needed.</p>
      <p><strong>Edge notes:</strong> a string with one letter type needs no deletions, and the smallest unbalanced string needs a single deletion.</p>
    </>} />
}
