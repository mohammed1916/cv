import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, phases, code, python, pythonLineMap } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  number: '1438',
  inputLabel: 'Object with nums and limit',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  pythonLineMap,
  question: 'Find the longest subarray whose maximum and minimum differ by at most a limit.',
  approaches: [
    { name: 'Sliding window with monotonic deques', intuition: 'Track the window maximum and minimum with two deques.', time: 'O(n)', space: 'O(n)' },
  ],
  examples: [
    { label: 'Mixed values', input: '{"nums":[3,8,5,6,2],"limit":3}' },
    { label: 'A valley', input: '{"nums":[9,4,6,5,1,7,8],"limit":3}' },
    { label: 'Plateau then drop', input: '{"nums":[12,12,12,0],"limit":0}' },
    { label: 'Loose limit', input: '{"nums":[20,21,19,25,30,18],"limit":7}' },
    { label: 'Large swings', input: '{"nums":[0,99,50,99,0],"limit":49}' },
    { label: 'Long run: 14 values', input: '{"nums":[14,9,31,22,18,27,16,5,20,24,11,29,13,26],"limit":9}' },
  ],
  complexity: 'Time O(n) · Space O(n) for the two queues.',
  url: 'https://leetcode.com/problems/longest-continuous-subarray-with-absolute-diff-less-than-or-equal-to-limit/',
}

const chip = { minWidth: 38, padding: '4px 6px', textAlign: 'center', fontFamily: 'monospace', border: '1px solid var(--border)', borderRadius: 6, color: 'var(--text)', background: 'var(--surface2)' }

// Each queue lists the indices it keeps, with their values; its front is the window's extreme.
function Queue({ label, indices, nums, front }) {
  return <div style={{ marginBottom: 8, color: 'var(--text)' }}>
    <small>{label}</small>
    <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
      {indices.length ? indices.map((i, k) => <span key={i} style={{ ...chip, borderColor: k === 0 && front ? 'var(--primary)' : 'var(--border)', borderWidth: k === 0 && front ? 2 : 1 }}>{nums[i]}<br /><small>[{i}]</small></span>)
        : <em>empty</em>}
    </div>
  </div>
}

function WindowVisual({ step, nums, limit }) {
  const { right, left, maxQueue, minQueue, maxValue, minValue, best } = step.snapshot
  const hasWindow = right !== null && right !== undefined
  const roleAt = i => {
    if (!hasWindow) return ''
    const parts = []
    if (i === left) parts.push('l')
    if (i === right) parts.push('r')
    return parts.join(' ')
  }
  return <div>
    <IndexedSequence label={`Values with the window from l to r (limit ${limit})`} length={nums.length} active={hasWindow ? right : -1}
      valueAt={i => nums[i]} roleAt={roleAt} />
    <Queue label="Max queue (front is the largest value in the window)" indices={maxQueue} nums={nums} front />
    <Queue label="Min queue (front is the smallest value in the window)" indices={minQueue} nums={nums} front />
    <p style={{ color: 'var(--text)' }}>
      {hasWindow ? `Window [${left}, ${right}]: max ${maxValue}, min ${minValue}, spread ${maxValue - minValue}.` : 'No window yet.'} Best length so far: {best}.
    </p>
  </div>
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
  renderVisual: (item, run) => <WindowVisual step={run.frames.at(-1)} nums={run.input.nums} limit={run.input.limit} />,
}

export default function LongestWithinAbsoluteLimit() {
  return <GuidedProblemWorkspace definition={definition} renderOverview={() => <OverviewVisual />} edgeCases={edgeCases}
    renderVisual={({ run, step }) => <WindowVisual step={step} nums={run.input.nums} limit={run.input.limit} />}
    renderReasoning={() => <>
      <p>Each queue's front is the window's current extreme, so the spread can be read in constant time while the window slides.</p>
      <p>The left end only moves forward, so each index enters and leaves each queue at most once.</p>
    </>} />
}
