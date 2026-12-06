// Guided scenes for Problem 541. Every picture is drawn from a frame of the trace in algorithm.js.
// Scene order: setup, one block-walk and segment-reverse pair per block, then the result.

export const SCENES = [
  { id: 'setup', title: 'Set up the characters' },
  { id: 'block-walk', title: 'Pick the next block' },
  { id: 'segment-reverse', title: 'Reverse the head' },
  { id: 'result', title: 'Join the result' },
]

const SCENE_TEXT = {
  setup: 'The string becomes a list of single characters, so that one slice can be reversed in place. Each 2k block is measured from its start, and only the first k characters of each block are touched.',
  'block-walk': 'The walk moves its start by 2k each time. For the start shown here, the segment runs from the start for k characters, or to the end of the string when fewer remain.',
  'segment-reverse': 'The highlighted segment is reversed in place. The characters after it in the same block keep their places, and the settled characters from earlier blocks stay put.',
  result: 'Every block has been visited, so the list holds the final characters. Joining it gives the answer.',
}

const ROW = { display: 'flex', flexWrap: 'wrap', gap: 4, margin: '8px 0' }
const TILE = { display: 'flex', flexDirection: 'column', alignItems: 'center', minWidth: 30, padding: '4px 6px', borderRadius: 6, border: '1px solid var(--border)', fontFamily: 'monospace', fontSize: 14, background: 'var(--surface)', color: 'var(--text)' }
const SEGMENT = { background: '#dbeafe', borderColor: '#0ea5e9', color: '#0f172a' }
const SETTLED = { background: '#f0fdf4', borderColor: '#86efac', color: '#0f172a' }
const TAIL = { background: '#fef9c3', borderColor: '#eab308', color: '#0f172a' }

// The characters of one frame. Segment, settled and untouched tail are shown with distinct colours.
function CharacterRow({ frame, k }) {
  const blockEnd = frame.blockStart === null ? null : Math.min(frame.blockStart + 2 * k, frame.arr.length)
  return <div aria-label="Characters" style={ROW}>
    {frame.arr.map((char, index) => {
      let style = {}
      if (frame.segStart !== null && index >= frame.segStart && index < frame.segEnd) style = SEGMENT
      else if (index < frame.finishedUpTo) style = SETTLED
      else if (blockEnd !== null && index < blockEnd) style = TAIL
      return <span key={index} style={{ ...TILE, ...style }} aria-label={`position ${index} ${char}`}>
        <small>{index}</small>
        <strong>{char}</strong>
      </span>
    })}
  </div>
}

// Narration beats for the guided walkthrough. Each scene uses the trace frames of its phase.
export function getLearningSteps({ scene, run }) {
  if (!run?.frames?.length) return []
  const text = SCENE_TEXT[scene.id]
  if (!text) return []
  const frames = framesFor(scene.id, run)
  return frames.map(frame => ({ title: scene.title, narration: `${text} ${frame.message}`, frame }))
}

function framesFor(id, run) {
  switch (id) {
    case 'setup': return run.frames.filter(frame => frame.phase === 'init')
    case 'block-walk': return run.frames.filter(frame => frame.phase === 'process')
    case 'segment-reverse': return run.frames.filter(frame => frame.phase === 'reverse')
    case 'result': return run.frames.slice(-1)
    default: return []
  }
}

export default function LearningScenes({ scene, run }) {
  const frames = framesFor(scene.id, run ?? { frames: [] })
  const k = run?.input?.k ?? 1
  if (!frames.length) return <p>This step does not run for the current input.</p>

  if (scene.id === 'result') {
    const last = frames[0]
    return <>
      <p>{SCENE_TEXT.result}</p>
      <CharacterRow frame={last} k={k} />
      <p><output aria-label="Result">&quot;{run.result}&quot;</output></p>
    </>
  }

  return <ol>{frames.map((frame, index) => <li key={index}>
    <p>{SCENE_TEXT[scene.id]}</p>
    <CharacterRow frame={frame} k={k} />
    <p>{frame.message}</p>
  </li>)}</ol>
}
