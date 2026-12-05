// Scenes for the guided story. Pictures come from the trace of the current input, or from the short authored inputs in learningSteps.js.
import { buildTrace } from './algorithm.js'
import { edgeExamples, overlapExample } from './learningSteps'
export { getLearningSteps } from './learningSteps'

const STAGES = ['c', 'r', 'o', 'a']
const EMPTY = [0, 0, 0, 0]

const box = { display: 'grid', justifyItems: 'center', gap: 2, padding: '6px 10px', border: '1px solid var(--border)', borderRadius: 8, background: 'var(--surface)', color: 'var(--text)' }

function cellStyle(on, bad = false) {
  return {
    minWidth: 28, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6,
    border: '1px solid var(--border)', fontWeight: on || bad ? 700 : 400,
    background: bad ? 'var(--danger, #b3261e)' : on ? 'var(--primary)' : 'var(--surface)',
    color: on || bad ? 'var(--on-primary, #fff)' : 'var(--text)',
  }
}

// One entry per letter of the input: the state after that letter, or the check frame that rejected it.
function perLetter(run) {
  const last = new Map()
  for (const frame of run.frames) {
    const idx = frame.snapshot.current
    if (idx >= 0 && frame.phase !== 'result') last.set(idx, frame)
  }
  return [...run.input].map((letter, idx) => {
    const frame = last.get(idx)
    return {
      idx,
      letter,
      reached: Boolean(frame),
      invalid: frame?.phase === 'check',
      frogs: frame ? frame.snapshot.frogs : 0,
      waiting: frame ? frame.snapshot.waiting : EMPTY,
    }
  })
}

// The sound stream: letters in order. `at` marks the letter being read, `badAt` the letter that is rejected.
function Stream({ items, at = -1, badAt = -1 }) {
  if (items.length > 60) {
    return (
      <div aria-label="Sound stream" style={{ display: 'flex', flexWrap: 'wrap', gap: 1, margin: '8px 0' }}>
        {items.map(item => <span key={item.idx} title={`${item.idx + 1}: ${item.letter}`} style={{
          width: 3, height: 16, border: '1px solid var(--border)',
          background: item.invalid ? 'var(--danger, #b3261e)' : item.reached ? 'var(--primary)' : 'var(--surface)',
        }} />)}
      </div>
    )
  }
  return (
    <div aria-label="Sound stream" style={{ display: 'flex', flexWrap: 'wrap', gap: 4, justifyContent: 'center', margin: '8px 0' }}>
      {items.map(item => <span key={item.idx} style={{ ...cellStyle(item.idx === at, item.idx === badAt), opacity: item.reached ? 1 : 0.4 }}>{item.letter}</span>)}
    </div>
  )
}

// Frogs mid-croak after each letter. The tallest bar is the peak, which is the answer when the input is valid.
function PeakBars({ items }) {
  const peak = Math.max(0, ...items.map(item => item.frogs))
  const wide = items.length <= 40
  return (
    <figure aria-label="Frogs mid-croak after each letter" style={{ margin: '8px 0' }}>
      <div style={{ display: 'flex', alignItems: 'flex-end', gap: wide ? 6 : 1, height: 96 }}>
        {items.map(item => <span key={item.idx} title={`${item.idx + 1}: ${item.frogs} mid-croak`} style={{
          width: wide ? 22 : 3,
          height: item.frogs ? Math.max(6, Math.round(item.frogs / peak * 80)) : 2,
          borderRadius: 3, border: '1px solid var(--border)',
          background: peak > 0 && item.frogs === peak ? 'var(--primary)' : 'var(--surface2)',
        }} />)}
      </div>
      <figcaption>Most frogs mid-croak at once: <output>{peak}</output></figcaption>
    </figure>
  )
}

// The four waiting counters and the total mid-croak, drawn as boxes.
function Counters({ waiting, label }) {
  const frogs = waiting.reduce((a, b) => a + b, 0)
  return (
    <div aria-label={label} style={{ display: 'flex', gap: 6, flexWrap: 'wrap', justifyContent: 'center', margin: '8px 0' }}>
      {STAGES.map((letter, i) => <div key={letter} style={box}>
        <span style={{ fontFamily: 'monospace' }}>after {letter}</span>
        <small>waiting for {STAGES[i + 1] ?? 'k'}</small>
        <output style={{ fontSize: 22, fontWeight: 700 }}>{waiting[i]}</output>
      </div>)}
      <div style={box}>
        <span>mid-croak</span>
        <small>frogs</small>
        <output style={{ fontSize: 22, fontWeight: 700 }}>{frogs}</output>
      </div>
    </div>
  )
}

