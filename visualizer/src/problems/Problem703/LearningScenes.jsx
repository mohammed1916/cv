// Guided-story scenes for Kth Largest Element in a Stream. Every picture is drawn from a frame of buildTrace,
// so the kept values, the compared pair, the dropped value and each answer match the solver exactly.
import { buildTrace } from './algorithm.js'

// Scene ids. This folder has no storyGuide.json yet, so the ids are declared here and exported.
export const SCENES = [
  { id: 'problem-goal', title: 'What each add must answer' },
  { id: 'intuition-keep-k', title: 'Only the k largest can matter' },
  { id: 'build-start', title: 'Keep the k largest starting values' },
  { id: 'build-add', title: 'Offer a new value and read the answer' },
  { id: 'done', title: 'Return every answer' },
  { id: 'edge-duplicates', title: 'Equal values each take a slot' },
  { id: 'edge-empty-start', title: 'Starting with room to fill' },
]

const SCENE_TITLES = Object.fromEntries(SCENES.map(scene => [scene.id, scene.title]))

const TEXT = {
  'problem-goal': 'Numbers arrive one at a time. After each arrival we must report the value that would sit in position k if everything seen so far were lined up from largest to smallest. Repeated numbers count as separate entries.',
  'intuition-keep-k': 'Reason first: once k values larger than some number x have been seen, x can never again be in position k, because new arrivals only push it further down. So we keep just the k largest values. The smallest of those kept values is exactly the kth largest, and a new value only changes anything if it beats that smallest one.',
}

// Authored edge inputs (not from the problem statement). Each expected result list is checked against the solver.
const EDGE_CASES = {
  'edge-duplicates': { input: { k: 2, nums: [3, 3], adds: [3, 1, 6] }, answer: [3, 3, 3] },
  'edge-empty-start': { input: { k: 2, nums: [7], adds: [2, 9, 5] }, answer: [2, 7, 7] },
}

function sceneTitle(scene) {
  return SCENE_TITLES[scene.id] ?? scene.title ?? scene.id
}

function startNarration(frame, input) {
  const { k, nums } = input
  if (!nums.length) return `There are no starting values, so the kept list begins empty with ${k} open slot(s).`
  const dropped = nums.length - frame.top.length
  return `Each of the ${nums.length} starting value(s) is offered in turn. ${dropped > 0 ? `Only the ${k} largest survive; ${dropped} smaller value(s) are discarded because they can never be the kth largest.` : `All of them fit within the ${k} slot(s).`} Kept, smallest first: [${frame.top.join(', ')}].`
}

function addNarration(frame, input) {
  const { k } = input
  const parts = [`New value ${frame.value} arrives.`]
  const c = frame.compare
  if (c && c.left.label === 'New value') {
    parts.push(`All ${k} slot(s) are full, so it is compared with the smallest kept value ${c.right.value}.`)
    if (frame.kept) parts.push(`${frame.value} is larger, so ${frame.evicted} is pushed out and ${frame.value} takes its place in sorted order.`)
    else parts.push(`${frame.value} is not larger, so it cannot reach position ${k}; the kept values stay as they are.`)
  } else if (c) {
    parts.push(`Only ${c.left.value} of ${k} slot(s) are used, so ${frame.value} joins without any comparison.`)
  }
  parts.push(`The first kept value is now ${frame.result}, which is the answer for this add.`)
  return parts.join(' ')
}

function doneNarration(frame) {
  return `Every arriving value has been offered and answered, so the collected answers [${frame.result.join(', ')}] are returned in arrival order.`
}

function beatsFor(frames, title, input) {
  return frames.map(frame => ({
    title,
    narration: frame.phase === 'start' ? startNarration(frame, input) : frame.phase === 'add' ? addNarration(frame, input) : doneNarration(frame),
    frame,
  }))
}

// Pure beat list. Frames always come from buildTrace: the current run, or a checked authored edge input.
export function getLearningSteps({ scene, run }) {
  const id = scene?.id
  const title = sceneTitle(scene ?? {})
  if (TEXT[id]) return [{ title, narration: TEXT[id], frame: null }]
  if (EDGE_CASES[id]) {
    const { input, answer } = EDGE_CASES[id]
    const trace = buildTrace(input)
    if (JSON.stringify(trace.result) !== JSON.stringify(answer)) throw new Error(`Edge scene ${id} expects ${answer}, solver gives ${trace.result}`)
    return beatsFor(trace.frames, title, trace.input).map(beat => ({ ...beat, run: trace }))
  }
  const frames = run?.frames ?? []
  const input = run?.input ?? { k: 0, nums: [], adds: [] }
  if (id === 'build-start') return beatsFor(frames.filter(f => f.phase === 'start'), title, input)
  if (id === 'build-add') return beatsFor(frames.filter(f => f.phase === 'add'), title, input)
  if (id === 'done') return beatsFor(frames.filter(f => f.phase === 'done'), title, input)
  // Unknown scene id: show the whole run so the scene is never empty.
  return beatsFor(frames, title, input)
}

