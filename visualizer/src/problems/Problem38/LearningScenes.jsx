// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
// The term is shown digit by digit; the run being counted is outlined, so the text matches the pseudocode line.

const SCENE_BY_PHASE = {
  'scene-start': frame => frame.phase === 'init',
  'scene-read-term': frame => frame.phase === 'iteration',
  'scene-count-run': frame => frame.phase === 'count_digit',
  'scene-append-run': frame => frame.phase === 'append',
  'scene-finish': frame => frame.phase === 'done',
}

const SCENE_TEXT = {
  'scene-start': 'Term 1 is the single digit "1". Every later term is built from the one before it.',
  'scene-read-term': 'Read the previous term from left to right. Each new term starts empty.',
  'scene-count-run': 'Measure the run of equal digits that starts at the current position.',
  'scene-append-run': 'Write the run length, then its digit, onto the new term.',
  'scene-finish': 'The last term built is the answer.',
}

const CELL = {
  display: 'inline-flex', alignItems: 'center', justifyContent: 'center', minWidth: 26, height: 30,
  fontFamily: 'monospace', fontWeight: 700, borderRadius: 6, border: '1px solid var(--border)',
  background: 'var(--surface)', color: 'var(--text)',
}
const CELL_IN_RUN = { background: 'var(--primary)', color: 'var(--on-primary, #fff)' }

// The previous term, one cell per digit. Positions from i up to j are the run being counted.
function DigitStrip({ label, text, from, to }) {
  if (!text) return <p><em>(empty)</em></p>
  return <div aria-label={label} style={{ display: 'flex', gap: 3, flexWrap: 'wrap', margin: '8px 0' }}>
    {[...text].map((digit, index) => {
      const inRun = from !== undefined && to !== undefined && index >= from && index < to
      return <span key={index} style={{ ...CELL, ...(inRun ? CELL_IN_RUN : null) }}>{digit}</span>
    })}
  </div>
}

function FrameBody({ frame, phase }) {
  if (phase === 'count_digit') {
    return <>
      <DigitStrip label={`Previous term ${frame.source}`} text={frame.source} from={frame.i} to={frame.j} />
      <p>Digit {frame.digit} repeats {frame.count} time{frame.count === 1 ? '' : 's'}, so the run is {frame.count}{frame.digit}.</p>
    </>
  }
  if (phase === 'append') {
    return <>
      <DigitStrip label={`Previous term ${frame.source}`} text={frame.source} from={frame.i} to={frame.j} />
      <p>New term so far: <code>{frame.next || '(empty)'}</code></p>
    </>
  }
  return <>
    {frame.source ? <p>Term text: <code>{frame.source}</code></p> : null}
    {frame.next ? <p>New term: <code>{frame.next}</code></p> : null}
  </>
}

export default function LearningScenes({ scene, run }) {
  const id = scene?.id
  const matches = SCENE_BY_PHASE[id]
  if (!matches) return <p>This scene is not part of Count and Say.</p>

  const frames = (run?.frames ?? []).filter(matches)
  const phase = frames[0]?.phase
  if (!frames.length) return <p>This step does not run for the current input.</p>

  return <>
    <p>{SCENE_TEXT[id]}</p>
    <ol>{frames.map((frame, index) => <li key={index}>
      <p>{frame.message}</p>
      <FrameBody frame={frame} phase={phase} />
    </li>)}</ol>
  </>
}
