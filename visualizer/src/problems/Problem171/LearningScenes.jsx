// Guided-story scenes for Problem 171. Each scene is one operation from the code, and every picture
// is drawn from the trace frame that operation produced, so the visual matches the line being explained.

const SCENE_PHASE = {
  'start': 'start',
  'read-letter': 'read',
  'letter-value': 'value',
  'shift-and-add': 'update',
  'result': 'done',
}

const SCENE_LINE = { 'start': 2, 'read-letter': 3, 'letter-value': 4, 'shift-and-add': 5, 'result': 6 }

// One beat per frame of the matching phase. The narration is the frame's own reason, not a copied statement.
export function getLearningSteps({ scene, run }) {
  if (!run?.frames) return []
  const phase = SCENE_PHASE[scene.id]
  if (!phase) return []
  return run.frames
    .filter(frame => frame.phase === phase)
    .map(frame => ({ title: scene.title, narration: frame.why, frame }))
}

function LetterTiles({ title, index, phase }) {
  return <div aria-label="Title letters" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', margin: '8px 0' }}>
    {[...title].map((letter, position) => {
      const current = position === index
      const done = phase === 'done' || (index !== null && index !== undefined && position < index)
      return <span key={position} style={{
        display: 'inline-flex', flexDirection: 'column', alignItems: 'center', minWidth: 40, padding: '6px 8px',
        borderRadius: 6, border: '1px solid var(--border)', fontFamily: 'monospace',
        background: current ? '#fbbf24' : 'var(--surface)', color: current ? '#111827' : 'var(--text)',
        fontWeight: current ? 700 : 400, opacity: !current && !done && phase !== 'start' ? 0.55 : 1,
      }}>
        <strong style={{ fontSize: 18 }}>{letter}</strong>
        <small style={{ fontSize: 10 }}>{done ? 'done' : current ? 'reading' : 'waiting'}</small>
      </span>
    })}
  </div>
}

// Shows the place value of each letter: the letter at position p (counting from the right, from 0) is worth value × 26^p.
function PlaceValues({ title, index }) {
  return <div aria-label="Place values" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', fontSize: 12 }}>
    {[...title].map((_, position) => {
      const power = title.length - position - 1
      return <span key={position} style={{
        padding: '3px 8px', borderRadius: 4, background: 'var(--surface)', border: '1px solid var(--border)',
        outline: index === position ? '2px solid #0ea5e9' : 'none', fontVariantNumeric: 'tabular-nums',
      }}>26<sup>{power}</sup></span>
    })}
  </div>
}

function ValueScene({ frame }) {
  const { letter, value, compare } = frame
  return <figure aria-label={`Value of ${letter}`} style={{ margin: '8px 0' }}>
    <div style={{ display: 'flex', gap: 10, alignItems: 'center', fontFamily: 'monospace' }}>
      <span>{`'${letter}'`} code {compare.left.value}</span>
      <span>{compare.op}</span>
      <span>{`'A'`} code {compare.right.value}</span>
    </div>
    <figcaption style={{ fontSize: 12, color: 'var(--text-muted)' }}>{compare.verdict} Position {value} of the alphabet.</figcaption>
  </figure>
}

// Draws the multiply-and-add as numbers, so the arithmetic in the code line is visible.
function UpdateScene({ frame }) {
  return <div aria-label="Shift and add" style={{ fontFamily: 'monospace', fontSize: 22, fontVariantNumeric: 'tabular-nums' }}>
    <span style={{ padding: '2px 6px', borderRadius: 4, background: 'var(--surface)' }}>{frame.before}</span>
    {' × 26 + '}
    <span style={{ padding: '2px 6px', borderRadius: 4, background: '#fbbf24', color: '#111827' }}>{frame.value}</span>
    {' = '}
    <strong>{frame.result}</strong>
  </div>
}

export default function LearningScenes({ scene, beat, run }) {
  const frame = beat?.frame
  const title = run?.input ?? ''
  const index = frame?.index ?? null
  const phase = frame?.phase ?? 'start'
  return <div className="guided-learning__scene-body" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
    <p style={{ margin: 0, fontSize: 12, color: 'var(--text-muted)' }}>{`Code line ${SCENE_LINE[scene.id] ?? '-'}`}</p>
    <LetterTiles title={title} index={index} phase={phase} />
    {scene.id === 'letter-value' && frame?.compare && <ValueScene frame={frame} />}
    {scene.id === 'shift-and-add' && frame && <UpdateScene frame={frame} />}
    {scene.id !== 'shift-and-add' && <PlaceValues title={title} index={index} />}
    <p aria-label="Running result" style={{ margin: 0, fontSize: 28, fontWeight: 700, fontVariantNumeric: 'tabular-nums' }}>
      {`Result ${frame?.result ?? 0}`}
    </p>
  </div>
}
