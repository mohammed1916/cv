// Guided-story scenes for Design Linked List. Every picture is a frame produced by buildTrace,
// so the nodes, the prev/cur/new/doomed pointers and the operation log match the solver exactly.
import ListPointerView from '../../components/shared/ListPointerView'
import { buildTrace, code } from './algorithm.js'

// Scene ids. This folder has no storyGuide.json yet, so the ids are declared here and exported.
export const SCENES = [
  { id: 'problem-goal', title: 'What the list must support' },
  { id: 'intuition-sentinel', title: 'Why a dummy node before the head helps' },
  { id: 'build-start', title: 'Start with only the dummy node' },
  { id: 'walk-prev', title: 'Walk prev to the node before the target' },
  { id: 'insert-splice', title: 'Insert: create, point forward, then link in' },
  { id: 'delete-splice', title: 'Delete: hold the node, then skip it' },
  { id: 'get-read', title: 'get: read the value at the index' },
  { id: 'invalid-index', title: 'An index outside the list changes nothing' },
  { id: 'done', title: 'The final list' },
  { id: 'edge-append-at-length', title: 'Inserting at index = length appends' },
  { id: 'edge-delete-only-node', title: 'Deleting the only node empties the list' },
]

const SCENE_TITLES = Object.fromEntries(SCENES.map(scene => [scene.id, scene.title]))

const TEXT = {
  'problem-goal': 'We are building our own singly linked list from scratch. It has to read the value at a position, add a value at the front, at the back, or before a given position, and remove the node at a position. Positions start at 0; a read at a missing position answers -1, and an add or remove at a missing position is simply ignored.',
  'intuition-sentinel': 'Reason first: to add or remove at position i, we need the node just before position i, because that is the node whose next pointer changes. Position 0 has no real node before it, which would normally need a special case. A permanent dummy node in front of the real head removes that case: walking prev forward i times from the dummy always lands on the node before position i, even when i is 0. Front and back inserts become inserts at index 0 and index = length.',
}

// Authored edge inputs (not from the problem statement). Each expected result is checked against the solver.
const EDGE_CASES = {
  'edge-append-at-length': { input: [['addAtHead', 4], ['addAtTail', 6], ['addAtIndex', 2, 9], ['get', 2]], result: [9], list: [4, 6, 9] },
  'edge-delete-only-node': { input: [['addAtTail', 3], ['deleteAtIndex', 0], ['get', 0]], result: [-1], list: [] },
}

function sceneTitle(scene) {
  return SCENE_TITLES[scene.id] ?? scene.title ?? scene.id
}

const opName = (run, frame) => (frame.op === null || frame.op === undefined ? null : run?.input?.[frame.op]?.[0] ?? null)
// The early-return line of the code panel marks a frame where the index was out of range.
const INVALID_LINE = code.findIndex(c => c.text.includes('if the index is invalid')) + 1
const isInvalid = frame => frame.activeLine === INVALID_LINE
const isInsert = name => name === 'addAtHead' || name === 'addAtTail' || name === 'addAtIndex'
const listText = list => `[${list.join(', ')}]`

// Narration combines the trace's own reason (frame.why) with the list state the frame records.
function narrate(frame, run) {
  const name = opName(run, frame)
  if (frame.phase === 'start') return `${frame.why} Nothing has been added yet, so reading from dummy.next gives an empty list.`
  if (frame.phase === 'done') return frame.why
  if (isInvalid(frame)) return `${frame.why} The list stays ${listText(frame.list)}.`
  if (frame.phase === 'walk') {
    const target = name === 'get' ? 'the node we want to read' : 'the spot where the list changes'
    return `${frame.message} Each hop moves one node closer to ${target}. ${frame.why === frame.message ? '' : frame.why}`.trim()
  }
  return `${frame.why} List now: ${listText(frame.list)} (length ${frame.size}).`
}

function beatsFor(frames, run, title, extra = {}) {
  return frames.map(frame => ({ title, narration: narrate(frame, run), frame, ...extra }))
}

