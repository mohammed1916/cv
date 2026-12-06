// Scene content for the guided story. Narration lives in learningSteps.js; this file only draws it.
// Every picture reads the same trace frames the walkthrough uses: the character pointer, the earlier b count,
// the running cost, and for an a the two candidate costs that the solver compares.
import { useState } from 'react'
import { buildTrace } from './algorithm'
import { EDGE_EXAMPLES, getLearningSteps } from './learningSteps'

export { getLearningSteps }

// The string as a tape. Characters before the pointer are dimmed, the pointer character is highlighted.
function Tape({ s, pointer = -1 }) {
  return <div aria-label="Characters" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0' }}>
    {[...s].map((c, i) => {
      const current = i === pointer
      const done = pointer >= 0 && i < pointer
      return <span key={i} style={{
        minWidth: 34, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6,
        border: '1px solid var(--border)', fontWeight: current ? 700 : 400, opacity: done ? 0.55 : 1,
        background: current ? 'var(--primary)' : c === 'b' ? 'var(--surface-2, var(--surface))' : 'var(--surface)',
        color: current ? 'var(--on-primary, #fff)' : 'var(--text)',
      }}>
        <small style={{ display: 'block', fontSize: 10 }}>{i}</small>{c}
      </span>
    })}
  </div>
}

// Two counters that the scan keeps: earlier b characters and the cheapest cost so far.
function Counters({ bCount, deleted }) {
  return <p aria-label="Scan state">
    Earlier b characters: <output>{bCount}</output> · Cheapest cost so far: <output>{deleted}</output>
  </p>
}

// For an a: the two fixes side by side, with the cheaper one marked as kept.
function FixChoice({ snapshot }) {
  if (snapshot.deleteThis === undefined) return null
  const keepThis = snapshot.deleteThis <= snapshot.deleteEarlierB
  return <div aria-label="Two fixes" style={{ display: 'grid', gap: 4, margin: '6px 0' }}>
    <span data-tone={keepThis ? 'current' : undefined}>Delete this a: cost {snapshot.deleteThis}{keepThis ? ' (kept)' : ''}</span>
    <span data-tone={keepThis ? undefined : 'current'}>Delete the {snapshot.deleteEarlierB} earlier b: cost {snapshot.deleteEarlierB}{keepThis ? '' : ' (kept)'}</span>
  </div>
}

function FrameView({ s, frame }) {
  const snap = frame.snapshot
  const pointer = snap.index ?? (frame.phase === 'done' ? s.length : -1)
  return <>
    <Tape s={s} pointer={pointer} />
    <Counters bCount={snap.bCount} deleted={snap.deleted} />
    {frame.phase === 'update' && snap.char === 'a' && <FixChoice snapshot={snap} />}
    <p>{frame.message}</p>
  </>
}

// A phase has many frames, so a slider steps through them one at a time.
function PhaseStepper({ s, frames }) {
  const [at, setAt] = useState(0)
  if (!frames.length) return <p>No steps in this phase.</p>
  const frame = frames[Math.min(at, frames.length - 1)]
  return <>
    <p>{frames.length} step{frames.length === 1 ? '' : 's'} in this phase.</p>
    {frames.length > 1 && <label>Step <input type="range" min={0} max={frames.length - 1} value={at} onChange={e => setAt(Number(e.target.value))} /> {at + 1} of {frames.length}</label>}
    <FrameView s={s} frame={frame} />
  </>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (EDGE_EXAMPLES[id]) {
    const { label, s, answer } = EDGE_EXAMPLES[id]
    const traced = buildTrace({ s })
    const final = traced.frames.at(-1)?.snapshot
    return <>
      <p>{label}: <code>{s}</code></p>
      <Tape s={s} />
      {final && <Counters bCount={final.bCount} deleted={final.deleted} />}
      <p role="status">Answer: {traced.result} deletion{traced.result === 1 ? '' : 's'}{traced.result === answer ? '' : ' (check the example)'}</p>
    </>
  }

  if (id.startsWith('phase-')) {
    const phase = { 'phase-start': 'start', 'phase-inspect': 'inspect', 'phase-update': 'update', 'phase-done': 'done' }[id]
    const frames = (run?.frames ?? []).filter(frame => frame.phase === phase)
    return <PhaseStepper key={id} s={run?.input?.s ?? ''} frames={frames} />
  }

  const beat = getLearningSteps({ scene, run })[0]
  return <>
    {run?.input?.s && <Tape s={run.input.s} />}
    <p>{beat?.narration ?? scene.title}</p>
  </>
}