// Counter values for the first letters of the input, one row per letter.
function CounterTable({ items, limit = 8 }) {
  const reached = items.filter(item => item.reached)
  const shown = reached.slice(0, limit)
  return (
    <div>
      <table aria-label="Counter values after each letter" style={{ margin: '8px auto', borderCollapse: 'collapse', fontFamily: 'monospace' }}>
        <thead>
          <tr>
            <th>Letter</th>
            {STAGES.map(letter => <th key={letter}>after {letter}</th>)}
            <th>mid-croak</th>
          </tr>
        </thead>
        <tbody>
          {shown.map(item => <tr key={item.idx}>
            <td>{item.idx + 1}. {item.letter}{item.invalid ? ' (invalid)' : ''}</td>
            {item.waiting.map((count, k) => <td key={k} style={{ textAlign: 'center', padding: '2px 8px' }}>{count}</td>)}
            <td style={{ textAlign: 'center' }}>{item.frogs}</td>
          </tr>)}
        </tbody>
      </table>
      {reached.length > limit && <small>First {limit} letters shown.</small>}
    </div>
  )
}

// Two frogs for the overlap example: frog one takes the even positions, frog two the odd ones.
function FrogRows({ text, frogs = 2 }) {
  return (
    <table aria-label="Frogs and their letters" style={{ margin: '8px auto', borderCollapse: 'separate', borderSpacing: 4 }}>
      <tbody>
        {Array.from({ length: frogs }, (_, f) => <tr key={f}>
          <th scope="row">Frog {f + 1}</th>
          {[...text].map((letter, idx) => <td key={idx} style={cellStyle(false)}>{idx % frogs === f ? letter : ''}</td>)}
        </tr>)}
      </tbody>
    </table>
  )
}

function EdgeScene({ id }) {
  const run = buildTrace(edgeExamples[id])
  const items = perLetter(run)
  const bad = items.find(item => item.invalid)?.idx ?? -1
  return <>
    <Stream items={items} badAt={bad} />
    <PeakBars items={items} />
    <p>Result for this example: <output>{run.result}</output></p>
  </>
}

// Trace beat for the implementation scenes: the stream, the counters and the step message.
function StepState({ run, step }) {
  const snap = step.snapshot
  const items = perLetter(run)
  return <>
    <Stream items={items} at={snap.current} badAt={step.phase === 'check' ? snap.current : -1} />
    <p><strong>{step.message}</strong></p>
    <Counters waiting={snap.waiting} label="Waiting counters now" />
    <p>Frogs mid-croak now: {snap.frogs} · largest so far: {snap.best}</p>
    {step.phase === 'result' && <PeakBars items={items} />}
  </>
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id
  if (beat?.step && run) return <StepState run={run} step={beat.step} />
  const narration = <p>{beat?.narration ?? scene.title}</p>
  if (id in edgeExamples) return <>{narration}<EdgeScene id={id} /></>

  if (id === 'input-output') return <>
    <p>Input: a string of the letters c, r, o, a and k. Output: the fewest frogs, or -1.</p>
    {run && <Stream items={perLetter(run)} />}
  </>

  if (id === 'expected-answer') return <>
    <output aria-label="Expected answer">{`Answer for this input: ${run ? run.result : ''}`}</output>
    {run && <PeakBars items={perLetter(run)} />}
  </>

  if (id === 'letter-order-rule') return <>
    <p>A complete croak reads c, r, o, a, k in order.</p>
    <Stream items={perLetter(buildTrace('croak'))} />
  </>

  if (id === 'frog-overlap-rule') {
    const overlap = buildTrace(overlapExample)
    return <>
      <p>Two croaks overlap, so two frogs are needed at once.</p>
      <FrogRows text={overlapExample} />
      <PeakBars items={perLetter(overlap)} />
    </>
  }

  // Intuition, alternatives and the selection step use the current input when there is one, else the overlap example.
  const source = run ?? buildTrace(overlapExample)

  if (id === 'reject-invalid') {
    const items = run ? perLetter(run) : []
    return <>
      {narration}
      {run && <Stream items={items} badAt={items.find(item => item.invalid)?.idx ?? -1} />}
    </>
  }

  if (id === 'waiting-counters') return <>
    {narration}
    <CounterTable items={perLetter(source)} />
  </>

  if (id === 'peak-count') return <>
    {narration}
    <PeakBars items={perLetter(source)} />
  </>

  if (id === 'closing-check') return <>
    {narration}
    <Counters waiting={buildTrace('croak').frames.at(-1).snapshot.waiting} label="Counters after croak" />
    <Counters waiting={buildTrace('croakc').frames.at(-1).snapshot.waiting} label="Counters after croakc" />
  </>

  if (id === 'alt-brute-force') return <>
    {narration}
    <FrogRows text={overlapExample} />
    <small>One candidate split of the letters into two frogs. Brute force tries many such splits.</small>
  </>

  if (id === 'alt-frog-pool') return <>
    {narration}
    <FrogRows text={overlapExample} />
    <small>Each letter scans the pool for a frog that is waiting for it.</small>
  </>

  if (id === 'alt-stage-counters') return <>
    {narration}
    <Counters waiting={perLetter(source)[3].waiting} label="Counters after four letters" />
  </>

  if (id === 'chosen-strategy') return <>
    {narration}
    <PeakBars items={perLetter(source)} />
  </>

  return narration
}
