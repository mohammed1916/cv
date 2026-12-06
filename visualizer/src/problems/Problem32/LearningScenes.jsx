// Scenes for the guided story. Every picture is drawn from one trace frame, so it matches the code line the frame reports.
// The frame carries the stack snapshot, the current index, the popped value and the measured span.

const CELL = {
  base: { width: 28, textAlign: 'center', fontFamily: 'monospace', padding: '4px 0', borderRadius: 6, border: '1px solid var(--border)', position: 'relative' },
  open: { background: 'var(--surface)', color: 'var(--text)' },
  close: { background: 'var(--surface)', color: 'var(--text)' },
  current: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
  inSpan: { background: '#dcfce7', color: '#14532d' },
  onStack: { outline: '2px solid var(--primary)', outlineOffset: -2 },
}

function BracketStrip({ frame }) {
  const chars = [...frame.s]
  if (!chars.length) return <p><em>empty string: the answer is 0</em></p>
  const spanStart = frame.phase === 'calculate_len' && frame.stack.length ? frame.stack[frame.stack.length - 1] + 1 : null
  const spanEnd = frame.phase === 'calculate_len' ? frame.charIdx : null
  return <div aria-label="Bracket string" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0' }}>
    {chars.map((ch, index) => {
      const isCurrent = index === frame.charIdx
      const inSpan = spanStart !== null && index >= spanStart && index <= spanEnd
      const onStack = frame.stack.includes(index)
      const style = {
        ...CELL.base,
        ...(ch === '(' ? CELL.open : CELL.close),
        ...(inSpan ? CELL.inSpan : null),
        ...(onStack ? CELL.onStack : null),
        ...(isCurrent ? CELL.current : null),
      }
      return <span key={index} style={style}>
        <i style={{ position: 'absolute', top: -14, left: 0, right: 0, fontStyle: 'normal', fontSize: 9, textAlign: 'center' }}>{index}</i>
        {ch}
      </span>
    })}
  </div>
}

// The stack is drawn top first. The sentinel -1 is labelled as the base, so the measured span has a visible start.
function IndexStack({ frame }) {
  const top = frame.stack.length - 1
  return <div aria-label="Index stack" style={{ display: 'flex', flexDirection: 'column', gap: 4, margin: '8px 0', minHeight: 40 }}>
    {frame.stack.length === 0 && <em>stack is empty</em>}
    {[...frame.stack].reverse().map((value, position) => <span key={`${position}-${value}`} style={{
      padding: '3px 8px', borderRadius: 4, fontFamily: 'monospace', fontSize: 12, width: 'fit-content',
      border: position === 0 ? '2px solid var(--primary)' : '1px solid var(--border)',
      borderStyle: value === -1 ? 'dashed' : 'solid', background: 'var(--surface)', color: 'var(--text)',
    }}>
      {value === -1 ? '-1 (base)' : value}{position === 0 && top >= 0 ? ' ← top' : ''}
    </span>)}
  </div>
}

// Explains the measured span with the same numbers the trace uses: i - top of stack.
function SpanReadout({ frame }) {
  if (frame.phase !== 'calculate_len' || frame.currentLen === null) return null
  const top = frame.stack[frame.stack.length - 1]
  return <p style={{ margin: '6px 0', fontFamily: 'monospace' }}>
    span = {frame.charIdx} - {top} = {frame.currentLen}
  </p>
}

export default function LearningScenes({ run, frameIndex = 0 }) {
  const frame = run?.frames?.[frameIndex]
  if (!frame) return null
  return <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
    <BracketStrip frame={frame} />
    <IndexStack frame={frame} />
    <SpanReadout frame={frame} />
    <p style={{ margin: 0 }}>Best length so far: <b>{frame.maxLen}</b></p>
    {frame.compare && <p style={{ margin: 0 }}>{frame.compare.verdict}</p>}
    {frame.phase === 'done' && <p role="status" style={{ margin: 0, fontWeight: 700 }}>Longest valid length: {frame.maxLen}</p>}
  </div>
}
