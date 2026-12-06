// Scenes for the guided story. Each beat points at a real frame from buildTrace, so the pictures match the solver.

const FOCUS = 'color-mix(in srgb, var(--accent, #0891b2) 30%, var(--surface2))'
const SETTLED = 'color-mix(in srgb, var(--success) 30%, var(--surface2))'
const CLASH = 'color-mix(in srgb, var(--danger, #c0392b) 22%, var(--surface2))'
const DROPPED = 'color-mix(in srgb, var(--text-muted, #888) 20%, var(--surface2))'

// Long runs of matching ends would make dozens of near-identical beats. Show the first few, then one summary beat.
const SHOWN_MATCHES = 3

export function getLearningSteps({ scene, run } = {}) {
  const frames = run?.frames
  if (!Array.isArray(frames) || frames.length === 0) return []
  const s = run.input ?? ''
  const matches = frames.filter(frame => frame.phase === 'match')
  const beats = []
  frames.forEach(frame => {
    if (frame.phase === 'start') {
      beats.push({
        title: 'Point at both ends',
        narration: s.length === 1
          ? 'There is only one letter, so l and r already sit on the same spot and there is nothing to compare.'
          : `l starts on position 0 ("${s[0]}") and r on position ${s.length - 1} ("${s[s.length - 1]}"). A palindrome needs every mirrored pair to agree, so we check pairs from the outside in.`,
        frame,
      })
    } else if (frame.phase === 'match') {
      const k = matches.indexOf(frame)
      const last = k === matches.length - 1
      if (k < SHOWN_MATCHES) {
        beats.push({
          title: `Ends agree: "${frame.compare.left.value}"`,
          narration: `Positions ${frame.l - 1} and ${frame.r + 1} both hold "${frame.compare.left.value}", so this pair needs no deletion. Both pointers step inward, to ${frame.l} and ${frame.r}.`,
          frame,
        })
      } else if (last) {
        const skipped = matches.length - SHOWN_MATCHES
        beats.push({
          title: `${skipped} more matching pair${skipped === 1 ? '' : 's'}`,
          narration: `The same thing repeats ${skipped} more time${skipped === 1 ? '' : 's'}: each pair agrees and the pointers close in. They now sit at ${frame.l} and ${frame.r}.`,
          frame,
        })
      }
    } else if (frame.phase === 'mismatch') {
      const a = s[frame.l]
      const b = s[frame.r]
      beats.push({
        title: `First disagreement: "${a}" vs "${b}"`,
        narration: `Position ${frame.l} has "${a}" but position ${frame.r} has "${b}". Everything outside this pair already matched, so the single allowed deletion has to remove one of these two letters. Removing "${a}" leaves positions ${frame.l + 1} to ${frame.r}, which ${frame.dropLeft ? 'reads the same both ways' : 'still does not mirror'}. Removing "${b}" leaves positions ${frame.l} to ${frame.r - 1}, which ${frame.dropRight ? 'reads the same both ways' : 'still does not mirror'}.`,
        frame,
      })
    } else if (frame.phase === 'done') {
      let narration
      if (frame.dropLeft === undefined) narration = 'The pointers met without a single disagreement, so the word is already a palindrome. No deletion is needed and the answer is true.'
      else if (frame.result) narration = `Deleting the ${frame.skipped === 'left' ? `left letter at position ${frame.l}` : `right letter at position ${frame.r}`} leaves a palindrome, so one deletion is enough and the answer is true.`
      else narration = 'Neither removal fixes the middle section, and a second deletion is not allowed, so the answer is false.'
      beats.push({ title: frame.result ? 'Answer: true' : 'Answer: false', narration, frame })
    }
  })
  return beats
}

// Which positions to draw: everything for short words, otherwise windows around both ends, l and r.
function visibleIndices(n, l, r) {
  if (n <= 32) return Array.from({ length: n }, (_, i) => i)
  const keep = new Set()
  const add = (from, to) => { for (let i = Math.max(0, from); i <= Math.min(n - 1, to); i++) keep.add(i) }
  add(0, 1); add(n - 2, n - 1); add(l - 3, l + 3); add(r - 3, r + 3)
  return [...keep].sort((x, y) => x - y)
}

function Letters({ s, frame }) {
  const { l, r, phase } = frame
  const indices = visibleIndices(s.length, l, r)
  const cells = []
  indices.forEach((i, k) => {
    if (k > 0 && i !== indices[k - 1] + 1) cells.push(<span key={`gap-${i}`} aria-hidden="true" style={{ alignSelf: 'center', color: 'var(--text-muted)' }}>…</span>)
    const settled = i < l || i > r
    const clash = (phase === 'mismatch' || (phase === 'done' && frame.dropLeft !== undefined)) && (i === l || i === r)
    const dropped = phase === 'done' && ((frame.skipped === 'left' && i === l) || (frame.skipped === 'right' && i === r))
    const background = dropped ? DROPPED : clash ? CLASH : i === l || i === r ? FOCUS : settled ? SETTLED : 'var(--surface)'
    const caption = i === l && i === r ? 'l=r' : i === l ? 'l' : i === r ? 'r' : ''
    cells.push(
      <div key={i} style={{ minWidth: 30, padding: '4px 6px', fontFamily: 'monospace', textAlign: 'center', boxSizing: 'border-box', color: 'var(--text)', background, border: i === l || i === r ? '2px solid var(--text)' : '1px solid var(--border)', textDecoration: dropped ? 'line-through' : 'none', opacity: dropped ? 0.6 : 1 }}>
        <div>{s[i]}</div>
        <small style={{ display: 'block', color: 'var(--text-muted)' }}>{i}</small>
        <small style={{ display: 'block', height: 14, fontWeight: 700 }}>{caption}</small>
      </div>,
    )
  })
  return <div role="img" aria-label="Letters with the two pointers" style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>{cells}</div>
}

// The two options tried at the first disagreement, each with the slice that would remain.
function Options({ s, frame }) {
  const clip = text => (text.length > 40 ? `${text.slice(0, 18)}…${text.slice(-18)}` : text)
  const row = (label, slice, ok) => (
    <li style={{ fontFamily: 'monospace' }}>
      {label}: <span>{clip(slice) || '(empty)'}</span> → <strong>{ok ? 'palindrome' : 'not a palindrome'}</strong>
    </li>
  )
  return (
    <ul aria-label="The two deletion options">
      {row(`Remove "${s[frame.l]}" at ${frame.l}`, s.slice(frame.l + 1, frame.r + 1), frame.dropLeft)}
      {row(`Remove "${s[frame.r]}" at ${frame.r}`, s.slice(frame.l, frame.r), frame.dropRight)}
    </ul>
  )
}

export default function LearningScenes({ scene, beat, run: sceneRun }) {
  const run = beat?.run ?? sceneRun
  if (!run?.frames?.length) return <p>Enter valid input to see this scene.</p>
  const frame = beat?.frame ?? run.frames[run.frames.length - 1]
  const s = run.input ?? ''
  return (
    <>
      <Letters s={s} frame={frame} />
      {frame.compare && <p>{frame.compare.left.label} <strong>{frame.compare.left.value}</strong> {frame.compare.op} {frame.compare.right.label} <strong>{frame.compare.right.value}</strong>. {frame.compare.verdict}</p>}
      {frame.dropLeft !== undefined && <Options s={s} frame={frame} />}
      {frame.phase === 'done'
        ? <p role="status">Answer: <strong>{String(frame.result)}</strong></p>
        : <p>l = {frame.l}, r = {frame.r}.</p>}
    </>
  )
}