const cell = { display: 'inline-flex', alignItems: 'center', justifyContent: 'center', minWidth: 40, height: 34, padding: '0 6px', margin: 3, borderRadius: 6, border: '1.5px solid currentColor', fontVariantNumeric: 'tabular-nums' }

// Kept slots: k boxes, smallest first; the first box is the kth largest and the new value is highlighted.
function KeptSlots({ input, frame }) {
  const slots = Array.from({ length: input.k }, (_, i) => frame.top[i])
  let newMarked = false
  return <div role="group" aria-label={`Kept values, ${input.k} slot(s), smallest first`}>
    {slots.map((v, i) => {
      const empty = v === undefined
      const isNew = !newMarked && frame.phase === 'add' && frame.kept && v === frame.value
      if (isNew) newMarked = true
      const style = {
        ...cell,
        borderStyle: empty ? 'dashed' : 'solid',
        opacity: empty ? 0.5 : 1,
        background: isNew ? 'var(--primary, #7c3aed)' : i === 0 && !empty ? '#2e7d32' : 'transparent',
        color: isNew || (i === 0 && !empty) ? '#fff' : 'inherit',
      }
      return <span key={i} style={style} title={i === 0 ? 'kth largest' : undefined}>{empty ? '·' : v}</span>
    })}
    <div style={{ fontSize: 12, opacity: 0.75 }}>Green = smallest kept value = kth largest{frame.phase === 'add' && frame.kept ? '; purple = value that just joined' : ''}</div>
  </div>
}

function ComparePanel({ frame }) {
  const c = frame.compare
  if (!c) return null
  return <p aria-label="Comparison">
    <span style={cell}>{c.left.label}: {c.left.value}</span> <strong>{c.op}</strong> <span style={cell}>{c.right.label}: {c.right.value}</span>
    {' '}— {c.verdict}
    {frame.evicted !== null && frame.evicted !== undefined && <> <span style={{ ...cell, textDecoration: 'line-through', opacity: 0.7 }}>{frame.evicted}</span> dropped</>}
  </p>
}

// Arrival row: adds before this frame are marked kept or ignored using their own frames.
function ArrivalRow({ run, frame }) {
  const { adds } = run.input
  const upto = frame.op === null || frame.op === undefined ? -1 : frame.op
  return <div role="group" aria-label="Arriving values">
    {adds.map((v, i) => {
      const f = run.frames[i + 1]
      const seen = i <= upto
      const style = { ...cell, opacity: seen ? 1 : 0.35, outline: i === upto && frame.phase === 'add' ? '2px solid var(--primary, #7c3aed)' : 'none', textDecoration: seen && f && !f.kept ? 'line-through' : 'none' }
      return <span key={i} style={style} title={seen ? (f?.kept ? 'kept' : 'ignored') : 'not yet arrived'}>{v}</span>
    })}
  </div>
}

function BeatView({ beat, run }) {
  const { frame } = beat
  return <li style={{ marginBottom: 14 }}>
    <p><strong>{frame.message}</strong></p>
    <ArrivalRow run={run} frame={frame} />
    <ComparePanel frame={frame} />
    <KeptSlots input={run.input} frame={frame} />
    {frame.phase === 'add' && <p>Answer for this add: <output>{frame.result}</output></p>}
    {frame.phase === 'done' && <p>Answers: <output>[{frame.result.join(', ')}]</output></p>}
    <p>{beat.narration}</p>
  </li>
}

export default function LearningScenes({ scene, run }) {
  const beats = getLearningSteps({ scene, run })
  if (!beats.length) return <p>{run ? 'This step does not occur for the current input.' : 'No valid input.'}</p>
  const pictured = beats.filter(beat => beat.frame)
  if (!pictured.length) return <>{beats.map((beat, index) => <p key={index}>{beat.narration}</p>)}</>
  return <>
    <h3>{beats[0].title}</h3>
    {beats[0].run && <p><em>This scene uses a separate authored input so the case can be seen on its own.</em></p>}
    <ol>{pictured.map((beat, index) => <BeatView key={index} beat={beat} run={beat.run ?? run} />)}</ol>
  </>
}
