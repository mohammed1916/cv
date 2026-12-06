// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { buildTrace, code, parseInput } from './algorithm.js'

// Each implementation scene shows the frames of one kind of decision in the search.
const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'init',
  'impl-end-check': frame => frame.phase === 'check',
  'impl-known-letter': frame => frame.phase === 'reuse' || (frame.phase === 'fail' && frame.activeLine === 9),
  'impl-used-piece': frame => frame.phase === 'skip',
  'impl-try-piece': frame => frame.phase === 'assign',
  'impl-undo': frame => frame.phase === 'backtrack',
  'impl-dead-end': frame => frame.phase === 'fail' && frame.activeLine === 16,
  'impl-done': frame => frame.phase === 'done',
}

const IMPLEMENTATION_TEXT = {
  'impl-start': 'Start with an empty mapping and no used pieces, at the first pattern letter and the first character of the text.',
  'impl-end-check': 'When every pattern letter has a piece, the text must also be used up exactly. A leftover character means this branch is not a match.',
  'impl-known-letter': 'If the letter already has a piece, the text must continue with that same piece. The code only checks that spelling and moves on, so no new choice is made.',
  'impl-used-piece': 'A new letter cannot take a piece that another letter already owns, because two different letters need two different pieces. The loop skips that piece and tries a longer one.',
  'impl-try-piece': 'The letter takes the next piece of text and the piece is marked as used. Then the search continues with the next pattern letter.',
  'impl-undo': 'The deeper search failed, so the choice is removed. The letter loses its piece, the piece becomes free again, and the loop tries a longer piece.',
  'impl-dead-end': 'Every piece that starts at this position has been tried for this letter and none works. The call returns false to its caller, which must undo its own choice.',
  'impl-done': 'The first call has returned. Its answer is the answer to the whole problem.',
}

// Narration for every concept scene. Each beat is two to three sentences.
export const SCENE_TEXT = {
  'input-output': 'The input is a pattern of lowercase letters and a text of lowercase letters, separated by a space. The answer is yes when the text can be cut into pieces so that each pattern letter gets one non-empty piece, equal letters get equal pieces, and different letters get different pieces.',
  'req-one-to-one': 'The mapping must work in both directions. Two equal letters must stand for the same piece, and two different letters must never stand for the same piece. So the check is one-to-one, not just one-way.',
  'req-cut-choice': 'Where each piece ends is a real choice. For a letter that is not mapped yet, every end position after its start is a possible piece. The search has to consider all of them.',
  'edge-two-letters-same-piece': 'With the pattern ab and the text aa, the two letters would both need a piece. The only way to cut aa into two pieces gives a and a, which are equal, so the answer is no. This shows why different letters must get different pieces.',
  'edge-reuse-forces-cut': 'With the pattern aba and the text dogcatdog, the second a is already known as dog. The text then must read dog again, which fixes the cut and leaves no further freedom.',
  'intuition-try-then-undo': 'We try a piece, go deeper, and if the deeper search fails we undo the piece. This is the same idea as trying a route through a maze and walking back to the last junction.',
  'chosen-strategy': 'The search keeps one mapping and one set of used pieces, and changes them only while it goes forward and backward. It tries every valid piece for each unmapped letter, so the answer is exact even though the time can be exponential in the pattern length.',
}

// Own sample for scenes when the current run does not reach a frame of that kind.
const SAMPLE = { pattern: 'ab', text: 'dogcat' }

const NO_STEP_TEXT = 'This case does not reach that decision for the current input.'

function frameCandidates(run, scene) {
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  return filter ? run.frames.filter(filter) : null
}

