// Scenes for the guided story. Every picture is drawn from the trace frames of the current run, or from an authored example.
import { buildTrace, parseInput } from './algorithm.js'

// Each scene has an id and a title. Implementation scenes take one beat per trace frame of their phases.
export const LEARNING_SCENES = [
  { id: 'input-output', title: 'Input and output' },
  { id: 'expected-answer', title: 'Expected answer' },
  { id: 'impl-start', title: 'Setup' },
  { id: 'impl-pair', title: 'Read a pair' },
  { id: 'impl-check-forward', title: 'Check forward' },
  { id: 'impl-bind', title: 'Record a mapping' },
  { id: 'impl-check-backward', title: 'Check backward' },
  { id: 'impl-conflict', title: 'Conflict' },
  { id: 'impl-done', title: 'Result' },
  { id: 'edge-length', title: 'Different lengths' },
  { id: 'edge-same-letter', title: 'One repeated letter' },
]

// Narration for non-implementation scenes. Written for this page.
const TEXT = {
  'input-output': 'The input is two strings, s on the first line and t on the second. The output is true when every letter of s can be replaced by one letter of t, consistently, to give t. Each letter must always become the same letter, and two different letters of s may not become the same letter of t.',
  'expected-answer': 'For the current input the answer is shown below. The steps that follow show how the two maps are built and where they would first disagree.',
  'edge-length': 'Replacing one letter with one letter never changes the length, so strings of different lengths can never be isomorphic. The check stops before any position is compared.',
  'edge-same-letter': 'When s repeats one letter and t repeats one letter, the two maps only ever hold a single pair each. Both directions agree at every position, so the answer is true.',
}

// Authored example written for this page. It is not a statement example. Used only when the current run never conflicts.
const SAMPLE_BACKWARD_CONFLICT = { s: 'xyz', t: 'pqq' }

const IMPLEMENTATION_PHASES = {
  'impl-start': ['init', 'length', 'setup'],
  'impl-pair': ['pair'],
  'impl-check-forward': ['check'],
  'impl-bind': ['bind'],
  'impl-check-backward': ['reverse'],
  'impl-conflict': ['conflict'],
  'impl-done': ['done'],
}

const EDGE_SAMPLE = { 'edge-same-letter': { s: 'aaaa', t: 'bbbb' } }

function sampleRun(input) {
  return buildTrace(parseInput(`${input.s}\n${input.t}`))
}

// Shows the two strings aligned by position, with the current position highlighted.
function AlignedStrings({ s, t, current, conflict }) {
  return <div aria-label="Aligned strings" style={{ display: 'flex', flexDirection: 'column', gap: 6, margin: '8px 0', overflowX: 'auto' }}>
    {[['s', s], ['t', t]].map(([name, text]) => <div key={name} style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
      <strong style={{ width: 16 }}>{name}</strong>
      {[...text].map((char, index) => {
        const hot = index === current
        const bad = hot && conflict
        return <span key={index} style={{
          display: 'inline-flex', flexDirection: 'column', alignItems: 'center', minWidth: 22, padding: '3px 4px',
          borderRadius: 4, fontFamily: 'monospace', border: '1px solid var(--border)',
          background: bad ? '#fee2e2' : hot ? 'var(--primary)' : 'var(--surface)',
          color: bad ? '#7f1d1d' : hot ? 'var(--on-primary, #fff)' : 'var(--text)',
          fontWeight: hot ? 700 : 400,
        }}>
          {char === ' ' ? '␠' : char}
          <small style={{ fontSize: '0.7em' }}>{index}</small>
        </span>
      })}
    </div>)}
  </div>
}

// One mapping table. The entry under inspection is highlighted, and the entry written by this frame is marked new.
function MapTable({ title, entries, arrow, focusFrom, newFrom }) {
  return <section aria-label={title} style={{ flex: '1 1 160px' }}>
    <h4 style={{ margin: '0 0 4px', fontSize: 12 }}>{title}</h4>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, minHeight: 30, padding: 6, borderRadius: 4, background: 'var(--surface)' }}>
      {entries.length === 0 ? <em style={{ fontSize: 12 }}>empty</em>
        : entries.map(entry => {
          const focus = entry.from === focusFrom
          return <span key={entry.from} style={{
            padding: '3px 7px', borderRadius: 4, fontFamily: 'monospace', fontSize: 12,
            border: `1px solid ${focus ? 'var(--primary)' : '#0ea5e9'}`,
            background: focus ? 'var(--primary)' : '#e0f2fe',
            color: focus ? 'var(--on-primary, #fff)' : '#0c4a6e',
            fontWeight: entry.from === newFrom ? 700 : 400,
          }}>{entry.from} {arrow} {entry.to}{entry.from === newFrom ? ' (new)' : ''}</span>
        })}
    </div>
  </section>
}

