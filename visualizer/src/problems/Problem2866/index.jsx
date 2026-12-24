import edgeCaseData from './edgeCaseData.json'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'setup', label: 'Setup', description: 'Prepare the left and right sums.' },
    { id: 'left', label: 'Left', description: 'Cap the towers between the last shorter tower and this peak.' },
    { id: 'right', label: 'Right', description: 'Cap the towers between this peak and the next shorter tower.' },
    { id: 'best', label: 'Peak', description: 'Total the mountain built around each peak.' },
    { id: 'done', label: 'Result', description: 'Report the tallest total.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON {"maxHeights": [4, 2, 6, 3, 1]}',
  url: 'https://leetcode.com/problems/beautiful-towers-ii/',
  complexity: 'O(n) time and O(n) space with monotonic stacks; the full problem allows 10^5 towers. The visualization caps the array at 12 towers.',
  question: "Choose a mountain-shaped sequence of tower heights under given maximums for a long array, and maximize the sum of heights.",
  approaches: [
    { name: "Monotonic stacks from both sides", intuition: "Compute prefix and suffix maxima sums with stacks; the peak is the best combination.", time: "O(n)", space: "O(n)" },
    { name: "Try each peak with a linear scan", intuition: "For each peak, scan outward greedily.", time: "O(n^2)", space: "O(n)" },
  ],
  examples: [
    { label: 'Peak in the middle', input: '{"maxHeights":[4,2,6,3,1]}' },
    { label: 'Two equal tops', input: '{"maxHeights":[7,2,5,5]}' },
    { label: "Single maximum tower", input: "{\"maxHeights\":[20]}" },
    { label: "Five equal heights", input: "{\"maxHeights\":[2,2,2,2,2]}" },
    { label: "Tall tower between short ones", input: "{\"maxHeights\":[1,20,1]}" },
    { label: "Long run: 12 towers", input: "{\"maxHeights\":[7,5,4,16,10,12,14,7,10,5,4,9]}" },
  ],
}

// Towers as bars: the chosen mountain for the current peak is drawn with capped heights; l and r bound the capped run.
function Towers({ run, step }) {
  const h = run.input.maxHeights
  const peak = step.peak
  const capped = h.map((_, k) => {
    if (peak < 0) return null
    if (k === peak) return h[peak]
    const [a, b] = k < peak ? [k, peak] : [peak, k]
    let m = Infinity
    for (let j = a; j <= b; j++) m = Math.min(m, h[j])
    return m
  })
  const max = Math.max(...h)
  return <figure aria-label="Tower heights" style={{ margin: '0 0 12px' }}>
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 6, height: 150, padding: '0 4px', borderBottom: '1px solid var(--text)' }}>
      {h.map((v, k) => {
        const role = k === step.l ? 'l' : k === step.r ? 'r' : k === peak ? 'peak' : ''
        const shown = capped[k] ?? v
        return <div key={k} style={{ flex: 1, textAlign: 'center', color: 'var(--text)' }}>
          <div style={{ height: `${(shown / max) * 120}px`, background: capped[k] !== null && capped[k] < v ? 'var(--surface2)' : 'var(--primary)', border: k === peak ? '2px solid var(--text)' : 'none', borderRadius: '4px 4px 0 0' }} />
          <small>{`[${k}] ${v}${capped[k] !== null && capped[k] !== v ? ` → ${capped[k]}` : ''}`}</small>
          <div><strong>{role}</strong></div>
        </div>
      })}
    </div>
    <figcaption style={{ color: 'var(--text)' }}>{peak < 0 ? 'Bars show maxHeights.' : `Peak ${peak}: shaded bars are capped down to match it. Left sum ${step.left[peak]}, right sum ${step.right[peak]}.`}</figcaption>
  </figure>
}

const renderVisual = ({ run, step }) => <>
    <Towers run={run} step={step} />
    <output aria-label="Best total">{step.best === null ? 'No peak totalled yet' : `Best total so far: ${step.best}`}</output>
    <p role="status" style={{ color: 'var(--text)' }}>{step.message}</p>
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

export default function BeautifulTowersII() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisual} renderReasoning={() => <>
    <p>A mountain has one peak. Going left from the peak, each tower may be lowered but never raised, so the stack of smaller towers gives the cheapest cap for each side.</p>
    <p>For each peak, the left sum and the right sum are computed once from the previous smaller tower, and the best total is kept.</p>
  </>} />
}