// Pure beat list. Frames always come from buildTrace: the current run, or a checked authored edge input.
export function getLearningSteps({ scene, run }) {
  const id = scene?.id
  const title = sceneTitle(scene ?? {})
  if (TEXT[id]) return [{ title, narration: TEXT[id], frame: null }]
  if (EDGE_CASES[id]) {
    const { input, result, list } = EDGE_CASES[id]
    const trace = buildTrace(input)
    const finalList = trace.frames.at(-1).list
    if (JSON.stringify(trace.result) !== JSON.stringify(result) || JSON.stringify(finalList) !== JSON.stringify(list)) {
      throw new Error(`Edge scene ${id} expects ${JSON.stringify(result)} / ${JSON.stringify(list)}, solver gives ${JSON.stringify(trace.result)} / ${JSON.stringify(finalList)}`)
    }
    return beatsFor(trace.frames.filter(f => f.phase !== 'walk'), trace, title, { run: trace })
  }
  const frames = run?.frames ?? []
  const pick = test => beatsFor(frames.filter(test), run, title)
  switch (id) {
    case 'build-start': return pick(f => f.phase === 'start')
    case 'walk-prev': return pick(f => f.phase === 'walk')
    case 'insert-splice': return pick(f => f.phase === 'splice' && !isInvalid(f) && isInsert(opName(run, f)))
    case 'delete-splice': return pick(f => f.phase === 'splice' && !isInvalid(f) && opName(run, f) === 'deleteAtIndex')
    case 'get-read': return pick(f => f.phase === 'get' && !isInvalid(f))
    case 'invalid-index': return pick(isInvalid)
    case 'done': return pick(f => f.phase === 'done')
    // Unknown scene id: show the whole run so the scene is never empty.
    default: return beatsFor(frames, run, title)
  }
}

function formatOp(entry) {
  const call = `${entry.name}(${entry.args.join(', ')})`
  return entry.name === 'get' && entry.returned !== null && entry.returned !== undefined ? `${call} → ${entry.returned}` : call
}

function OpTrail({ frame }) {
  const log = frame.log ?? []
  if (!log.length) return null
  return <ol aria-label="Operations applied so far" style={{ display: 'flex', flexWrap: 'wrap', gap: 6, listStyle: 'none', padding: 0, margin: '8px 0' }}>
    {log.slice(-8).map((entry, index, shown) => {
      const current = index === shown.length - 1 && frame.phase !== 'done'
      return <li key={log.length - shown.length + index} style={{
        padding: '2px 8px', borderRadius: 6, fontFamily: 'monospace', fontSize: 12,
        border: '1px solid currentColor', opacity: current ? 1 : 0.6,
        background: current ? 'var(--primary-soft, rgba(190, 18, 60, 0.12))' : 'transparent',
      }}>{formatOp(entry)}</li>
    })}
  </ol>
}

function RangeCheck({ compare }) {
  if (!compare) return null
  return <p role="note" style={{ fontFamily: 'monospace' }}>
    {compare.left.label} {compare.left.value} {compare.op} {compare.right.label} {compare.right.value}: {compare.verdict}
  </p>
}

function BeatPicture({ beat }) {
  const { frame } = beat
  return <figure style={{ margin: 0 }}>
    <figcaption><strong>{frame.message}</strong></figcaption>
    <OpTrail frame={frame} />
    <ListPointerView {...frame.view} />
    <RangeCheck compare={frame.compare} />
    <p>List: <output>{listText(frame.list)}</output> · length <output>{frame.size}</output></p>
  </figure>
}

// Renders the beat chosen by the guided journey; falls back to listing every beat of the scene.
export default function LearningScenes({ scene, run, beat }) {
  if (beat) {
    return <section>
      <h3>{beat.title ?? sceneTitle(scene ?? {})}</h3>
      {beat.run && <p><em>This scene uses a separate authored input so the case can be seen on its own.</em></p>}
      {beat.frame && <BeatPicture beat={beat} />}
      <p>{beat.narration}</p>
    </section>
  }
  const beats = getLearningSteps({ scene, run })
  if (!beats.length) return <p>{run ? 'This step does not occur for the current input.' : 'No valid input.'}</p>
  return <section>
    <h3>{beats[0].title}</h3>
    {beats[0].run && <p><em>This scene uses a separate authored input so the case can be seen on its own.</em></p>}
    <ol>{beats.map((item, index) => <li key={index} style={{ marginBottom: 12 }}>
      {item.frame && <BeatPicture beat={item} />}
      <p>{item.narration}</p>
    </li>)}</ol>
  </section>
}