// Draws one frame: the aligned pair and both maps. The forward map is keyed by s letters, the backward map by t letters.
function FrameView({ frame, s, t }) {
  const conflict = frame.phase === 'conflict'
  // Lines 10 to 12 of the pseudocode are the backward (t to s) check. Lines 7 to 9 are the forward check.
  const isBackwardStep = frame.activeLine >= 10 && frame.activeLine <= 12
  return <>
    <AlignedStrings s={s} t={t} current={frame.k} conflict={conflict} />
    {frame.a !== null && <p style={{ margin: '4px 0', fontSize: 12 }}>
      Position {frame.k}: <b>{frame.a}</b> ↔ <b>{frame.b}</b>{frame.expected !== null ? <> (earlier: <b>{frame.expected}</b>)</> : null}
    </p>}
    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
      <MapTable title="Map s → t" entries={frame.sToT} arrow="→" focusFrom={isBackwardStep ? null : frame.a} newFrom={frame.phase === 'bind' && !isBackwardStep ? frame.a : null} />
      <MapTable title="Map t → s" entries={frame.tToS} arrow="←" focusFrom={isBackwardStep ? frame.b : null} newFrom={frame.phase === 'bind' && isBackwardStep ? frame.b : null} />
    </div>
  </>
}

function EdgeExample({ id }) {
  const sample = EDGE_SAMPLE[id]
  if (!sample) return null
  const run = sampleRun(sample)
  const last = run.frames.at(-1)
  return <section aria-label="Edge example" style={{ marginTop: 8 }}>
    <p><strong>Example:</strong> s = <code>{sample.s}</code>, t = <code>{sample.t}</code></p>
    <FrameView frame={last} s={sample.s} t={sample.t} />
    <p>Result for this example: <output>{String(run.result)}</output></p>
  </section>
}

// Narrates and draws one beat. A beat is { title, narration, frame? } from getLearningSteps.
export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id

  if (IMPLEMENTATION_PHASES[id]) {
    if (!beat?.frame) return <p>This step does not run for the current input.</p>
    return <>
      <p>{beat.narration}</p>
      <FrameView frame={beat.frame} s={beat.s ?? run.input.s} t={beat.t ?? run.input.t} />
    </>
  }

  if (id === 'input-output') return <>
    <p>{TEXT[id]}</p>
    {run && <p>Input here: <output>s = {run.input.s}</output>, <output>t = {run.input.t}</output></p>}
  </>

  if (id === 'expected-answer') return <>
    <p>{TEXT[id]}</p>
    <p>Answer for this input: <output>{run ? String(run.result) : 'not available'}</output></p>
  </>

  if (id === 'edge-length') return <>
    <p>{TEXT[id]}</p>
    <p><small>Lengths that differ return false on the first line of the check.</small></p>
  </>

  if (id === 'edge-same-letter') return <>
    <p>{TEXT[id]}</p>
    <EdgeExample id={id} />
  </>

  return <p>{beat?.narration ?? TEXT[id] ?? scene.title}</p>
}

// Scene list for the guided story. Each beat carries the trace frame it draws.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const phases = IMPLEMENTATION_PHASES[scene.id]
  if (phases) {
    let source = run
    // The conflict scene falls back to the authored example when the current run never conflicts.
    if (scene.id === 'impl-conflict' && !run.frames.some(frame => frame.phase === 'conflict')) source = sampleRun(SAMPLE_BACKWARD_CONFLICT)
    const frames = source.frames.filter(frame => phases.includes(frame.phase))
    return frames.map(frame => ({
      title: scene.title,
      narration: `${frame.why ?? ''} ${frame.message ?? ''}`.trim(),
      frame,
      s: source.input.s,
      t: source.input.t,
    }))
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
