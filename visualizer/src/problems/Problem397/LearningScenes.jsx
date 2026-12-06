// Scenes for the guided story. Every picture is drawn from the frames of the run the walkthrough uses.
import { buildTrace } from './algorithm.js'

// Each scene id maps to the trace phases it draws. The ids are used by the story stages.
export const SCENE_PHASES = {
  'ir-start': ['init'],
  'ir-loop-test': ['check'],
  'ir-halve': ['halve'],
  'ir-odd-choice': ['subtract', 'add'],
  'ir-count': ['count'],
  'ir-done': ['done'],
}

// Example used only when the current input never reaches a step. Its frames are labelled as an example.
const SAMPLE_INPUT = 7

function framesFor(run, id) {
  const phases = SCENE_PHASES[id] ?? []
  return run.frames.filter(frame => phases.includes(frame.phase))
}

// Uses the run's own frames when the step happens; otherwise uses the example run and says so.
function chooseFrames(run, id) {
  const own = framesFor(run, id)
  if (own.length) return { frames: own, note: null }
  const sample = buildTrace(SAMPLE_INPUT)
  return {
    frames: sample.frames.filter(frame => SCENE_PHASES[id].includes(frame.phase)),
    note: `This step does not run for n = ${run.input}. The example below uses n = ${SAMPLE_INPUT}.`,
  }
}

const LOW_BITS = 2

// The binary digits of n. The two low bits decide the odd-number rule, so they are highlighted.
function Bits({ bits }) {
  return <span aria-label={`binary ${bits}`} style={{ fontFamily: 'monospace' }}>
    {[...bits].map((bit, index) => {
      const low = index >= bits.length - LOW_BITS
      return <span key={index} style={{
        display: 'inline-block', minWidth: 14, textAlign: 'center', margin: 1, padding: '2px 4px', borderRadius: 4,
        border: '1px solid var(--border)',
        background: low ? 'var(--primary)' : 'var(--surface)',
        color: low ? 'var(--on-primary, #fff)' : 'var(--text)',
        fontWeight: low ? 700 : 400,
      }}>{bit}</span>
    })}
  </span>
}

// A value with its binary form, so the reader can see the low bits behind n mod 4.
function Value({ label, n, bits = n.toString(2) }) {
  return <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap', margin: '6px 0' }}>
    <span>{label}</span>
    <strong style={{ fontFamily: 'monospace' }}>{n}</strong>
    <Bits bits={bits} />
    <small>n mod 4 = {n % 4}</small>
  </div>
}

// Shows a replacement as an arrow from the old value to the new one.
function Transition({ from, to, operation }) {
  return <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap', margin: '6px 0' }}>
    <Value label="From" n={from} />
    <span aria-label={operation} style={{ fontWeight: 700 }}>→ {operation} →</span>
    <Value label="To" n={to} />
  </div>
}

// Two options for an odd n. The chosen one is outlined, and the rule for the residue is listed.
function OddOptions({ frame }) {
  const chosen = frame.choice
  const box = (value, label, isChosen) => <span key={label} style={{
    padding: '4px 8px', borderRadius: 6, fontFamily: 'monospace',
    border: isChosen ? '2px solid var(--primary)' : '1px solid var(--border)',
    background: isChosen ? 'var(--primary)' : 'var(--surface)',
    color: isChosen ? 'var(--on-primary, #fff)' : 'var(--text)',
  }}>{label} = {value}</span>
  return <div style={{ display: 'flex', flexDirection: 'column', gap: 6, margin: '6px 0' }}>
    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
      {box(frame.minusOption, `${frame.n} − 1`, chosen === 'subtract')}
      {box(frame.plusOption, `${frame.n} + 1`, chosen === 'add')}
    </div>
    <table style={{ borderCollapse: 'collapse', fontSize: '0.9em' }}>
      <thead><tr><th style={{ textAlign: 'left', padding: '2px 8px' }}>Odd n</th><th style={{ textAlign: 'left', padding: '2px 8px' }}>Rule</th></tr></thead>
      <tbody>
        <tr><td style={{ padding: '2px 8px' }}>n = 3</td><td style={{ padding: '2px 8px' }}>subtract 1 (special case)</td></tr>
        <tr><td style={{ padding: '2px 8px' }}>n mod 4 = 1</td><td style={{ padding: '2px 8px' }}>subtract 1</td></tr>
        <tr><td style={{ padding: '2px 8px' }}>n mod 4 = 3</td><td style={{ padding: '2px 8px' }}>add 1</td></tr>
      </tbody>
    </table>
  </div>
}

// The values reached so far. The last one is the current value.
function PathChips({ path }) {
  return <div aria-label="Path of values" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '6px 0' }}>
    {path.map((value, index) => <span key={index} style={{
      fontFamily: 'monospace', padding: '3px 7px', borderRadius: 4, border: '1px solid var(--border)',
      background: index === path.length - 1 ? 'var(--primary)' : 'var(--surface)',
      color: index === path.length - 1 ? 'var(--on-primary, #fff)' : 'var(--text)',
    }}>{value}</span>)}
  </div>
}

// The visual for one frame of each scene. Every number comes from that frame.
function renderFrame(id, frame) {
  switch (id) {
    case 'ir-start':
      return <Value label="Start with n" n={frame.n} bits={frame.bits} />
    case 'ir-loop-test':
      return <>
        <Value label="Current n" n={frame.n} bits={frame.bits} />
        <p>{frame.compare?.verdict}</p>
      </>
    case 'ir-halve':
      return <Transition from={frame.n} to={frame.next} operation="÷ 2" />
    case 'ir-odd-choice':
      return <>
        <Value label="Odd n" n={frame.n} bits={frame.bits} />
        <OddOptions frame={frame} />
      </>
    case 'ir-count':
      return <>
        <p>Steps so far: <output>{frame.steps}</output></p>
        <PathChips path={frame.path} />
      </>
    case 'ir-done':
      return <>
        <p>Minimum steps: <output>{frame.steps}</output></p>
        <PathChips path={frame.path} />
      </>
    default:
      return null
  }
}

// Scene for one id: one card per frame, in the order the code runs them.
function FrameScene({ run, id }) {
  const { frames, note } = chooseFrames(run, id)
  if (!frames.length) return <p>This step does not run for the current input.</p>
  return <>
    {note && <p><em>{note}</em></p>}
    <ol>{frames.map((frame, index) => <li key={index}>
      <p>{frame.message}</p>
      {renderFrame(id, frame)}
    </li>)}</ol>
  </>
}

// Narration for each beat of a scene. Each beat is one frame of the run, so the text matches the picture.
export function getLearningSteps({ scene, run }) {
  if (!run || !SCENE_PHASES[scene.id]) return []
  return framesFor(run, scene.id).map(frame => ({
    title: scene.title,
    narration: `${frame.why ?? ''} ${frame.message}`.trim(),
    frame,
  }))
}

export default function LearningScenes({ scene, run }) {
  if (!SCENE_PHASES[scene.id]) return <p>{scene.description ?? scene.title}</p>
  return <FrameScene run={run} id={scene.id} />
}
