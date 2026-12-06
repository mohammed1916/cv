// Guided-story scenes for Find Anagram Mappings. Every picture is drawn from a frame of buildTrace,
// so the position lists, the chosen index and the mapping so far match the solver exactly.
import { buildTrace } from './algorithm.js'

// Scene ids. This folder has no storyGuide.json, so the ids are declared and exported here.
export const SCENES = [
  { id: 'problem-goal', title: 'What we are building' },
  { id: 'intuition-lookup', title: 'Why a value-to-positions map' },
  { id: 'build-index', title: 'Index every position of nums2' },
  { id: 'build-map', title: 'Map each value of nums1' },
  { id: 'done', title: 'Return the mapping' },
  { id: 'edge-repeats', title: 'Repeated values use different spots' },
  { id: 'edge-single', title: 'A single value' },
]

const SCENE_TITLES = Object.fromEntries(SCENES.map(scene => [scene.id, scene.title]))

const TEXT = {
  'problem-goal': 'We hold two lists with the same values, just shuffled: the second is a rearrangement of the first. For every slot of the first list we report one slot of the second list holding the same value. Each slot of the second list may be used only once, so if a value appears twice, its two copies must point at two different places.',
  'intuition-lookup': 'Reason first: searching the second list again for every value costs a full scan each time. Instead, read the second list once and remember, for each value, the queue of slots where it lives. Then each value of the first list just takes the front of its queue. Removing that slot from the queue is what keeps repeated values from sharing a partner.',
}

// Authored edge inputs (not from the problem statement). Each expected answer is checked against the solver.
const EDGE_CASES = {
  'edge-repeats': { input: { nums1: [4, 9, 4, 4], nums2: [4, 4, 9, 4] }, answer: [0, 2, 1, 3] },
  'edge-single': { input: { nums1: [-3], nums2: [-3] }, answer: [0] },
}

const PHASE_BY_SCENE = { 'build-index': 'index', 'build-map': 'map', done: 'done' }

const listText = list => (list.length ? `[${list.join(', ')}]` : 'empty')

function queueFor(frame, value) {
  return frame.remaining?.find(entry => entry.value === value)?.positions ?? []
}

// Narration for one frame, built only from fields the trace records.
function narrate(frame) {
  switch (frame.phase) {
    case 'index': {
      const parts = (frame.remaining ?? []).map(e => `${e.value} at ${listText(e.positions)}`).join('; ')
      return `One pass over nums2 fills the map, oldest slot first: ${parts}. Nothing is mapped yet.`
    }
    case 'map': {
      const left = queueFor(frame, frame.value)
      const after = left.length
        ? `The queue for ${frame.value} now holds ${listText(left)}, ready for the next copy.`
        : `The queue for ${frame.value} is now empty; no more copies of it remain in nums1 after this.`
      return `Slot ${frame.i} of nums1 holds ${frame.value}. The front of its queue is ${frame.index}, so mapping[${frame.i}] = ${frame.index} and that slot is removed. ${after} Mapping so far: [${frame.mapping.join(', ')}].`
    }
    case 'done':
      return `Every slot of nums1 has a partner and every queue is empty, so each slot of nums2 was used exactly once. The answer is [${frame.mapping.join(', ')}].`
    default:
      return frame.message
  }
}

function toBeats(frames, keep, title) {
  return frames.filter(keep).map(frame => ({ title, narration: narrate(frame), frame }))
}

// Pure beat list. Frames always come from buildTrace: the current run, or a checked authored edge input.
export function getLearningSteps({ scene, run }) {
  const id = scene?.id
  const title = SCENE_TITLES[id] ?? scene?.title ?? id
  if (TEXT[id]) return [{ title, narration: TEXT[id], frame: null }]
  if (EDGE_CASES[id]) {
    const { input, answer } = EDGE_CASES[id]
    const trace = buildTrace(input)
    if (trace.result.join(',') !== answer.join(',')) throw new Error(`Edge scene ${id} expects ${answer}, solver gives ${trace.result}`)
    return toBeats(trace.frames, () => true, title).map(beat => ({ ...beat, run: trace }))
  }
  if (!run?.frames) return []
  const phase = PHASE_BY_SCENE[id]
  if (phase) return toBeats(run.frames, f => f.phase === phase, title)
  return toBeats(run.frames, () => true, title)
}

const cell = (bg, border) => ({
  display: 'inline-flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
  minWidth: 38, padding: '4px 6px', margin: 2, borderRadius: 4, background: bg, border: `2px solid ${border}`, fontFamily: 'monospace',
})

function Row({ label, values, roleAt }) {
  return <div style={{ margin: '6px 0' }}>
    <div style={{ fontSize: '0.85em', fontWeight: 600 }}>{label}</div>
    <div role="list" aria-label={label}>
      {values.map((v, i) => {
        const role = roleAt(i)
        const style = role === 'active' ? cell('#fef3c7', '#d97706') : role === 'used' ? cell('#ecfccb', '#65a30d') : cell('#f8fafc', '#cbd5e1')
        return <span role="listitem" key={i} style={style}><span>{v}</span><small style={{ opacity: 0.6 }}>{i}</small></span>
      })}
    </div>
  </div>
}

function BeatView({ beat, run }) {
  const { frame } = beat
  const used = new Set(frame.mapping)
  return <li style={{ marginBottom: 14 }}>
    <p><strong>{frame.message}</strong></p>
    <Row label="nums1" values={run.nums1} roleAt={i => (i === frame.i ? 'active' : i < frame.mapping.length ? 'used' : '')} />
    <Row label="nums2" values={run.nums2} roleAt={i => (i === frame.index ? 'active' : used.has(i) ? 'used' : '')} />
    <table style={{ borderCollapse: 'collapse', margin: '6px 0', fontSize: '0.9em' }} aria-label="Unused positions per value">
      <thead><tr><th style={{ textAlign: 'left', paddingRight: 12 }}>value</th><th style={{ textAlign: 'left' }}>unused slots in nums2</th></tr></thead>
      <tbody>{(frame.remaining ?? []).map(e => <tr key={e.value} style={{ background: e.value === frame.value ? '#fef3c7' : undefined }}>
        <td style={{ paddingRight: 12 }}>{e.value}</td><td>{listText(e.positions)}</td>
      </tr>)}</tbody>
    </table>
    <p>Mapping so far: <output>[{frame.mapping.join(', ')}]</output></p>
    <p style={{ fontSize: '0.85em' }}>Amber marks the slot handled in this step; green marks slots already paired.</p>
    <p>{beat.narration}</p>
  </li>
}

export default function LearningScenes({ scene, run }) {
  const beats = getLearningSteps({ scene, run })
  if (!beats.length) return <p>{run ? 'This step does not occur for the current input.' : 'No valid input.'}</p>
  const pictured = beats.filter(beat => beat.frame)
  if (!pictured.length) return <>{beats.map((beat, index) => <p key={index}>{beat.narration}</p>)}</>
  const shownRun = beats[0].run ?? run
  return <>
    <h3>{beats[0].title}</h3>
    {beats[0].run && <p><em>This scene uses a separate authored input so the case can be seen on its own.</em></p>}
    <ol>{pictured.map((beat, index) => <BeatView key={index} beat={beat} run={shownRun} />)}</ol>
  </>
}
