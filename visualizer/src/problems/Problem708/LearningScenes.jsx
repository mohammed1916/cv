// Scenes for the guided story of Problem 708. Every picture is drawn from buildTrace frames: the circular
// list in head order, the prev/cur pointer pair, the gap comparison, and the cycle read back from the head.
// Examples here are authored for this site.
import LinkedListLane from '../../components/shared/LinkedListLane'
import { buildTrace } from './algorithm.js'

// Authored examples, one per case the gap test must tell apart.
const EXAMPLES = {
  midGap: { input: { values: [10, 14, 18, 3, 6], insert: 12 }, label: 'The value 12 lands inside an ordinary gap, between 10 and 14.' },
  wrapHigh: { input: { values: [4, 9, 11, 1], insert: 15 }, label: 'The value 15 is larger than everything, so it goes across the wrap, after 11 and before 1.' },
  wrapLow: { input: { values: [4, 9, 11, 1], insert: -3 }, label: 'The value -3 is smaller than everything, so it also goes across the wrap, after 11 and before 1.' },
  allEqual: { input: { values: [5, 5, 5], insert: 8 }, label: 'Every value is 5, so no gap ever fits. The walk returns to the head and the value is linked right after it.' },
  empty: { input: { values: [], insert: 7 }, label: 'With no nodes at all, the new node becomes a cycle of one by pointing at itself.' },
}
const traceOf = key => buildTrace(EXAMPLES[key].input)

// Implementation scenes keyed to frame phases.
const PHASE_TEXT = {
  scan: 'prev and cur stand on two neighbours. The code checks whether the new value belongs in the gap between them.',
  insert: 'The gap is chosen. A new node is created, its next takes prev\'s old next, and prev now points at it.',
  done: 'The head never moved, so reading around the cycle from it shows the sorted order with the new value included.',
}
const FALLBACK_KEY = { scan: 'midGap', insert: 'midGap', done: 'midGap' }

// Concept scenes: an authored example and which frame to show.
const EXAMPLE_SCENES = {
  'case-mid-gap': { key: 'midGap', pick: f => f.phase === 'scan' && f.fits },
  'case-wrap-high': { key: 'wrapHigh', pick: f => f.phase === 'scan' && f.fits },
  'case-wrap-low': { key: 'wrapLow', pick: f => f.phase === 'scan' && f.fits },
  'case-all-equal': { key: 'allEqual', pick: f => f.phase === 'insert' },
  'case-empty': { key: 'empty', pick: f => f.phase === 'done' },
}

function framesFor(run, phase) {
  const own = run?.frames?.filter(frame => frame.phase === phase) ?? []
  if (own.length) return { frames: own, input: run.input, borrowed: false }
  const sample = traceOf(FALLBACK_KEY[phase])
  return { frames: sample.frames.filter(frame => frame.phase === phase), input: sample.input, borrowed: true }
}

const beat = (title, narration, frame, input, extra = {}) => ({ title, narration, frame, input, ...extra })

export function getLearningSteps({ scene, run }) {
  if (!run?.frames?.length) return []
  const id = scene?.id ?? ''
  const title = scene?.title ?? 'Insert into a sorted cycle'
  const { values, insert } = run.input

  if (id === 'input-output' || id === 'problem') {
    return [beat(title, `The cycle holds ${values.length ? values.join(', ') : 'no values'}, read from the head. We must add ${insert} so the cycle stays sorted, and hand back the same head.`, run.frames[0], run.input)]
  }
  if (id === 'expected-answer' || id === 'result') {
    return [beat(title, `Reading from the head after the insert gives ${run.result.join(', ')}.`, run.frames.at(-1), run.input)]
  }
  const example = EXAMPLE_SCENES[id]
  if (example) {
    const trace = traceOf(example.key)
    const frame = trace.frames.find(example.pick) ?? trace.frames.at(-1)
    return [beat(title, `${EXAMPLES[example.key].label} ${frame.why}`, frame, trace.input, { exampleKey: example.key })]
  }
  const phase = Object.keys(PHASE_TEXT).find(name => id.toLowerCase().includes(name))
  if (phase) {
    const { frames, input, borrowed } = framesFor(run, phase)
    const note = borrowed ? ' The current input never reaches this step, so an authored sample shows it.' : ''
    return frames.map(frame => beat(title, `${PHASE_TEXT[phase]} ${frame.message}${note}`, frame, input))
  }
  // Default: walk the whole run, one beat per trace frame.
  return run.frames.map(frame => beat(title, `${frame.message} ${frame.why}`, frame, run.input))
}

function FrameCard({ input, frame }) {
  const roles = {}
  if (frame.prev !== null) roles[frame.prev] = 'active'
  if (frame.cur !== null) roles[frame.cur] = 'visited'
  const pointers = []
  if (frame.prev !== null) pointers.push({ label: 'prev', id: frame.prev })
  if (frame.cur !== null) pointers.push({ label: 'cur', id: frame.cur, tone: 'secondary' })
  const headId = frame.nodes.length ? frame.nodes[0].id : null
  return <div style={{ display: 'grid', gap: 10 }}>
    {frame.nodes.length
      ? <LinkedListLane title="Circular list from the head" nodes={frame.nodes} pointers={pointers} roles={roles} cycleTo={headId}
          note={frame.fits === undefined ? undefined : frame.fits ? 'fits here' : 'keep walking'} />
      : <p style={{ color: 'var(--text)' }}>Empty list: node {input.insert} points to itself.</p>}
    {frame.compare && <div aria-label="Gap check" style={{ display: 'flex', gap: 8, alignItems: 'center', justifyContent: 'center', fontFamily: 'monospace', color: 'var(--text)' }}>
      <span style={{ padding: '2px 8px', border: '1px solid var(--border)', borderRadius: 6 }}>prev {frame.compare.left.value}</span>
      <span>≤ {input.insert} ≤ ?</span>
      <span style={{ padding: '2px 8px', border: '1px solid var(--border)', borderRadius: 6 }}>cur {frame.compare.right.value}</span>
      <strong style={{ color: frame.fits ? 'var(--success, #15803d)' : 'var(--muted, #64748b)' }}>{frame.fits ? 'fits' : 'no fit'}</strong>
    </div>}
    <output aria-label="Result" style={{ textAlign: 'center', color: 'var(--text)' }}>
      {frame.result ? `Cycle from head: ${frame.result.join(' → ')}` : `Inserting ${input.insert}`}
    </output>
  </div>
}

export default function LearningScenes({ scene, beat: current, run }) {
  const steps = current?.frame ? [current] : getLearningSteps({ scene, run })
  const step = steps[0]
  if (!step?.frame) return <p>{current?.narration ?? scene?.title}</p>
  return <FrameCard input={step.input} frame={step.frame} />
}
