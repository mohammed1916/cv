import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  number: '1427',
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with s and shift (JSON)',
  url: 'https://leetcode.com/problems/perform-string-shifts/',
  complexity: 'O(m + n) time and O(n) space: sum the operations, reduce once, then rotate once.',
  question: 'Apply a list of left and right shifts to a string and return the final string.',
  approaches: [
    { name: 'Net shift', intuition: 'Sum the shifts into one net rotation, then rotate once.', time: 'O(m + n)', space: 'O(n)' },
  ],
  examples: [
    { label: 'Planet, wrap and back', input: '{"s":"planet","shift":[[0,7],[1,2]]}' },
    { label: 'Mixed directions', input: '{"s":"haskell","shift":[[1,3],[0,1],[1,5]]}' },
    { label: 'Cancelling pair', input: '{"s":"trace","shift":[[1,4],[0,4]]}' },
    { label: 'Single letter', input: '{"s":"x","shift":[[1,9]]}' },
    { label: 'Repeated letters', input: '{"s":"bannan","shift":[[1,1],[1,1]]}' },
  ],
}

const renderVisual = ({ run, step }) => {
  const { s } = run.input
  const { net, r, result, direction, amount, opIndex } = step.snapshot
  const n = s.length
  const rotated = r === undefined ? s : s.slice(n - r) + s.slice(0, n - r)
  return <>
    <div role="img" aria-label="String ring" style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
      {[...rotated].map((ch, i) => <div key={i} style={{
        minWidth: 36, padding: '6px 8px', boxSizing: 'border-box', textAlign: 'center', fontFamily: 'monospace',
        border: `1px solid ${r && i < r ? 'var(--text)' : 'var(--border)'}`,
        background: r && i < r ? 'var(--primary)' : 'transparent', color: 'var(--text)',
      }}>{ch}</div>)}
    </div>
    <p>{opIndex !== null && opIndex !== undefined ? `Operation ${opIndex + 1}: ${direction === 1 ? 'right' : 'left'} by ${amount}.` : 'Operations not applied yet.'}</p>
    <p>Net shift (right positive): <strong>{net}</strong>{r !== undefined ? ` — rotation ${r} for length ${n}` : ''}</p>
    {result !== undefined && <p>Result: <code>{result}</code></p>}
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

export default function PerformStringShifts() {
  return <GuidedProblemWorkspace definition={definition} renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} renderVisual={renderVisual} renderReasoning={() => <>
    <p><strong>Net first:</strong> a right shift and a left shift cancel by their signed amounts, so only the total matters.</p>
    <p><strong>Modulo once:</strong> rotating by the length of the string returns it unchanged, so the net can be reduced before the single rotation.</p>
  </>} />
}
