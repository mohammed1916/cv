// Scenes for the guided story. Every picture is drawn from frames of a real trace: the learner's run,
// or a trace built by the same algorithm from a small authored sample.
import { buildTrace } from './algorithm'

// Small invented samples for the edge and intuition scenes. They are not statement examples.
const SAMPLES = {
  'edge-single-letter': 'q',
  'edge-all-same': 'zzzz',
  'edge-all-distinct': 'wxyz',
  'edge-one-block': 'kmmk',
  'edge-nested': 'pqqprsr',
}

// Which trace phase a scene follows. Ids are matched exactly first, then by keyword so that a
// guide with slightly different ids still lands on the right frames.
const PHASE_BY_ID = {
  'impl-last': 'start', 'impl-setup': 'start', 'intuition-last-index': 'start',
  'impl-extend': 'extend', 'intuition-reach': 'extend',
  'impl-cut': 'cut', 'intuition-earliest-cut': 'cut',
  'impl-return': 'done',
}
function phaseFor(id = '') {
  if (PHASE_BY_ID[id]) return PHASE_BY_ID[id]
  if (id.startsWith('edge-') || id.startsWith('problem-') || id.startsWith('requirement') || id.startsWith('alt-') || id.startsWith('select')) return null
  if (/last|setup|init|start/.test(id)) return 'start'
  if (/extend|reach|grow/.test(id)) return 'extend'
  if (/cut|close|split/.test(id)) return 'cut'
  if (/return|done|result|finish/.test(id)) return 'done'
  return null
}

const SCENE_TEXT = {
  'problem-input-output': 'The input is a string of lowercase letters. The output is a list of part lengths: cut the string into consecutive pieces so that no letter shows up in two different pieces, and make as many pieces as possible.',
  'problem-expected-answer': 'For the current string, these are the pieces the algorithm produces. Each colour band is one piece, and the lengths add back up to the full string.',
  'requirement-one-part-per-letter': 'Every copy of a letter must sit inside the same piece. So once a piece contains a letter, it has to stretch at least as far as that letter\'s final copy.',
  'intuition-last-index': 'Only the final copy of each letter matters for where a piece may end, so the first pass writes down one last index per letter.',
  'intuition-reach': 'While scanning, the reach is the furthest last index of any letter seen in the current piece. The piece cannot stop before the reach.',
  'intuition-earliest-cut': 'When the scan index catches up with the reach, nothing inside the piece appears later. Cutting at the earliest such moment leaves the most room for further pieces.',
  'alt-prefix-suffix': 'A slower idea checks every gap: a cut is safe when the letters on the left and the letters on the right share nothing. That rescans the string for each gap, which costs quadratic time.',
  'select-last-index': 'The last-index table answers the same question in one forward scan: a gap is safe exactly when the reach equals the current index.',
  'impl-last': 'The first line builds the table of last positions. Later copies overwrite earlier ones, so each letter keeps its final index.',
  'impl-extend': 'For each index, the reach becomes the larger of the old reach and the last index of the current letter.',
  'impl-cut': 'When the index equals the reach, the piece from start to here is closed, its length is saved, and the next piece starts one step to the right.',
  'impl-return': 'After the last index, every piece has been closed, and the saved lengths are returned.',
  'edge-single-letter': 'A one-letter string is one piece of length 1. Its letter ends where it starts, so the first index already meets the reach.',
  'edge-all-same': 'When every letter is the same, the reach jumps to the final index immediately, so the only cut is at the very end.',
  'edge-all-distinct': 'When no letter repeats, each letter\'s last index is its own index, so the reach never runs ahead and every position is a cut.',
  'edge-one-block': 'If the first letter also appears at the end, the reach covers the whole string from the first step, so there is just one piece.',
  'edge-nested': 'A letter can be wrapped inside another letter\'s span without extending it. The reach only grows when a letter ends further out.',
}

const PIECE_COLORS = ['#be185d', '#2563eb', '#059669', '#d97706', '#7c3aed', '#0891b2']

const cellBase = {
  display: 'inline-grid', justifyItems: 'center', minWidth: 30, padding: '3px 4px',
  border: '1px solid var(--border)', borderRadius: 6, fontFamily: 'monospace',
  background: 'var(--surface2)', color: 'var(--text)',
}

// Closed pieces as [from, to] ranges from the frame's own cut list.
function closedPieces(frame) {
  const pieces = []
  let from = 0
  for (const cut of frame.cuts) { pieces.push([from, cut]); from = cut + 1 }
  return pieces
}

function lastIndexOf(frame, letter) {
  const row = frame.last.find(([c]) => c === letter)
  return row ? row[1] : undefined
}

