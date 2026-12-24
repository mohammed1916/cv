import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import { buildTrace, parseInput, phases, code, python } from './algorithm'

const definition = {
  number: '1509',
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Array of integers (JSON)',
  url: 'https://leetcode.com/problems/minimum-difference-between-largest-and-smallest-value-in-three-moves/',
  complexity: 'O(n log n) time for the sort, then four constant-time windows.',
  question: "Find the smallest possible gap between the largest and smallest values after at most three changes.",
  approaches: [
    { name: "Sort and check four windows", intuition: "After sorting, the best result keeps a window of length n minus three and tries each of the four ways to trim.", time: "O(n log n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Mixed trims', input: '[12,-4,30,7,19,-8,3]' },
    { label: 'Tight cluster, one far value', input: '[50,51,52,53,300]' },
    { label: 'Negatives and positives', input: '[-6,-2,4,9,11,15,18]' },
    { label: 'Symmetric extremes', input: '[1000,-1000,0,500,-500,250]' },
    { label: 'Shuffled values', input: '[18,-5,22,-9,4,6,11]' },
    { label: 'Twenty values', input: '[-933,-372,-118,-117,290,-517,-803,189,451,921,-745,257,169,272,-589,-652,681,165,707,233]' },
  ],
}

const KEPT = 'color-mix(in srgb, var(--success) 35%, var(--surface2))'
const REMOVED = 'var(--surface)'

const renderVisual = ({ step }) => {
    const { sorted, left, right, best } = step.snapshot
    const hasWindow = left !== null && left !== undefined
    return <>
      <section aria-label="Sorted values">
        <h3>Sorted values: the kept window runs from l to r</h3>
        {sorted ? <div role="img" aria-label="Sorted values" style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {sorted.map((v, i) => {
            const kept = hasWindow && i >= left && i <= right
            return <div key={i} style={{
              minWidth: 44, padding: '4px 8px', fontFamily: 'monospace', textAlign: 'center', boxSizing: 'border-box', color: 'var(--text)',
              border: `${hasWindow && (i === left || i === right) ? 2 : 1}px solid ${hasWindow && (i === left || i === right) ? 'var(--text)' : 'var(--border)'}`,
              background: kept ? KEPT : REMOVED, opacity: hasWindow && !kept ? 0.5 : 1,
            }}>
              <div>{v}</div>
              <small style={{ display: 'block', height: 14, fontWeight: 700, color: 'var(--text-muted)' }}>
                {hasWindow && i === left ? 'l' : ''}{hasWindow && i === right ? 'r' : ''}
              </small>
            </div>
          })}
        </div> : <p>Values are read but not sorted yet.</p>}
      </section>
      {hasWindow && <p>Changes: {left} smallest and {3 - left} largest values are moved into the window. Kept window: l = {left} to r = {right}; width {sorted[right] - sorted[left]}.</p>}
      <p>Narrowest width so far: <strong>{best === Infinity || best === null || best === undefined ? 'none yet' : best}</strong></p>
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

export default function MinDifferenceThreeMoves() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisual} renderReasoning={() => <>
    <p><strong>Three changes remove at most three values.</strong> Changing a value to any other is best when it moves an extreme value inward, so only the smallest and largest values matter.</p>
    <p><strong>Four splits.</strong> Remove a smallest and 3 - a largest, for a from 0 to 3. The kept values are one contiguous window of the sorted list.</p>
  </>} />
}
