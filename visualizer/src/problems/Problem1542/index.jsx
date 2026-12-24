import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import { EDGE_EXAMPLES } from './learningSteps'

const definition = {
  number: '1542', phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Digit string',
  url: 'https://leetcode.com/problems/find-longest-awesome-substring/',
  complexity: 'O(n * 10) time and O(n) space: one pass, with eleven mask lookups per position.',
  question: 'Find the longest piece of a digit string whose digits could be reordered into a palindrome.',
  intuition: 'Each digit flips one bit of a parity mask. A piece is valid when its two end masks differ in at most one bit, so store the earliest index of every mask.',
  approaches: [
    { name: 'Prefix parity mask', intuition: 'Track the parity of digit counts as a bitmask and compare each prefix with the masks ten positions away.', time: 'O(n * 10)', space: 'O(n)' },
  ],
  examples: EDGE_EXAMPLES.map(({ label, input }) => ({ label, input })),
}

const renderVisual = ({ run, step }) => {
      const s = run.input
      const { r, mask, best, span, hits = [] } = step?.snapshot ?? { r: 0, mask: 0, best: 0, span: [0, 0], hits: [] }
      const [from, to] = span
      return <>
        <div role="img" aria-label="Digits with best span" style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {[...s].map((ch, i) => {
            const inBest = i >= from && i < to
            return <div key={i} data-index={i} style={{
              minWidth: 36, padding: '6px 8px', textAlign: 'center', fontFamily: 'monospace', color: 'var(--text)',
              border: `${i === r - 1 ? 2 : 1}px solid ${i === r - 1 ? 'var(--text)' : 'var(--border)'}`,
              background: inBest ? 'var(--surface2)' : 'transparent',
            }}><div>{ch}</div><small>{i}</small><div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text)', minHeight: 14 }}>{[i === r - 1 && 'r', i === from && span[0] !== span[1] && 'l'].filter(Boolean).join(' ')}</div></div>
          })}
        </div>
        <p>{`Prefix mask: ${(mask ?? 0).toString(2).padStart(10, '0')}. Best length so far: ${best}.`}</p>
        <ul>{hits.length
          ? hits.map(h => <li key={h.target}>{`Earlier prefix at ${h.start} gives length ${h.length}.`}</li>)
          : <li>No matching earlier prefix at this step.</li>}</ul>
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

export default function AwesomeSubstring() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition}
    renderVisual={renderVisual}
    renderReasoning={() => <>
      <p><strong>Parity masks:</strong> a substring has at most one odd digit count exactly when its two prefix masks differ in at most one bit.</p>
      <p><strong>Earliest occurrence:</strong> keep the first index of each mask, so each lookup gives the longest substring that ends here.</p>
    </>} />
}
