import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual';

const definition = {
  number: '2001',
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Rectangles as [width, height] (JSON)',
  url: 'https://leetcode.com/problems/number-of-pairs-of-interchangeable-rectangles/',
  complexity: 'O(n log C) time for the gcd of each rectangle and O(n) map operations.',
  question: "Count pairs of rectangles whose width-to-height ratios are equal.",
  approaches: [
    { name: "Reduced ratio counts", intuition: "Reduce each ratio by its gcd and count equal ratios with a hash map.", time: "O(n log V)", space: "O(n)" },
  ],
  examples: [
    { label: 'Three pairs', input: '[[2,4],[1,2],[3,6],[5,7]]' },
    { label: 'No match', input: '[[2,3],[3,2],[4,5]]' },
  ],
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ step }) => {
    const { rects, index, key, groups, pairs } = step.snapshot
    return <>
      <table aria-label="Rectangles and their ratio keys" style={{ borderCollapse: 'collapse', fontFamily: 'monospace', color: 'var(--text)' }}>
        <tbody>{rects.map(([w, h], i) => <tr key={i} style={{ background: i === index ? 'var(--primary-glow)' : 'transparent' }}>
          <td style={{ border: '1px solid var(--border)', padding: '2px 8px', color: 'var(--text-muted)' }}>[{i}]</td>
          <td style={{ border: '1px solid var(--border)', padding: '2px 8px' }}>{w} x {h}</td>
          <td style={{ border: '1px solid var(--border)', padding: '2px 8px' }}>{i <= index ? (() => { const g = gcdOf(w, h); return `${w / g}/${h / g}` })() : ''}</td>
        </tr>)}</tbody>
      </table>
      <p>Counts by ratio: {groups.length ? groups.map(([k, c]) => `${k}: ${c}`).join(' · ') : 'none yet'}</p>
      <p>Pairs so far: <strong>{pairs}</strong>{key ? `, current ratio ${key}` : ''}.</p>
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

export default function NumberOfInterchangeableRectangles() {
  return <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisual} renderReasoning={() => <p>Two rectangles are interchangeable when their width-to-height ratios match. Reducing each pair by its gcd gives a key that is equal exactly when the ratios are equal.</p>} />
}

function gcdOf(a, b) { return b === 0 ? a : gcdOf(b, a % b) }
