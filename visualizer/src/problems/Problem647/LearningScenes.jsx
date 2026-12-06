// Guided-story scenes for Problem 647. Every picture and phase beat is drawn from the real
// trace frames in algorithm.js, so seeking backward or forward always shows a true state.

const PHASE_NOTE = {
  'center-odd': 'An odd palindrome has one character at its middle, so the first test is a character against itself.',
  'expand-odd': 'Each match adds one palindrome, and the pointers move one step outward before the next test.',
  'center-even': 'An even palindrome has no middle character, so its two starting pointers sit on neighbouring characters.',
  'expand-even': 'Each match adds one even palindrome, and the pointers move outward in the same way.',
}

// Scene ids map to trace phases (or to fixed text). Unknown ids get a short title-only beat.
const TEXT = {
  'problem-goal': 'You are given a string, and you must count its palindromic substrings. Two substrings at different positions count separately, even when their letters match.',
  'intuition-centres': 'A palindrome reads the same from its middle outward. So instead of testing every substring, start at a middle and grow outward while the two ends agree.',
  'alt-brute-force': 'Brute force tests every substring. With n characters there are about n squared substrings, and each test can take up to n steps, so it is much slower than needed.',
}

const PHASE_OF_SCENE = {
  init: 'init',
  'center-odd': 'center-odd',
  'expand-odd': 'expand-odd',
  'center-even': 'center-even',
  'expand-even': 'expand-even',
  done: 'done',
}

function describeFrame(frame) {
  if (frame.phase === 'expand-odd' || frame.phase === 'expand-even') {
    if (frame.compare?.op === '=') {
      return `${frame.message} ${PHASE_NOTE[frame.phase]}`
    }
    return `${frame.message} ${frame.why}`
  }
  return `${frame.message} ${PHASE_NOTE[frame.phase] ?? ''}`.trim()
}

// Pure data: beats for a scene, each with its real trace frame where one exists.
export function getLearningSteps({ scene, run }) {
  if (!scene) return []
  if (TEXT[scene.id]) return [{ title: scene.title, narration: TEXT[scene.id], frame: null }]
  const phase = PHASE_OF_SCENE[scene.id]
  if (!phase) return [{ title: scene.title, narration: `${scene.title}.`, frame: null }]
  if (!run) return []
  const frames = run.frames.filter(frame => frame.phase === phase)
  if (!frames.length) {
    return [{ title: scene.title, narration: 'This phase has no frames for the current input, because no centre of this kind needs expanding.', frame: null }]
  }
  return frames.map(frame => ({ title: scene.title, narration: describeFrame(frame), frame }))
}

const MATCH = 'color-mix(in srgb, var(--success) 35%, var(--surface2))'
const RANGE = 'color-mix(in srgb, var(--accent, #2563eb) 25%, var(--surface2))'

// Characters as tiles. The active palindrome range is shaded, the centre is outlined, and
// L and R mark the pointers the trace compares.
export default function LearningScenes({ scene, beat, run: sceneRun }) {
  const run = beat?.run ?? sceneRun
  const frame = beat?.frame ?? null
  if (!run) return <p>Enter valid input to see this scene.</p>
  if (!frame) return <p role="status">{beat?.narration ?? 'Nothing to show for this step.'}</p>
  const s = run.input
  const hasPair = frame.l >= 0 && frame.r >= 0 && frame.l < s.length && frame.r < s.length
  const inRange = i => hasPair && i >= frame.l && i <= frame.r
  return <div>
    <div role="img" aria-label="String characters" style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
      {[...s].map((ch, i) => {
        const pointer = [i === frame.l && hasPair ? 'L' : '', i === frame.r && hasPair ? 'R' : ''].filter(Boolean).join('/')
        return <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', minWidth: 30 }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 30, height: 32, boxSizing: 'border-box', fontFamily: 'monospace', fontWeight: 700, color: 'var(--text)', border: i === frame.center ? '2px solid var(--warning, #f59e0b)' : '1px solid var(--border)', background: inRange(i) ? RANGE : 'var(--surface)' }}>{ch}</span>
          <small style={{ color: 'var(--text-muted)' }}>{i}</small>
          <small style={{ minHeight: 14, fontWeight: 800 }}>{pointer}</small>
        </div>
      })}
    </div>
    {frame.compare && <p role="status" style={{ background: frame.compare.op === '=' ? MATCH : 'var(--surface)' }}>
      {frame.compare.left.label} = {frame.compare.left.value}, {frame.compare.right.label} = {frame.compare.right.value}: {frame.compare.verdict}
    </p>}
    <p>Count so far: <strong>{frame.count}</strong></p>
  </div>
}
