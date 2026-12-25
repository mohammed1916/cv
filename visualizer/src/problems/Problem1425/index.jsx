import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  number: '1425',
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with nums and k (JSON)',
  url: 'https://leetcode.com/problems/constrained-subsequence-sum/',
  complexity: 'O(n) time and O(n) space: each index enters and leaves the monotonic window at most once.',
  question: "Find the largest sum of a subsequence where neighbours in the subsequence are at most k apart.",
  approaches: [
    { name: "Monotonic deque DP", intuition: "Keep a deque of the best recent sums so the window maximum is read in constant time.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Small mixed', input: '{"nums":[2,-4,6,-1,3],"k":2}' },
    { label: 'Wide gap', input: '{"nums":[1,-5,-5,8,-2,4],"k":4}' },
    { label: 'Negative dip', input: '{"nums":[-2,7,-9,3,-1,6],"k":3}' },
    { label: 'Tight window', input: '{"nums":[5,-3,4,-6,2,-1,8],"k":1}' },
    { label: 'Long run: 12 numbers', input: '{"nums":[3,-7,2,8,-4,1,-6,5,9,-2,-3,4],"k":3}' },
  ],
}

const tile = { minWidth: 52, padding: '6px 8px', boxSizing: 'border-box', textAlign: 'center', fontFamily: 'monospace', border: '1px solid var(--border)', borderRadius: 8, color: 'var(--text)', background: 'var(--surface2)' }

const renderVisual = ({ run, step }) => {
  const { nums, k } = run.input
  const { current, window, dp, answer, dropped = [], popped = [] } = step.snapshot
  const lo = current === null ? -1 : Math.max(0, current - k)
  const hi = current === null ? -1 : current - 1
  const hasRange = current !== null && hi >= lo && hi >= 0
  const roleAt = i => {
    const parts = []
    if (hasRange && i === lo) parts.push('l')
    if (hasRange && i === hi) parts.push('r')
    return parts.join(' ')
  }
  const inWindow = new Set(window)
  return <>
    <IndexedSequence label="Values, with the allowed earlier range from l to r" length={nums.length} active={current ?? -1}
      valueAt={i => nums[i]} roleAt={roleAt} />
    <p style={{ color: 'var(--text)' }}>
      {hasRange ? `Index ${current} may follow any index from ${lo} to ${hi}, which is at most ${k} places back.` : 'Nothing is being extended yet.'}
    </p>
    <div role="img" aria-label="Best sum ending at each index" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 8 }}>
      {nums.map((_, i) => <div key={i} style={{
        ...tile, borderWidth: i === current ? 2 : 1, borderColor: i === current ? 'var(--primary)' : 'var(--border)',
        opacity: dp[i] === undefined ? 0.4 : 1,
        background: inWindow.has(i) ? 'var(--primary)' : dropped.includes(i) ? 'var(--surface2)' : 'transparent',
        color: inWindow.has(i) ? '#fff' : 'var(--text)',
      }}><div>dp {dp[i] ?? '-'}</div><small>{i}</small></div>)}
    </div>
    <p style={{ color: 'var(--text)' }}>{window.length ? `Monotonic window (largest best sum at the front): ${window.map(i => `${i}:${dp[i]}`).join(', ')}` : 'Window is empty.'}</p>
    {popped.length > 0 && <p style={{ color: 'var(--text)' }}>Removed from the back as weaker: {popped.join(', ')}</p>}
    <p style={{ color: 'var(--text)' }}>{answer === null ? 'Answer: not yet set.' : `Best answer so far: ${answer}`}</p>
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

export default function ConstrainedSubsequenceSum() {
  return <GuidedProblemWorkspace definition={definition} renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} renderVisual={renderVisual} renderReasoning={() => <>
    <p><strong>Chain idea:</strong> the best sum ending at index i is nums[i] plus the best valid earlier sum, and an earlier sum that is negative is simply skipped.</p>
    <p><strong>Monotonic window:</strong> the front of the window holds the largest best sum still within reach, so each step needs only one read from the front.</p>
  </>} />
}
