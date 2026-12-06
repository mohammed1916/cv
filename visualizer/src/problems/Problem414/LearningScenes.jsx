// Guided-learning scenes for Problem 414. Every picture is drawn from the frames of the same run the walkthrough uses.
// The scene ids below are used by getLearningSteps and by the default component; the stage that lists them owns the order.

const SCENE_MATCH = {
  'ts-start': frame => frame.phase === 'init',
  'ts-read': frame => frame.phase === 'scan',
  'ts-duplicate': frame => frame.phase === 'skip' && frame.reason === 'duplicate',
  'ts-small': frame => frame.phase === 'skip' && frame.reason === 'small',
  'ts-shift': frame => ['update_first', 'update_second', 'update_third'].includes(frame.phase),
  'ts-result': frame => frame.phase === 'done',
}

const SLOT_STYLE = {
  base: { display: 'flex', flexDirection: 'column', gap: 2, minWidth: 96, padding: '8px 10px', borderRadius: 6, border: '2px solid var(--border)', background: 'var(--surface)', color: 'var(--text)', fontSize: 12 },
  empty: { opacity: 0.6 },
  changed: { borderColor: '#f59e0b', background: '#fef3c7', color: '#92400e' },
}

const CELL_STYLE = {
  base: { display: 'flex', flexDirection: 'column', alignItems: 'center', minWidth: 40, padding: '4px 6px', borderRadius: 6, border: '2px solid var(--border)', background: 'var(--surface)', color: 'var(--text)', fontFamily: 'monospace' },
  seen: { opacity: 0.55 },
  current: { borderColor: '#6366f1', background: '#c7d2fe', color: '#0f172a', fontWeight: 700 },
}

// The values row: the current value is outlined, the values already read are dimmed.
function ValueRow({ values, index }) {
  return <div aria-label="Values" style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
    {values.map((value, i) => {
      const style = { ...CELL_STYLE.base, ...(i === index ? CELL_STYLE.current : {}), ...(index != null && i < index ? CELL_STYLE.seen : {}) }
      return <span key={i} style={style}><small style={{ fontSize: 10 }}>{i}</small><strong>{value}</strong></span>
    })}
  </div>
}

// The three rank slots. The slot named by the current phase is highlighted, so the shift is visible.
function RankSlots({ frame }) {
  const slots = [
    { key: 'first', label: '1st maximum', phase: 'update_first' },
    { key: 'second', label: '2nd maximum', phase: 'update_second' },
    { key: 'third', label: '3rd maximum', phase: 'update_third' },
  ]
  return <div aria-label="Ranks" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 8 }}>
    {slots.map(slot => {
      const value = frame[slot.key]
      const style = { ...SLOT_STYLE.base, ...(value === null ? SLOT_STYLE.empty : {}), ...(frame.phase === slot.phase ? SLOT_STYLE.changed : {}) }
      return <div key={slot.key} style={style}><span>{slot.label}</span><strong style={{ fontFamily: 'monospace', fontSize: 18 }}>{value === null ? '—' : value}</strong></div>
    })}
  </div>
}

// One beat: the values, the slots at that moment, and the comparison the code made (when there is one).
function Beat({ run, frame }) {
  const verdict = frame.compare
    ? <p><output>{frame.compare.left.label} {frame.compare.left.value}</output> {frame.compare.op} <output>{frame.compare.right.label} {frame.compare.right.value}</output>: {frame.compare.verdict}</p>
    : null
  return <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
    <ValueRow values={run.input} index={frame.index} />
    <RankSlots frame={frame} />
    {verdict}
    {frame.phase === 'done' && <p>Result: <output><strong>{frame.third !== null ? frame.third : frame.first}</strong></output>{frame.third === null ? ' (fewer than three distinct values, so the maximum is returned)' : ''}</p>}
  </div>
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const match = SCENE_MATCH[scene.id]
  if (!match) return []
  return run.frames.filter(match).map(frame => ({ title: scene.title, narration: frame.why, frame }))
}

export default function LearningScenes({ scene, run, beat }) {
  if (!run) return <p>Run the input to see this step.</p>
  const frames = run.frames.filter(SCENE_MATCH[scene.id] ?? (() => false))
  if (!frames.length) return <p>This step does not run for the current input.</p>
  // The walkthrough passes the beat it is showing. Without one, the scene shows every matching frame in order.
  const shown = beat?.frame ? [beat.frame] : frames
  return <ol style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 12 }}>
    {shown.map((frame, i) => <li key={i}><Beat run={run} frame={frame} /></li>)}
  </ol>
}
