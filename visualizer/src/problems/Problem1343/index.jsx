import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import OverviewVisual from './OverviewVisual'

const definition = {
  number: '1343',
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with arr, k and threshold (JSON)',
  url: 'https://leetcode.com/problems/number-of-sub-arrays-of-size-k-and-average-greater-than-or-equal-to-threshold/',
  complexity: 'O(n) time and O(1) extra space: one initial sum, then one subtraction and one addition per slide.',
  question: "Count windows of length k whose average is at least a threshold.",
  approaches: [
    { name: "Sliding window sum", intuition: "Slide one window, adding the new value and removing the old one.", time: "O(n)", space: "O(1)" },
    { name: "Recompute each window", intuition: "Sum every window from scratch.", time: "O(nk)", space: "O(1)" },
  ],
  examples: [
    { label: 'Rising tail', input: '{"arr":[2,2,2,2,5,5,5,8],"k":3,"threshold":4}' },
    { label: 'Exact match', input: '{"arr":[4,4,4],"k":2,"threshold":4}' },
    { label: 'Single values', input: '{"arr":[1,5,3,7],"k":1,"threshold":4}' },
    { label: "Single value", input: "{\"arr\":[7],\"k\":1,\"threshold\":5}" },
    { label: "Averages equal the threshold", input: "{\"arr\":[2,6,2,6],\"k\":2,\"threshold\":4}" },
    { label: "Whole array as one window", input: "{\"arr\":[0,20,0,20,0,20,0,20,0,20,0,20],\"k\":12,\"threshold\":10}" },
    { label: "Long run: twelve random values", input: "{\"arr\":[1,1,19,14,17,14,4,14,1,3,13,8],\"k\":6,\"threshold\":10}" },
  ],
}

export default function WindowAverages() {
  return <GuidedProblemWorkspace definition={definition} renderOverview={() => <OverviewVisual />} renderVisual={({ step }) => {
    const { arr, k, start, sum, target, count, ok } = step.snapshot
    const inWindow = i => start !== null && start !== undefined && i >= start && i < start + k
    return <>
      <div role="img" aria-label="Array with current window" style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
        {arr.map((value, i) => <div key={i} data-index={i} style={{
          minWidth: 44, padding: 12, boxSizing: 'border-box', textAlign: 'center', fontFamily: 'monospace', color: 'var(--text)',
          border: `${inWindow(i) ? 2 : 1}px solid ${inWindow(i) ? 'var(--primary)' : 'var(--border)'}`,
          background: inWindow(i) ? (ok === false ? 'color-mix(in srgb, var(--error) 22%, var(--surface2))' : ok ? 'color-mix(in srgb, var(--success) 22%, var(--surface2))' : 'color-mix(in srgb, var(--primary) 22%, var(--surface2))') : 'var(--surface2)',
        }}><div>{value}</div><small>{i}{start === i ? ' l' : ''}{start !== null && start !== undefined && start + k - 1 === i ? ' r' : ''}</small></div>)}
      </div>
      <p>Target sum: <strong>{target}</strong>{sum !== null && sum !== undefined ? <> · window sum: <strong>{sum}</strong></> : null} · counted: <strong>{count}</strong></p>
    </>
  }} renderReasoning={() => <>
    <p><strong>No division:</strong> an average of at least the threshold means the sum is at least k times the threshold, so only integer sums are compared.</p>
    <p><strong>Sliding:</strong> the next window differs from the current one by a single value leaving and a single value entering.</p>
  </>} />
}
