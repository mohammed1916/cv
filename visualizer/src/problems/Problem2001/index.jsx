import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import storyguide from './storyGuide.json'
import LearningScenes, { getLearningSteps } from './LearningScenes'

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

export default function NumberOfInterchangeableRectangles() {
  return <GuidedProblemWorkspace definition={definition} storyguide={storyguide} getLearningSteps={getLearningSteps}
    renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />} renderVisual={({ step }) => {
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
  }} renderReasoning={() => <p>Two rectangles are interchangeable when their width-to-height ratios match. Reducing each pair by its gcd gives a key that is equal exactly when the ratios are equal.</p>} />
}

function gcdOf(a, b) { return b === 0 ? a : gcdOf(b, a % b) }