// Returns the beats of one scene. Implementation scenes get one beat per matching frame.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const frames = frameCandidates(run, scene)
  if (frames) {
    return frames.map(frame => ({ title: scene.title, narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.why}`, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

const cell = (active, extra = {}) => ({
  display: 'inline-block', padding: '3px 6px', borderRadius: 4, fontFamily: 'monospace', fontSize: 14,
  border: active ? '2px solid #f59e0b' : '1px solid var(--border)',
  background: active ? '#fef3c7' : 'var(--surface)', color: active ? '#0f172a' : 'var(--text)',
  fontWeight: active ? 700 : 400, ...extra,
})

// Draws the pattern, the text strip, the piece under test, the mapping and the used pieces, all from one frame.
function MappingPicture({ frame, pattern, text }) {
  const start = frame.j ?? 0
  const piece = frame.candidate ?? ''
  const pieceEnd = start + piece.length
  const mapped = Object.entries(frame.mapping)
  const line = code[(frame.activeLine ?? 1) - 1]
  return <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
    <section aria-label="Pattern">
      <small>Pattern letter {frame.i < pattern.length ? frame.i + 1 : pattern.length} of {pattern.length}</small>
      <div style={{ display: 'flex', gap: 4, margin: '4px 0' }}>
        {[...pattern].map((letter, index) => <span key={index} style={cell(index === frame.i, index < frame.i ? { opacity: 0.6 } : {})}>{letter}</span>)}
      </div>
    </section>
    <section aria-label="Text strip">
      <small>Text, position {start} of {text.length}</small>
      <div style={{ display: 'flex', gap: 3, margin: '4px 0', flexWrap: 'wrap' }}>
        {[...text].map((char, index) => {
          const used = index < start
          const inPiece = index >= start && index < pieceEnd
          return <span key={index} style={cell(inPiece, used ? { opacity: 0.45 } : {})}>{char}</span>
        })}
      </div>
    </section>
    <section aria-label="Mapping so far">
      <small>Mapping</small>
      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', margin: '4px 0' }}>
        {mapped.length === 0 ? <em>empty</em> : mapped.map(([letter, word]) => <span key={letter} style={{ padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 5, fontSize: 13 }}><b>{letter}</b> → {word}</span>)}
      </div>
      <small>Used pieces: {frame.used.length ? frame.used.join(', ') : 'none'}</small>
    </section>
    {frame.compare && <p><output>{frame.compare.left.label}: {String(frame.compare.left.value)} {frame.compare.op} {frame.compare.right.label}: {String(frame.compare.right.value)}</output> <small>{frame.compare.verdict}</small></p>}
    {frame.result !== null && frame.result !== undefined && <strong style={{ color: frame.result ? '#15803d' : '#b91c1c' }}>result: {String(frame.result)}</strong>}
    {line && <small aria-label="Current code line">Line {frame.activeLine}: <code>{line.trim()}</code></small>}
  </div>
}

// Shows one concept scene or the implementation picture for the current beat.
export default function LearningScenes({ scene, run, beat }) {
  const frame = beat?.frame
  if (IMPLEMENTATION_FILTERS[scene.id]) {
    if (frame) return <MappingPicture frame={frame} pattern={run.input.pattern} text={run.input.text} />
    const sample = buildTrace(parseInput(`${SAMPLE.pattern} ${SAMPLE.text}`))
    const sampleFrame = sample.frames.find(IMPLEMENTATION_FILTERS[scene.id])
    return sampleFrame
      ? <>
        <p><small>{NO_STEP_TEXT} Sample: pattern {SAMPLE.pattern}, text {SAMPLE.text}.</small></p>
        <MappingPicture frame={sampleFrame} pattern={SAMPLE.pattern} text={SAMPLE.text} />
      </>
      : <p>{NO_STEP_TEXT}</p>
  }
  return <p>{SCENE_TEXT[scene.id] ?? scene.title}</p>
}

export const SCENE_IDS = [
  'input-output',
  'req-one-to-one',
  'req-cut-choice',
  'impl-start',
  'impl-known-letter',
  'impl-used-piece',
  'impl-try-piece',
  'impl-undo',
  'impl-dead-end',
  'impl-end-check',
  'impl-done',
  'edge-two-letters-same-piece',
  'edge-reuse-forces-cut',
  'intuition-try-then-undo',
  'chosen-strategy',
]
