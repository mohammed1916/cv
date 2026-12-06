// Guided-story scenes for Optimal Division. Every picture is drawn from the trace frames in
// algorithm.js: the numerator, the denominator chain built so far, and the assembled expression.

const NUMERATOR = 'color-mix(in srgb, var(--accent, #38bdf8) 30%, var(--surface2))'
const CHAIN = 'color-mix(in srgb, var(--success) 30%, var(--surface2))'

// Which trace phases each scene shows. Unknown scene ids fall back to every frame.
const PHASES_OF_SCENE = {
  setup: ['setup'],
  basecase_one: ['basecase_one'],
  basecase_two: ['basecase_two'],
  optimal: ['optimal'],
  compute: ['compute'],
  return: ['return'],
}

// Our own wording for each frame kind, added after the frame's own message.
const NOTE = {
  setup: 'The list length decides which branch the method takes.',
  basecase_one: 'A single value needs no operator at all.',
  basecase_two: 'Two values give exactly one quotient, so no parentheses are needed.',
  optimal: 'Each later value only lowers the denominator chain, which is what raises the quotient.',
  compute: 'Parentheses keep every later value inside the denominator.',
  return: 'The string is the answer.',
}

// Boxes for the numerator and the denominator chain, with the printed expression under them.
function ChainPicture({ frame }) {
  const chain = frame.denominatorSoFar ?? []
  return <>
    {frame.numerator !== null && frame.numerator !== undefined && (
      <div role="img" aria-label="Division chain" style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
        <div style={{ padding: '6px 10px', fontFamily: 'monospace', border: '1px solid var(--border)', background: NUMERATOR, color: 'var(--text)' }}>
          <small style={{ display: 'block', fontWeight: 700, color: 'var(--text-muted)' }}>numerator</small>
          {frame.numerator}
        </div>
        <span aria-hidden="true">/</span>
        <span aria-hidden="true">(</span>
        {chain.map((value, i) => (
          <span key={i} style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            {i > 0 && <span aria-hidden="true">/</span>}
            <span style={{ padding: '6px 8px', fontFamily: 'monospace', border: '1px solid var(--border)', background: CHAIN, color: 'var(--text)' }}>{value}</span>
          </span>
        ))}
        {chain.length > 0 && <span aria-hidden="true">)</span>}
      </div>
    )}
    {frame.expression && <p>Expression so far: <code>{frame.expression}</code></p>}
  </>
}

function narrationFor(frame) {
  return `${frame.message} ${NOTE[frame.phase] ?? ''}`.trim()
}

// Beats for one scene. Each beat carries the trace frame it is drawn from.
export function getLearningSteps({ scene, run }) {
  if (!scene) return []
  if (!run || !Array.isArray(run.frames) || run.frames.length === 0) {
    return [{ title: scene.title, narration: 'Enter a valid array to see this scene.' }]
  }
  const phases = PHASES_OF_SCENE[scene.id]
  const frames = phases ? run.frames.filter(frame => phases.includes(frame.phase)) : run.frames
  if (frames.length === 0) {
    return [{ title: scene.title, narration: 'This input does not reach this part of the method.' }]
  }
  return frames.map(frame => ({ title: scene.title, narration: narrationFor(frame), frame }))
}

export default function LearningScenes({ scene, beat, run }) {
  const frame = beat?.frame
  if (!run) return <p>Enter valid input to see this scene.</p>
  if (!frame) return <p role="status">{beat?.narration ?? 'Nothing to show for this step.'}</p>
  return <>
    <p>Input: <code>[{run.input.join(', ')}]</code></p>
    {frame.phase === 'return' || frame.phase === 'basecase_one'
      ? <p>Result: <strong>{frame.result ?? frame.expression ?? run.result}</strong></p>
      : <ChainPicture frame={frame} />}
    <p role="status">{beat?.narration ?? narrationFor(frame)}</p>
  </>
}