// The string with indices. Closed pieces get a colour band, the open piece is dashed up to the reach,
// the scan index is filled, and the final copy of the current letter is outlined.
function StringStrip({ text, frame }) {
  const pieces = closedPieces(frame)
  const pieceOf = i => pieces.findIndex(([a, b]) => i >= a && i <= b)
  const open = frame.phase !== 'done' && frame.i >= 0 && pieceOf(frame.i) === -1
  const letterLast = frame.i >= 0 ? lastIndexOf(frame, text[frame.i]) : undefined
  return <div aria-label="String with pieces" style={{ display: 'flex', flexWrap: 'wrap', gap: 4, justifyContent: 'center' }}>
    {[...text].map((ch, i) => {
      const piece = pieceOf(i)
      const inOpen = open && i >= frame.start && i <= frame.end
      const isScan = i === frame.i && frame.phase !== 'done' && frame.phase !== 'start'
      const isTarget = letterLast === i && frame.phase === 'extend'
      const style = { ...cellBase }
      if (piece >= 0) Object.assign(style, { borderBottom: `4px solid ${PIECE_COLORS[piece % PIECE_COLORS.length]}` })
      if (inOpen) Object.assign(style, { borderStyle: 'dashed', borderColor: 'var(--primary)' })
      if (isTarget) Object.assign(style, { outline: '2px solid var(--primary)', outlineOffset: 1 })
      if (isScan) Object.assign(style, { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 })
      return <span key={i} style={style} title={`index ${i}`}>
        <small>{i}</small>
        <strong>{ch}</strong>
        {frame.cuts.includes(i) && <small aria-label="cut">cut</small>}
      </span>
    })}
  </div>
}

// The last-index table, with the current letter's entry highlighted.
function LastTable({ frame, letter }) {
  return <div aria-label="Last index of each letter" style={{ display: 'flex', flexWrap: 'wrap', gap: 4, justifyContent: 'center' }}>
    {frame.last.map(([c, i]) => {
      const hot = c === letter
      return <span key={c} style={{ ...cellBase, display: 'inline-block', background: hot ? 'var(--primary)' : 'var(--surface)', color: hot ? 'var(--on-primary, #fff)' : 'var(--text)' }}>{c} → {i}</span>
    })}
  </div>
}

// The comparison the frame made, if it recorded one.
function Compare({ compare }) {
  if (!compare) return null
  return <p aria-label="Comparison"><code>{compare.left.label} {compare.left.value} {compare.op} {compare.right.label} {compare.right.value}</code> · {compare.verdict}</p>
}

// One full picture of a frame.
function FrameView({ text, frame }) {
  const letter = frame.i >= 0 && frame.phase !== 'done' ? text[frame.i] : undefined
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{frame.message}</strong></p>
    <StringStrip text={text} frame={frame} />
    <LastTable frame={frame} letter={frame.phase === 'start' ? undefined : letter} />
    <Compare compare={frame.compare} />
    <output aria-label="Piece state">
      {frame.phase === 'done' ? `Piece lengths: [${frame.sizes.join(', ')}]` : `Open piece starts at ${frame.start}, reach ${frame.end} · lengths so far: [${frame.sizes.join(', ')}]`}
    </output>
  </div>
}

function sampleRun(id) {
  return SAMPLES[id] ? buildTrace(SAMPLES[id]) : null
}

function beatsFor(frames, scene, text, input) {
  return frames.map(frame => ({ title: scene.title, narration: `${text} ${frame.why ?? frame.message}`.trim(), frame, input }))
}

// Builds the beats for one scene. Each beat points at a real frame of the run, or of an authored sample.
export function getLearningSteps({ scene, run }) {
  const id = scene?.id
  const text = SCENE_TEXT[id] ?? scene?.description ?? ''
  const sample = sampleRun(id)
  if (sample) {
    const frames = sample.frames.filter(f => f.phase === 'cut' || f.phase === 'done' || (f.phase === 'extend' && f.end > f.i))
    return beatsFor(frames, scene, text, sample.input)
  }
  if (!run?.frames?.length) return text ? [{ title: scene.title, narration: text }] : []
  const final = run.frames.at(-1)
  if (id === 'problem-input-output' || id === 'problem-expected-answer' || id === 'select-last-index') {
    return [{ title: scene.title, narration: `${text} ${final.message}`, frame: final, input: run.input }]
  }
  if (id === 'requirement-one-part-per-letter') {
    return [{ title: scene.title, narration: text, frame: run.frames[0], input: run.input }, { title: scene.title, narration: `${text} ${final.message}`, frame: final, input: run.input }]
  }
  const phase = phaseFor(id)
  if (phase) {
    let frames = run.frames.filter(f => f.phase === phase)
    // The reach intuition focuses on the steps where the reach actually moves.
    if (id === 'intuition-reach') {
      const growing = frames.filter(f => f.compare?.verdict?.startsWith('The reach grows'))
      if (growing.length) frames = growing
    }
    return beatsFor(frames, scene, text, run.input)
  }
  return text ? [{ title: scene.title, narration: text }] : []
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene?.id
  const text = SCENE_TEXT[id] ?? scene?.description ?? scene?.title
  const sample = sampleRun(id)
  const input = beat?.input ?? sample?.input ?? run?.input ?? ''
  const frame = beat?.frame ?? (sample ?? run)?.frames?.at(-1)
  if (!frame) return <p>{text}</p>
  return <>
    <p>{text}</p>
    {sample && <p><small>Sample string: <code>"{input}"</code></small></p>}
    <FrameView text={input} frame={frame} />
  </>
}
