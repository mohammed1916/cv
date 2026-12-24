import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import { edgeExamples } from './learningSteps.js'

const definition = {
  number: '1619',
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with arr, 20, 40 integers from 0 to 1000 (JSON)',
  url: 'https://leetcode.com/problems/mean-of-array-after-removing-some-elements/',
  complexity: 'O(n log n) time for the sort and O(n) for the sum, with O(n) extra space for the sorted copy.',
  question: "Remove the smallest 5 percent and the largest 5 percent of an array, then return the mean of what remains.",
  approaches: [
    { name: "Sort and trim", intuition: "Sort the values, drop both ends, and average the middle.", time: "O(n log n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Equal values', input: edgeExamples['edge-equal-values'] },
    { label: 'Two outliers', input: edgeExamples['edge-two-outliers'] },
    { label: 'Descending twenty', input: edgeExamples['edge-ordered-twenty'] },
    { label: 'Forty values', input: edgeExamples['edge-forty-values'] },
    { label: 'Mixed twenty', input: JSON.stringify({ arr: [12, 880, 45, 3, 301, 77, 640, 19, 500, 250, 8, 999, 61, 120, 430, 15, 700, 94, 288, 56] }) },
    { label: 'Mixed forty', input: JSON.stringify({ arr: Array.from({ length: 40 }, (_, i) => (i * i * 7 + 3) % 997) }) },
  ],
}

const renderVisual = ({ run, step }) => {
  const snap = step.snapshot
  const values = snap.sorted ?? run.input.arr
  const n = values.length
  const removed = new Set([...snap.removedLow.map(v => `low:${v}`), ...snap.removedHigh.map(v => `high:${v}`)])
  const lowCount = snap.removedLow.length
  const highCount = snap.removedHigh.length
  return <>
    <div role="img" aria-label={snap.sorted ? 'Sorted values' : 'Input values'} style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
      {values.map((value, index) => {
        const dropped = snap.sorted && (index < lowCount || index >= n - highCount)
        const kept = snap.kept && snap.sorted && index >= snap.k && index < n - snap.k
        return <div key={index} data-index={index} style={{
          minWidth: 36, padding: '4px 6px', boxSizing: 'border-box', textAlign: 'center', fontFamily: 'monospace',
          border: '1px solid var(--border)', color: 'var(--text)',
          background: dropped ? 'color-mix(in srgb, var(--error) 25%, transparent)' : kept ? 'color-mix(in srgb, var(--success) 28%, transparent)' : 'transparent', opacity: dropped ? 0.6 : 1,
        }}>{value}{snap.sorted && index === snap.k ? <small> l</small> : null}{snap.sorted && index === n - snap.k - 1 ? <small> r</small> : null}</div>
      })}
    </div>
    <p style={{ color: 'var(--text)' }}>{`Red values are dropped (${lowCount} from the bottom, ${highCount} from the top). Green values are kept. Removed ${lowCount} from the bottom and ${highCount} from the top (${removed.size} values total). Five percent of ${n} is ${snap.k}.`}</p>
    {snap.kept && <output aria-label="Running total">{`Running total ${snap.total} over ${snap.kept.length} kept values`}</output>}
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

export default function TrimmedMeanVisualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisual} renderReasoning={() => <>
    <p><strong>Sort first:</strong> the smallest and largest values are exactly the ones at the two ends of the sorted list, so removing them is just slicing.</p>
    <p><strong>Average what is left:</strong> divide the sum of the kept values by how many were kept, not by the original length.</p>
    <p><strong>Edge notes:</strong> identical values give the same mean whatever is trimmed, duplicates at the trim boundary are counted by position, and unsorted input is sorted before trimming.</p>
  </>} />
}
