// Scenes for the guided story. Every picture and beat is drawn from the same trace the walkthrough uses.

// Each scene shows the trace frames for one phase of the backtracking search.
const SCENE_PHASES = {
  init: ['init'],
  place: ['place'],
  check: ['check'],
  choose: ['choose'],
  found: ['found'],
  undo: ['undo'],
  done: ['done'],
}

const SCENE_TEXT = {
  init: 'We start with position 1 and no values used. The count begins at zero, and every complete arrangement will add one to it.',
  place: 'Each position needs a value. We try the values 1 to n in order for the current position, while earlier positions keep the values already chosen.',
  check: 'A value is allowed only when it is unused and one of the two numbers divides the other with the position. Each test below is one such check.',
  choose: 'An allowed value goes into the current position and is marked used. The search then moves on to the next position.',
  found: 'When every position has a value, the arrangement is complete and counts toward the total.',
  undo: 'After every continuation with this value has been explored, we remove it and let the position try its next candidate.',
  done: 'Every branch has been explored, so the count is the number of beautiful arrangements.',
}

const CELL = {
  display: 'inline-flex', alignItems: 'center', justifyContent: 'center', minWidth: 34, height: 34,
  margin: 2, borderRadius: 6, border: '1px solid var(--border)', fontFamily: 'monospace',
  background: 'var(--surface)', color: 'var(--text)',
}
const CELL_ACTIVE = { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 }
const CELL_DIM = { opacity: 0.45 }

// Shows positions 1..n, the value placed in each one, and which values are still free.
function Arrangement({ frame }) {
  const positions = Array.from({ length: frame.n }, (_, index) => index + 1)
  return <div role="img" aria-label={`Positions 1 to ${frame.n} with the current arrangement`}>
    <div>
      {positions.map(position => {
        const placed = frame.arrangement[position - 1]
        const isActive = position === frame.pos && frame.phase !== 'found' && frame.phase !== 'done'
        return <span key={position} style={{ ...CELL, ...(isActive ? CELL_ACTIVE : {}) }} title={`Position ${position}`}>
          {placed ?? '·'}
        </span>
      })}
    </div>
    <p><small>Positions 1 to {frame.n} across the top. Each number is the value placed there. A dot means the position is still empty.</small></p>
    <div>
      <small>Used values: </small>
      {positions.map(value => <span key={value} style={{ ...CELL, ...(frame.used.includes(value) ? CELL_ACTIVE : CELL_DIM) }}>{value}</span>)}
    </div>
  </div>
}

// Shows the candidate being tested against the current position.
function Candidate({ frame }) {
  if (frame.candidate == null) return null
  const verdict = frame.compare?.verdict ?? (frame.valid ? 'Allowed.' : 'Not allowed.')
  return <p>
    Value <output>{frame.candidate}</output> at position <output>{frame.pos}</output>: {verdict}
  </p>
}

export default function LearningScenes({ scene, run }) {
  const phases = SCENE_PHASES[scene.id]
  if (!phases || !run) return <p>This step is not available for the current input.</p>
  const frames = run.frames.filter(frame => phases.includes(frame.phase))
  if (!frames.length) return <p>This step does not run for the current input.</p>

  return <>
    <p>{SCENE_TEXT[scene.id]}</p>
    <ol>
      {frames.map((frame, index) => <li key={index}>
        <p>{frame.message}</p>
        <Arrangement frame={frame} />
        <Candidate frame={frame} />
      </li>)}
    </ol>
    <p>Total so far: <output>{run.frames[run.frames.length - 1]?.count ?? 0}</output></p>
  </>
}

// Beats for the guided story: one per real trace frame in the chosen phase.
// Narration comes from the frame's own reasoning text, so each beat matches the trace step it describes.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const phases = SCENE_PHASES[scene?.id]
  if (!phases) return []
  return run.frames
    .filter(frame => phases.includes(frame.phase))
    .map(frame => ({
      title: scene.title ?? scene.id,
      narration: `${SCENE_TEXT[scene.id]} ${frame.why}`,
      frame,
    }))
}
