// Scenes for the guided story. Every picture is drawn from the frames of the run the walkthrough uses.
import { WINDOW, buildTrace, parseInput } from './algorithm'

// Narration for each scene. Each beat is two to four sentences.
const SCENE_TEXT = {
  'input-output': 'The input is a string of A, C, G and T. The output lists every ten-letter substring that appears more than once. Windows may overlap, and each repeated sequence is listed once.',
  'req-overlap': 'Windows may overlap, so the window starting at position 1 can repeat a window that starts at position 0. Every start position from 0 to length minus 10 is a window to check.',
  init: 'Start with two empty sets. seen remembers the windows already read, and repeated collects the answers. Nothing has been read yet.',
  window: 'Read the ten letters starting at the current position. The highlighted run in the sequence is this window, and the comparison asks whether its exact text is already in seen.',
  repeat: 'The window is already in seen, so it is a repeat. Adding it to repeated keeps one copy, even if it repeats again later.',
  remember: 'The window goes into seen, so any later window with the same ten letters will be found as a repeat.',
  done: 'Every window has been checked. The answer is the repeated set, returned as a list.',
  'edge-short': 'A sequence shorter than ten letters has no window at all, so nothing can repeat. The loop body never runs and the answer is empty.',
  'edge-run': 'In a run of identical letters, every window after the first repeats an earlier one. Each repeated text is still reported only once.',
}

// Authored inputs for the edge scenes. They are our own examples, not statement examples.
const EDGE_INPUTS = {
  'edge-short': 'ACGTAC',
  'edge-run': 'AAAAAAAAAAAAA',
}

const CELL = {
  base: { fontFamily: 'monospace', padding: '2px 4px', borderRadius: 4, border: '1px solid var(--border)', fontSize: 13 },
  kept: { background: 'var(--surface)', color: 'var(--text)' },
  window: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
}

const chip = { fontFamily: 'monospace', fontSize: 12, padding: '3px 6px', borderRadius: 4, border: '1px solid var(--border)' }

// The sequence with the current window highlighted. When no window is active, every letter stays plain.
function SequenceStrip({ letters, start, length }) {
  return <div aria-label="Sequence" style={{ display: 'flex', flexWrap: 'wrap', gap: 2, margin: '8px 0' }}>
    {[...letters].map((letter, index) => {
      const inside = start !== null && index >= start && index < start + length
      return <span key={index} style={{ ...CELL.base, ...(inside ? CELL.window : CELL.kept) }}>{letter}</span>
    })}
  </div>
}

// Shows a set as chips. The current window is outlined, and repeated windows are green.
function SetChips({ label, items, current = null, repeated = false }) {
  return <section aria-label={label} style={{ margin: '8px 0' }}>
    <strong style={{ fontSize: 12 }}>{label} ({items.length})</strong>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, minHeight: 26 }}>
      {items.length === 0 ? <small>none yet</small> : items.map(item => <span key={item} style={{
        ...chip,
        ...(repeated ? { borderColor: '#86efac', background: '#f0fdf4', color: '#15803d', fontWeight: 700 } : {}),
        ...(item === current ? { borderColor: '#0ea5e9', borderWidth: 2 } : {}),
      }}>{item}</span>)}
    </div>
  </section>
}

// The comparison for one window: how many times it was seen before, against the threshold of one.
function Compare({ compare }) {
  if (!compare) return null
  return <p style={{ fontSize: 13 }}>
    {compare.left.label}: <output>{compare.left.value}</output> {compare.op} {compare.right.label.toLowerCase()} <output>{compare.right.value}</output>. {compare.verdict}
  </p>
}

// Draws one trace frame: the sequence with its window, then the sets as they are at that moment.
function FrameView({ run, frame }) {
  const start = frame.window !== null ? frame.i : null
  return <div>
    <SequenceStrip letters={run.input} start={start} length={WINDOW} />
    {frame.window !== null && <p style={{ fontSize: 13 }}>Window {frame.i}: <strong style={{ fontFamily: 'monospace' }}>{frame.window}</strong></p>}
    <Compare compare={frame.compare} />
    <SetChips label="Seen windows" items={frame.seen} current={frame.window} />
    <SetChips label="Repeated windows" items={frame.repeated} repeated />
    <p style={{ fontSize: 13 }}>{frame.message}</p>
  </div>
}

// Shows the frames of one phase for the current run. A phase can run many times, so every matching frame is listed.
function PhaseFrames({ run, phase }) {
  const frames = run.frames.filter(frame => frame.phase === phase)
  if (!frames.length) return <p><em>This step does not run for the current input.</em></p>
  return <ol>{frames.map((frame, index) => <li key={index}><FrameView run={run} frame={frame} /></li>)}</ol>
}

// The overlap rule: the windows of a short sample, each shown with its start position.
function OverlapSample() {
  const sample = 'ACGTACGTACGTA'
  const windows = Array.from({ length: sample.length - WINDOW + 1 }, (_, i) => i)
  return <>
    <SequenceStrip letters={sample} start={null} length={0} />
    <ul>{windows.map(i => <li key={i} style={{ fontFamily: 'monospace' }}>start {i}: {sample.slice(i, i + WINDOW)}</li>)}</ul>
  </>
}

// Edge example: a sample run of its own input, with the answer shown beneath it.
function EdgeExample({ id }) {
  const sample = buildTrace(parseInput(EDGE_INPUTS[id]))
  const last = sample.frames[sample.frames.length - 1]
  return <section aria-label="Edge example">
    <SequenceStrip letters={sample.input} start={null} length={0} />
    <SetChips label="Repeated windows" items={last.repeated} repeated />
    <p style={{ fontSize: 13 }}>Result for this example: <output>{sample.result.length ? sample.result.join(', ') : 'empty list'}</output></p>
  </section>
}

// Keeps only the frames for the scene's phase, so each scene narrates one kind of step.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const text = SCENE_TEXT[scene.id]
  if (!text) return []
  const frames = run.frames.filter(frame => frame.phase === scene.id)
  if (!frames.length) return [{ title: scene.title, narration: text }]
  return frames.map(frame => ({ title: scene.title, narration: `${text} ${frame.why}`, frame }))
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id
  if (id === 'input-output') return <>
    <p>{SCENE_TEXT[id]}</p>
    <p>Result for the current input: <output>{run.result.length ? run.result.join(', ') : 'empty list'}</output></p>
  </>
  if (id === 'req-overlap') return <>
    <p>{SCENE_TEXT[id]}</p>
    <OverlapSample />
  </>
  if (id === 'edge-short' || id === 'edge-run') return <>
    <p>{SCENE_TEXT[id]}</p>
    <EdgeExample id={id} />
  </>
  if (['init', 'window', 'repeat', 'remember', 'done'].includes(id)) return <>
    <p>{SCENE_TEXT[id]}</p>
    <PhaseFrames run={run} phase={id} />
  </>
  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}
