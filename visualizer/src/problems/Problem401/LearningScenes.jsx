// Scenes for the guided story. Every picture is drawn from frames of the same run the walkthrough uses.
// Frame phases: init (line 2), hour_bits (line 3), check (line 5), match_found (line 6), done (line 7).

const HOUR_WEIGHTS = [8, 4, 2, 1]
const MINUTE_WEIGHTS = [32, 16, 8, 4, 2, 1]

const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'init',
  'impl-hour': frame => frame.phase === 'hour_bits',
  'impl-check': frame => frame.phase === 'check',
  'impl-match': frame => frame.phase === 'match_found',
  'impl-done': frame => frame.phase === 'done',
}

const IMPLEMENTATION_TEXT = {
  'impl-start': 'Start with an empty list of times. Nothing has been checked yet.',
  'impl-hour': 'The outer loop picks an hour. Its lit hour LEDs are counted once, and that count is reused for all 60 minutes.',
  'impl-check': 'The inner loop adds the lit minute LEDs to the hour count. When the total is not the target, the time is skipped.',
  'impl-match': 'When the total equals the target, the time is formatted as h:mm and appended to the list.',
  'impl-done': 'Both loops have finished, so the list holds every matching time.',
}

const SCENE_TEXT = {
  'input-output': 'The input is one number, the count of LEDs that must be lit. The output is every time from 0:00 to 11:59 that lights exactly that many LEDs.',
  'expected-answer': 'A time is valid when its hour and minute, written in binary, have a combined count of lit LEDs equal to the target. Hours above 11 and minutes above 59 cannot appear.',
  'req-led-weights': 'The hour uses four LEDs worth 8, 4, 2 and 1. The minute uses six LEDs worth 32, 16, 8, 4, 2 and 1. Each lit LED adds one to the count.',
  'chosen-strategy': 'Only 12 hours and 60 minutes exist, so checking every pair is small. Each pair is counted and kept or dropped.',
}

// Scene-to-narration lookup. Implementation scenes add the frame's own reason from the run.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) {
    const frames = run.frames.filter(filter)
    return frames.map(frame => ({ title: scene.title, narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.why}`, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

function LedRow({ weights, value, label }) {
  return <div aria-label={label} style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
    {weights.map(weight => {
      const lit = (value & weight) === weight
      return <span key={weight} style={{
        width: 40, height: 30, borderRadius: 15, display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 11, fontWeight: 700, background: lit ? '#10b981' : 'var(--border)', color: lit ? '#052e16' : '#334155',
      }}>{weight}</span>
    })}
  </div>
}

const timeText = (h, m) => `${h}:${String(m).padStart(2, '0')}`

// Hour frames: only the hour LEDs are lit, since the minute is not chosen yet.
function HourScene({ frame }) {
  return <section aria-label="Hour LEDs">
    <p><strong>Hour {frame.h}</strong></p>
    <LedRow weights={HOUR_WEIGHTS} value={frame.h} label="Hour LEDs" />
    <p>Lit hour LEDs: <output>{frame.hBits}</output></p>
  </section>
}

// Check and match frames: hour and minute LEDs, then the sum compared with the target.
function CandidateScene({ frame, run }) {
  const total = frame.hBits + frame.mBits
  return <section aria-label="Candidate time">
    <p><strong>Candidate {timeText(frame.h, frame.m)}</strong></p>
    <LedRow weights={HOUR_WEIGHTS} value={frame.h} label="Hour LEDs" />
    <LedRow weights={MINUTE_WEIGHTS} value={frame.m} label="Minute LEDs" />
    <p>Lit: {frame.hBits} + {frame.mBits} = <b>{total}</b>, target <b>{run.input}</b></p>
    <p><em>{frame.compare?.verdict}</em></p>
  </section>
}

function ListScene({ frame, run }) {
  return <section aria-label="Times so far">
    <p>Target LEDs: <output>{run.input}</output></p>
    <p>Recorded times ({frame.times.length}):</p>
    {frame.times.length === 0
      ? <p><em>none yet</em></p>
      : <p>{frame.times.join(', ')}</p>}
    <p>Candidates checked: {frame.checked} of 720</p>
  </section>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (IMPLEMENTATION_FILTERS[id]) {
    const frames = run.frames.filter(IMPLEMENTATION_FILTERS[id])
    if (!frames.length) return <p>This step does not run for the current input.</p>
    return <ol>{frames.map((frame, index) => <li key={index}>
      <p>{frame.message}</p>
      {id === 'impl-hour' && <HourScene frame={frame} />}
      {(id === 'impl-check' || id === 'impl-match') && <CandidateScene frame={frame} run={run} />}
      {(id === 'impl-start' || id === 'impl-done') && <ListScene frame={frame} run={run} />}
    </li>)}</ol>
  }

  if (id === 'input-output' || id === 'expected-answer') {
    const last = run.frames[run.frames.length - 1]
    return <>
      <p>{SCENE_TEXT[id]}</p>
      <ListScene frame={last} run={run} />
    </>
  }

  if (id === 'req-led-weights') return <>
    <p>{SCENE_TEXT[id]}</p>
    <LedRow weights={HOUR_WEIGHTS} value={0} label="Hour LED weights" />
    <LedRow weights={MINUTE_WEIGHTS} value={0} label="Minute LED weights" />
  </>

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}
