// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
// Each scene shows one kind of trace frame, so the picture matches the code line being explained.

// Scene id -> trace phase. The shared wiring can use this to build the scene list.
export const SCENE_PHASES = {
  'encode-start': 'encode_init',
  'encode-word': 'encode_word',
  'encode-done': 'encode_done',
  'decode-start': 'decode_init',
  'decode-find': 'decode_find',
  'decode-take': 'decode_extract',
  'decode-done': 'decode_done',
}

const SCENE_TEXT = {
  'encode-start': 'Encoding begins with an empty string. Every word will be appended to it, one chunk at a time, so nothing is written yet.',
  'encode-word': 'For each word we append its length, then a #, then the word itself. The length tells the decoder exactly how many characters belong to the word, so the word may contain # or digits.',
  'encode-done': 'Every word has been appended. The single encoded string is the result of encoding.',
  'decode-start': 'Decoding starts at position 0 of the encoded string. The read position marks where the next chunk begins.',
  'decode-find': 'From the read position, find the next # and read the digits before it as the length of the next word.',
  'decode-take': 'Skip the #, then take exactly that many characters. Those characters are the next word, and the read position moves past them.',
  'decode-done': 'The read position has reached the end of the encoded string. The decoded words are returned in their original order.',
}

// One step per trace frame whose phase belongs to the scene. Frames carry their own explanation (frame.why).
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const phase = SCENE_PHASES[scene.id]
  if (!phase) return []
  return run.frames
    .filter(frame => frame.phase === phase)
    .map(frame => ({ title: scene.title, narration: `${SCENE_TEXT[scene.id]} ${frame.why}`, frame }))
}

const CHAR_BASE = {
  minWidth: 14, padding: '3px 2px', borderRadius: 3, textAlign: 'center',
  fontFamily: 'monospace', fontSize: 13, background: 'var(--surface)', color: 'var(--text)',
}

const CHIP = {
  padding: '4px 8px', border: '1px solid var(--border)', borderRadius: 6, fontSize: 12,
  fontFamily: 'monospace', background: 'var(--surface)', color: 'var(--text)',
}

const word = text => (text === '' ? '""' : `"${text}"`)

// The encoded string, showing only the characters written so far.
// Purple: the chunk being written or read. Amber: the #. Blue outline: the read position.
function EncodedChars({ run, frame }) {
  const shown = run.encoded.slice(0, frame.shown)
  if (!shown.length) return <p><em>the encoded string is still empty</em></p>
  const { highlight, cursor, hashAt } = frame
  const inHighlight = index => highlight && index >= highlight.start && index < highlight.start + highlight.length
  return <div aria-label="Encoded string" style={{ display: 'flex', flexWrap: 'wrap', gap: 3, margin: '8px 0' }}>
    {[...shown].map((char, index) => <span key={index} style={{
      ...CHAR_BASE,
      ...(inHighlight(index) ? { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 } : {}),
      ...(hashAt === index ? { background: '#fde68a', color: '#0f172a', fontWeight: 700 } : {}),
      ...(cursor === index ? { outline: '2px solid #0ea5e9' } : {}),
    }}>{char === ' ' ? ' ' : char}</span>)}
  </div>
}

// The input words, with the one being written or read marked.
function InputWords({ run, frame }) {
  if (!run.input.length) return <p><em>the input list is empty</em></p>
  return <div aria-label="Input words" style={{ display: 'flex', flexWrap: 'wrap', gap: 4, margin: '8px 0' }}>
    {run.input.map((text, index) => <span key={index} style={{
      ...CHIP,
      ...(frame.word === index ? { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 } : {}),
    }}>{word(text)}</span>)}
  </div>
}

// The words decoded so far, out of the final result.
function DecodedSoFar({ run, frame }) {
  const decoded = run.result.slice(0, frame.decoded)
  return <div aria-label="Decoded so far" style={{ display: 'flex', flexWrap: 'wrap', gap: 4, margin: '8px 0' }}>
    <span>Decoded so far ({decoded.length} of {run.result.length}):</span>
    {decoded.length === 0 ? <em>none yet</em>
      : decoded.map((text, index) => <span key={index} style={CHIP}>{word(text)}</span>)}
  </div>
}

// The loop test in the decode scene, shown as the two numbers it compares.
function LoopCheck({ compare }) {
  return <p aria-label="Loop check">
    {compare.left.label} <output>{compare.left.value}</output> {compare.op} {compare.right.label.toLowerCase()} <output>{compare.right.value}</output>. {compare.verdict}
  </p>
}

// Draws one picture per trace frame of the scene, so each code step shows the state it changes.
export default function LearningScenes({ scene, run }) {
  if (!run) return null
  const steps = getLearningSteps({ scene, run })
  if (!steps.length) return <p>This step does not run for the current input.</p>
  const isDecode = scene.id.startsWith('decode')

  return <ol>{steps.map(({ frame }, index) => <li key={index}>
    <p>{frame.message}</p>
    <InputWords run={run} frame={frame} />
    <EncodedChars run={run} frame={frame} />
    {isDecode ? <>
      {frame.cursor !== null && frame.cursor !== undefined && <p>Read position: <output>{frame.cursor}</output>{frame.hashAt !== null && frame.hashAt !== undefined ? <>, next # at <output>{frame.hashAt}</output></> : null}.</p>}
      {frame.compare && <LoopCheck compare={frame.compare} />}
      <DecodedSoFar run={run} frame={frame} />
    </> : <p>Characters written so far: <output>{frame.shown}</output> of {run.encoded.length}.</p>}
  </li>)}</ol>
}
