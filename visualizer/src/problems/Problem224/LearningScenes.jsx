// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { phases } from './algorithm'

const PHASE_IDS = phases.map(phase => phase.id)

const CHAR_STYLE = {
  base: { fontFamily: 'monospace', fontWeight: 700, padding: '4px 7px', borderRadius: 6, border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)' },
  seen: { opacity: 0.45 },
  cursor: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', transform: 'scale(1.15)' },
}

const signText = sign => (sign > 0 ? '+1' : '-1')

// The expression with the character being read highlighted. Characters already read are dimmed.
function ExpressionStrip({ text, cursor }) {
  const chars = [...text]
  return <div aria-label="Expression" style={{ display: 'flex', flexWrap: 'wrap', gap: 4, margin: '8px 0' }}>
    {chars.map((ch, index) => {
      const style = index === cursor ? { ...CHAR_STYLE.base, ...CHAR_STYLE.cursor } : index < cursor ? { ...CHAR_STYLE.base, ...CHAR_STYLE.seen } : CHAR_STYLE.base
      return <span key={index} style={style}>{ch === ' ' ? '␠' : ch}</span>
    })}
  </div>
}

// The stack of saved outer totals. The top entry is the most recent '(' and is drawn last.
function SavedTotals({ stack }) {
  if (!stack?.length) return <small>stack is empty</small>
  return <div aria-label="Saved outer totals" style={{ display: 'flex', flexDirection: 'column', gap: 4, margin: '8px 0' }}>
    <span>Saved outer totals (top last):</span>
    {stack.map((entry, index) => <span key={index} style={{ fontFamily: 'monospace', padding: '3px 8px', borderRadius: 6, border: '1px solid var(--border)', background: 'var(--surface)' }}>
      result {entry.result}, sign {signText(entry.sign)}
    </span>)}
  </div>
}

// The running variables at this frame, exactly as the pseudocode names them.
function Registers({ frame }) {
  return <dl aria-label="Variables" style={{ display: 'grid', gridTemplateColumns: 'auto 1fr', gap: '2px 12px', margin: '8px 0' }}>
    <dt>result</dt><dd style={{ margin: 0, fontWeight: 700 }}>{frame.result}</dd>
    <dt>num</dt><dd style={{ margin: 0, fontWeight: 700 }}>{frame.num}</dd>
    <dt>sign</dt><dd style={{ margin: 0, fontWeight: 700 }}>{signText(frame.sign)}</dd>
  </dl>
}

// Draws one frame: where the reader is, the variables, the stack, and the frame's own explanation.
function FrameView({ run, frame }) {
  const text = typeof run.input === 'string' ? run.input : run.input?.s ?? ''
  return <figure style={{ margin: '8px 0' }}>
    <ExpressionStrip text={text} cursor={Math.max(-1, frame.index)} />
    <Registers frame={frame} />
    <SavedTotals stack={frame.stack} />
    <p>{frame.why}</p>
  </figure>
}

// Which frames each scene shows. A phase scene shows every frame of that phase; the outcome scenes show the last frame.
export function framesForScene(scene, run) {
  if (!run?.frames) return []
  if (PHASE_IDS.includes(scene.id)) return run.frames.filter(frame => frame.phase === scene.id)
  if (scene.id === 'input-output' || scene.id === 'expected-answer') return run.frames.slice(-1)
  return []
}

// Narration for the walkthrough. One beat per frame, so the spoken line always matches the picture on screen.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  return framesForScene(scene, run).map(frame => ({ title: scene.title, narration: `${frame.message} ${frame.why}`, frame }))
}

export default function LearningScenes({ scene, run }) {
  const frames = framesForScene(scene, run)
  if (!frames.length) {
    const phase = phases.find(item => item.id === scene.id)
    return <p>{phase ? phase.description : (scene.description || 'This operation is not needed for the current input.')}</p>
  }
  return <>
    {frames.map((frame, index) => <div key={index}>
      <p><strong>{frame.message}</strong></p>
      <FrameView run={run} frame={frame} />
    </div>)}
  </>
}
