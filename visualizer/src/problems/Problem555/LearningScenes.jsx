// Scenes for the guided story. Each picture is drawn from one real trace frame of algorithm.js.
import { buildTrace } from './algorithm'

// Text-only scenes. Narration is written for this walkthrough, not copied from any statement.
const TEXT = {
  'problem-goal': [
    'You get a list of short lowercase words. Each word may be used as written or reversed.',
    'The words are joined into a loop, and the loop is cut at one position to read a single string.',
    'The answer is the largest string that any orientation and any single cut can produce.',
  ],
  'intuition-cut-inside': [
    'Reason first: the cut falls inside one word, so that word is split into a suffix and a prefix.',
    'Every other word sits whole in the loop, and it may be used in whichever orientation reads larger.',
    'So the search only needs to try each word as the cut word, in both orientations, at every cut position.',
  ],
}

// Narration added to each frame group. The frame's own message says what happened on that frame.
const PHASE_OF_SCENE = {
  'impl-setup': { phase: 'parse', pick: frame => frame.i === null, note: 'The best string starts empty, so the first candidate always wins.' },
  'impl-rest': { phase: 'parse', pick: frame => frame.i !== null, note: 'Each other word is replaced by its larger orientation, so the rest is fixed for this choice of cut word.' },
  'impl-choose': { phase: 'split', note: 'The cut word is tried forwards and reversed, so both orientations get a turn.' },
  'impl-cut': { phase: 'rotate', note: 'The candidate reads the cut word from the cut onward, then the rest, then the start of the cut word.' },
  'impl-compare': { phase: 'compare', note: 'Strings compare from the left, so the first differing letter decides the result.' },
  'impl-keep': { phase: 'track_max', note: 'Only a strictly larger candidate replaces the best string.' },
  'impl-done': { phase: 'done', note: 'Every word, orientation and cut has been checked, so the best string is the answer.' },
}

const TEXT_TITLE = { 'problem-goal': 'The goal', 'intuition-cut-inside': 'Where the cut lies' }

// Pure data for the story. Scene ids come from the story guide; unknown ids get a plain title line.
export function getLearningSteps({ scene, run }) {
  if (!scene) return []
  if (TEXT[scene.id]) return [{ title: scene.title ?? TEXT_TITLE[scene.id], narration: TEXT[scene.id].join(' ') }]
  const spec = PHASE_OF_SCENE[scene.id]
  if (!spec) return [{ title: scene.title, narration: `${scene.title}.` }]
  if (!run) return []
  const frames = run.frames.filter(frame => frame.phase === spec.phase && (spec.pick ? spec.pick(frame) : true))
  if (!frames.length) return []
  return frames.map(frame => ({
    title: scene.title,
    narration: `${frame.message} ${spec.note}`,
    frame,
    step: frame,
  }))
}

// Shows the loop as the candidate is built: the cut word split at k, the fixed rest, and the best so far.
function LoopView({ frame }) {
  const { t, k, rest, cand, best } = frame
  if (t === null || t === undefined) {
    return <p>Best string so far: <code>{best || '(empty)'}</code></p>
  }
  const cells = k === null || k === undefined ? null : { head: t.slice(0, k), tail: t.slice(k) }
  const box = { display: 'inline-block', padding: '4px 8px', fontFamily: 'monospace', border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)', marginRight: 6 }
  return <>
    <p>Cut word: <code>{t}</code>{rest !== null && rest !== undefined && <> · Rest of the loop: <code>{rest}</code></>}</p>
    {cells && <div role="img" aria-label="Candidate loop" style={{ marginBottom: 8 }}>
      <span style={{ ...box, background: 'color-mix(in srgb, var(--success) 35%, var(--surface2))' }}>{cells.tail}</span>
      <span style={{ ...box, background: 'var(--surface2)' }}>{rest}</span>
      <span style={{ ...box, background: 'color-mix(in srgb, var(--success) 15%, var(--surface2))' }}>{cells.head}</span>
    </div>}
    {cand !== null && cand !== undefined && <p>Candidate: <strong>{cand}</strong></p>}
    <p>Best so far: <strong>{best || '(empty)'}</strong></p>
  </>
}

export default function LearningScenes({ scene, beat, run: sceneRun }) {
  const run = beat?.run ?? sceneRun
  if (!run && !beat) return <p>Enter valid input to see this scene.</p>
  if (beat?.frame) {
    return <>
      <LoopView frame={beat.frame} />
      {beat.frame.compare && <p role="status">{beat.frame.compare.left.label}: {beat.frame.compare.left.value} {beat.frame.compare.op} {beat.frame.compare.right.label}: {beat.frame.compare.right.value || '(empty)'}. {beat.frame.compare.verdict}</p>}
    </>
  }
  return <p role="status">{beat?.narration ?? 'Nothing to show for this step.'}</p>
}
