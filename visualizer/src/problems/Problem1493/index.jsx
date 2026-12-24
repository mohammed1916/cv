import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: '1493',
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with a nums list of 0s and 1s (JSON)',
  url: 'https://leetcode.com/problems/longest-subarray-of-1s-after-deleting-one-element/',
  complexity: 'O(n) time and O(1) extra space: each index enters and leaves the window once.',
  question: 'Find the longest run of ones left after deleting exactly one element.',
  intuition: 'A window that holds at most one zero is the part the single deletion can repair. Its length minus one is the answer, and the window only moves forward.',
  approaches: [
    { name: 'Sliding window with one zero allowed', intuition: 'Expand the window and shrink it when a second zero appears; the answer is the window length minus one.', time: 'O(n)', space: 'O(1)' },
  ],
  examples: [
    { label: 'Zeros apart', input: '{"nums":[1,0,1,1,1,0,1,1]}' },
    { label: 'Gap in a run', input: '{"nums":[1,1,0,1,1,1,0,1]}' },
    { label: 'Two adjacent zeros', input: '{"nums":[1,1,0,0,1,1,1]}' },
    { label: 'Alternating values', input: '{"nums":[0,1,0,1,0,1,0]}' },
    { label: 'Long run: 20 values', input: '{"nums":[1,1,1,0,1,1,0,1,1,1,1,0,1,1,1,1,1,0,1,1]}' },
  ],
}

const renderVisual = ({ run, step }) => {
      const { nums } = run.input
      const { left, right, zeros, best } = step.snapshot
      const hasWindow = right >= 0
      return <>
        <div role="img" aria-label="Binary values with the window" style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
          {nums.map((value, i) => {
            const inside = hasWindow && i >= left && i <= right
            const isZero = value === 0
            return <div key={i} data-index={i} style={{
              width: 40, textAlign: 'center', fontFamily: 'monospace', padding: '6px 0 2px', boxSizing: 'border-box', color: 'var(--text)',
              background: inside
                ? (isZero ? 'color-mix(in srgb, var(--warning) 40%, var(--surface2))' : 'color-mix(in srgb, var(--success) 35%, var(--surface2))')
                : 'var(--surface)',
              border: `${i === right ? 2 : 1}px solid ${i === right ? 'var(--text)' : 'var(--border)'}`,
              opacity: inside || !hasWindow ? 1 : 0.5,
            }}>
              <div>{value}</div>
              <small>{i}</small>
              <div style={{ height: 14, fontWeight: 700, color: 'var(--text-muted)' }}>
                {i === left && hasWindow ? 'l' : ''}{i === right ? 'r' : ''}
              </div>
            </div>
          })}
        </div>
        <p>Window [l = {Math.max(left, 0)}, r = {Math.max(right, 0)}] holds {zeros} zero{zeros === 1 ? '' : 's'}. The one allowed deletion can remove a zero from the window.</p>
        <p>Best length after deleting one element so far: {best}. A window of length L gives L minus 1.</p>
      </>
    }
const renderReasoning = ({ step }) => <>
      <p><strong>{step.message}</strong></p>
      <p>{step.snapshot.zeros > 1 ? 'Two zeros cannot both be removed, so the left edge moves right.' : 'At most one zero is inside the window, so its length minus one is a valid result.'}</p>
    </>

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

export default function LongestAfterDelete() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases} renderVisual={renderVisual} renderReasoning={renderReasoning}
    />
  );
}
