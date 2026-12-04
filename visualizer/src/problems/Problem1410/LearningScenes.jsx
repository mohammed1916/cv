// Scene visuals for the guided story. Edge scenes use their fixed example; trace scenes use the current run's frames.
import { buildTrace } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

export { getLearningSteps }

const mono = { fontFamily: 'monospace', padding: '4px 8px', border: '1px solid var(--border)', borderRadius: 6, color: 'var(--text)', background: 'var(--surface2)', whiteSpace: 'pre' }

function Pair({ label, input, output }) {
  return <div style={{ display: 'grid', gap: 6 }}>
    <div><small style={{ color: 'var(--text-dim)' }}>Input</small><div><code style={mono}>{input}</code></div></div>
    <div><small style={{ color: 'var(--text-dim)' }}>{label}</small><div><code style={mono}>{output}</code></div></div>
  </div>
}

// The text with the characters of the current frame outlined and the output so far beside it.
function FrameView({ beat, run }) {
  const snapshot = beat.step?.snapshot ?? { text: run.input, span: null, emitted: '' }
  const [from, to] = snapshot.span || [-1, -1]
  return <div style={{ display: 'grid', gap: 8 }}>
    <div aria-label="Original text" style={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
      {[...snapshot.text].map((ch, i) => {
        const inSpan = snapshot.span && i >= from && i < to
        return <span key={i} style={{ ...mono, fontWeight: inSpan ? 700 : 400, borderColor: inSpan ? 'var(--primary)' : 'var(--border)', borderWidth: inSpan ? 2 : 1 }}>{ch}</span>
      })}
    </div>
    <div><small style={{ color: 'var(--text-dim)' }}>Output so far</small><div><code style={mono}>{snapshot.emitted || '(empty)'}</code></div></div>
  </div>
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id
  if (id === 'input-output') return <div style={{ display: 'grid', gap: 8 }}>
    <Pair label="Output" input={JSON.stringify(run.input)} output={JSON.stringify(run.result)} />
  </div>
  if (id === 'expected-answer') return <Pair label="Decoded output" input={JSON.stringify(run.input)} output={JSON.stringify(run.result)} />
  if (edgeExamples[id]) {
    const input = edgeExamples[id]
    return <Pair label="Decoded output" input={JSON.stringify(input)} output={JSON.stringify(buildTrace(input).result)} />
  }
  if (id === 'edge-empty') return <p style={{ color: 'var(--text-dim)' }}>The input must have at least one character.</p>
  if (beat?.step) return <FrameView beat={beat} run={run} />
  return null
}
