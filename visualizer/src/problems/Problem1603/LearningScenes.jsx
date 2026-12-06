// Scenes for the guided story. Narration comes from learningSteps.js; pictures come from the same trace run.
import { getLearningSteps, EDGE_EXAMPLES, implNarration } from './learningSteps'
import { buildTrace, parseInput, code } from './algorithm'

export { getLearningSteps }

const NAMES = ['big', 'medium', 'small']
const SHOWN = 15

// Three counters, one per car type. Free slots are filled cells; the checked type gets a heavy border.
// A rejected check is shown with a red tint, an accepted one with a green tint.
function CounterBank({ left, capacity, type, verdict }) {
  return <div aria-label="Free slots per car type" style={{ display: 'flex', gap: 10, flexWrap: 'wrap', margin: '8px 0' }}>
    {left.map((count, index) => {
      const checked = type === index + 1
      const tint = checked && verdict === false ? 'color-mix(in srgb, var(--error) 22%, transparent)'
        : checked && verdict ? 'color-mix(in srgb, var(--success) 22%, transparent)' : 'transparent'
      const cells = Math.min(count, SHOWN)
      return <div key={index} data-type={index + 1} style={{
        minWidth: 150, padding: 8, boxSizing: 'border-box', fontFamily: 'monospace',
        border: `${checked ? 2 : 1}px solid ${checked ? 'var(--text)' : 'var(--border)'}`, background: tint, color: 'var(--text)',
      }}>
        <div>{NAMES[index]} counter {checked ? '(checked)' : ''}</div>
        <div style={{ display: 'flex', gap: 3, flexWrap: 'wrap', minHeight: 16, margin: '4px 0' }}>
          {Array.from({ length: cells }, (_, cell) => <span key={cell} style={{ width: 10, height: 14, background: 'var(--primary)', borderRadius: 2 }} />)}
          {count === 0 && <small>empty</small>}
        </div>
        <strong>{count}</strong><small> of {capacity[index]} free</small>
      </div>
    })}
  </div>
}

// The line of code this frame is on, so the picture and the code line match.
function CodeLine({ line }) {
  const text = code.find(c => c.line === line)?.text ?? ''
  return <pre aria-label="Active code line" style={{ margin: '6px 0', fontFamily: 'monospace' }}><code>{text}</code></pre>
}

// Shows one trace frame: the code it runs, the counters, and the verdict so far.
function FrameView({ frame, capacity }) {
  return <div>
    <p>{implNarration(frame)}</p>
    <CodeLine line={frame.activeLine} />
    <CounterBank left={frame.snapshot.left} capacity={capacity} type={frame.snapshot.type} verdict={frame.snapshot.verdict} />
    <p>Answers so far: <output>{frame.snapshot.answers.length ? frame.snapshot.answers.map(a => a ? 'true' : 'false').join(', ') : 'none'}</output></p>
  </div>
}

// Requirement scenes: a fixed authored input is traced, and each of its frames is drawn in order.
function EdgeScene({ scene }) {
  const input = EDGE_EXAMPLES[scene.id]
  if (!input) return null
  const run = buildTrace(parseInput(input))
  const capacity = run.input.slots
  return <section aria-label="Edge example">
    <p>Input used here: <code>{input}</code></p>
    {run.frames.filter(f => f.phase !== 'start' && f.phase !== 'done').map((frame, index) => <FrameView key={index} frame={frame} capacity={capacity} />)}
    <p>Result for this example: <output>{run.result.map(a => a ? 'true' : 'false').join(', ')}</output></p>
  </section>
}

export default function LearningScenes({ scene, run }) {
  const beats = getLearningSteps({ scene, run })
  const capacity = run?.input?.slots ?? [0, 0, 0]
  if (scene.id.startsWith('edge-')) return <>
    {beats.map((beat, index) => <p key={index}>{beat.narration}</p>)}
    <EdgeScene scene={scene} />
  </>
  return <>
    {beats.map((beat, index) => <div key={index}>
      <p>{beat.narration}</p>
      {beat.step && <>
        <CodeLine line={beat.step.activeLine} />
        <CounterBank left={beat.step.snapshot.left} capacity={capacity} type={beat.step.snapshot.type} verdict={beat.step.snapshot.verdict} />
      </>}
    </div>)}
  </>
}
