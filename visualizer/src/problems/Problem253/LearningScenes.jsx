// Guided-story scenes for Problem 253. Every picture is drawn from frames of the same run the
// walkthrough uses: the rooms snapshot, the comparison, and the room assigned to the meeting.
import { buildTrace, parseInput } from './algorithm'

// Own sample input, used only when the current run never reaches a scene's frame.
const SAMPLE_TEXT = '[[1,4],[2,5],[6,8],[7,9]]'

const isCheck = frame => frame.phase === 'check'

// Scenes in walkthrough order. Each one shows one kind of frame and is tied to one code line.
export const SCENES = [
  { id: 'input-output', title: 'Input and answer', line: 1 },
  { id: 'sort-meetings', title: 'Sort by start', line: 2, filter: frame => frame.phase === 'init' },
  { id: 'check-earliest', title: 'Compare the earliest end', line: 5, filter: isCheck },
  { id: 'open-new-room', title: 'Open a new room', line: 6, filter: (frame, i, all) => frame.phase === 'assign' && i > 0 && all[i - 1].phase === 'check' },
  { id: 'reuse-room', title: 'Free and reuse a room', line: 5, filter: frame => frame.phase === 'reuse' },
  { id: 'assign-reused', title: 'Give the freed room', line: 6, filter: (frame, i, all) => frame.phase === 'assign' && i > 0 && all[i - 1].phase === 'reuse' },
  { id: 'final-count', title: 'Count the rooms', line: 7, filter: frame => frame.phase === 'done' },
]

const SCENE_TEXT = {
  'input-output': 'The input is a list of meetings, each a start and an end time. The answer is the fewest rooms that let every meeting happen, with no two overlapping meetings in one room. A meeting that ends exactly when another starts can share a room.',
  'sort-meetings': 'The meetings are sorted by start time first. That way each meeting is placed in the order it begins, and the rooms already in use are always the ones that started earlier.',
  'check-earliest': 'For each meeting we look only at the room whose meeting ends earliest. If that end time is not later than this start, the room is free. Otherwise every open room is still busy and a new one is needed.',
  'open-new-room': 'The earliest room is still busy, so no room can take this meeting. A new room is opened, and its end time goes into the heap.',
  'reuse-room': 'The earliest room ends no later than this meeting starts, so it is free. It is removed from the heap so this meeting can take it.',
  'assign-reused': 'The meeting takes the freed room. Its new end time goes back into the heap, and the room number stays the same.',
  'final-count': 'Every meeting has a room. The heap holds one end time per room, so its size is the number of rooms needed.',
}

// Bars on a shared time axis: one lane per room, plus the meeting that was just placed.
function RoomLanes({ frame, maxEnd }) {
  const pct = time => `${(time / maxEnd) * 100}%`
  const rooms = frame.rooms ?? []
  if (!rooms.length) return <p><em>No rooms are open yet.</em></p>
  return <div aria-label="Rooms" style={{ display: 'flex', flexDirection: 'column', gap: 4, margin: '8px 0' }}>
    {rooms.map(room => {
      const assigned = room.id === frame.assignedId
      return <div key={room.id} style={{ display: 'flex', gap: 8, alignItems: 'center', padding: '3px 6px', borderRadius: 6, border: assigned ? '2px solid #f59e0b' : '1px solid var(--border)' }}>
        <span style={{ width: 64, fontWeight: 700, fontSize: 12 }}>Room {room.id}</span>
        <div style={{ position: 'relative', flex: 1, height: 16, background: '#f3f4f6', borderRadius: 4 }}>
          <div style={{ position: 'absolute', top: 0, bottom: 0, left: pct(room.meeting[0]), width: `${((room.meeting[1] - room.meeting[0]) / maxEnd) * 100}%`, background: '#8b5cf6', borderRadius: 4, minWidth: 4 }} />
        </div>
        <span style={{ width: 72, fontFamily: 'monospace', fontSize: 11 }}>ends {room.end}</span>
      </div>
    })}
    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, marginLeft: 72, marginRight: 80 }}><span>0</span><span>{maxEnd}</span></div>
  </div>
}

// Earliest room end against this start, as the code compares them.
function Comparison({ compare }) {
  if (!compare) return <p><em>The heap is empty, so there is nothing to compare.</em></p>
  return <p aria-label="Comparison">
    {compare.left.label} <output>{compare.left.value}</output> {compare.op} {compare.right.label.toLowerCase()} <output>{compare.right.value}</output>. {compare.verdict}
  </p>
}

function FrameList({ run, frames, maxEnd, showCompare }) {
  return <ol>{frames.map((frame, k) => <li key={k}>
    <p>Meeting {frame.meeting ? `${frame.meeting[0]}–${frame.meeting[1]}` : '(none)'}: {frame.why}</p>
    {showCompare && <Comparison compare={frame.compare} />}
    <RoomLanes frame={frame} maxEnd={maxEnd} />
  </li>)}</ol>
}

function maxEndOf(run) {
  return Math.max(1, ...run.input.map(([, end]) => end))
}

// Returns the frames for a scene from the current run, or from the sample run when the current run does not reach them.
function framesFor(scene, run) {
  const own = run.frames.filter((frame, i, all) => scene.filter(frame, i, all))
  if (own.length) return { frames: own, run }
  const sampleRun = buildTrace(parseInput(SAMPLE_TEXT))
  const sample = sampleRun.frames.filter((frame, i, all) => scene.filter(frame, i, all))
  return { frames: sample, run: sampleRun, sampled: true }
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const meta = SCENES.find(item => item.id === scene.id)
  if (!meta) return []
  if (!meta.filter) return [{ title: scene.title, narration: SCENE_TEXT[scene.id] }]
  const { frames } = framesFor(meta, run)
  return frames.map(frame => ({ title: scene.title, narration: `${SCENE_TEXT[scene.id]} ${frame.why}`, frame }))
}

export default function LearningScenes({ scene, run }) {
  const meta = SCENES.find(item => item.id === scene.id)
  if (!meta) return null

  if (!meta.filter) {
    const maxEnd = maxEndOf(run)
    return <>
      <p>{SCENE_TEXT[scene.id]}</p>
      <div aria-label="Meetings" style={{ display: 'flex', flexDirection: 'column', gap: 4, margin: '8px 0' }}>
        {[...run.input].sort((a, b) => a[0] - b[0]).map(([start, end], k) => <div key={k} style={{ position: 'relative', height: 14, background: '#f3f4f6', borderRadius: 4 }}>
          <div style={{ position: 'absolute', top: 0, bottom: 0, left: `${(start / maxEnd) * 100}%`, width: `${((end - start) / maxEnd) * 100}%`, background: 'var(--primary)', borderRadius: 4, minWidth: 4 }} />
        </div>)}
      </div>
      <p>Result for the current input: <output>{run.result}</output> room(s).</p>
    </>
  }

  const { frames, run: source, sampled } = framesFor(meta, run)
  if (!frames.length) return <>
    <p>{SCENE_TEXT[scene.id]}</p>
    <p><em>This step does not run for the current input.</em></p>
  </>

  return <>
    <p>{SCENE_TEXT[scene.id]}</p>
    {sampled && <p><em>Shown on a sample input, because the current input does not reach this step.</em></p>}
    <FrameList run={source} frames={frames} maxEnd={maxEndOf(source)} showCompare={meta.id === 'check-earliest'} />
    {meta.id === 'final-count' && <p>Rooms needed: <output>{source.result}</output></p>}
  </>
}
