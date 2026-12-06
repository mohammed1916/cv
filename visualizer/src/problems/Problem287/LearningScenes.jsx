// Guided-story scenes for Problem 287. Every picture is drawn from the frames of the same run the walkthrough uses.
// Each scene shows the array as jumps from index to value, with the slow and fast pointers on those jumps.

const SCENE_PHASE = {
  start: 'init',
  advance: 'advance',
  'meet-check': 'meet',
  reset: 'reset',
  walk: 'walk',
  duplicate: 'done',
}

const SCENE_TEXT = {
  'input-output': 'The input is an array of n + 1 values, each between 1 and n. The output is the one value that appears twice. The array is never changed.',
  start: 'Both pointers begin at nums[0]. Each index points to the index named by its value, so the array is a chain of jumps.',
  advance: 'Slow takes one jump per turn and fast takes two. Both move along the same chain of jumps.',
  'meet-check': 'The pointers are compared after each turn. Equal pointers mean the chain has entered a cycle, because only a cycle lets a faster walker land on the slower one.',
  reset: 'Slow returns to nums[0] and fast stays at the meeting point. Both now move one jump at a time.',
  walk: 'Both pointers take one jump per turn. They meet again at the first index of the cycle, which is the repeated value.',
  duplicate: 'The pointers agree on the repeated value, and that value is returned.',
}

const CELL = { display: 'inline-flex', flexDirection: 'column', alignItems: 'center', minWidth: 36, padding: '4px 6px', borderRadius: 6, border: '1px solid var(--border)', fontFamily: 'monospace', background: 'var(--surface)', color: 'var(--text)' }
const SLOW = { ...CELL, background: '#dbeafe', borderColor: '#2563eb', color: '#1e3a8a', fontWeight: 700 }
const FAST = { ...CELL, background: '#ffedd5', borderColor: '#ea580c', color: '#7c2d12', fontWeight: 700 }
const BOTH = { ...CELL, background: '#dcfce7', borderColor: '#16a34a', color: '#14532d', fontWeight: 700, borderWidth: 2 }

// Frames of this scene's phase. Each frame carries the reason it was taken.
function framesFor(run, scene) {
  if (!run?.frames) return []
  const phase = SCENE_PHASE[scene.id]
  return run.frames.filter(frame => frame.phase === phase)
}

// Narration is the frame's own reason, so the text always matches the highlighted code line.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  if (scene.id === 'input-output') {
    return [{ title: scene.title, narration: SCENE_TEXT['input-output'] }]
  }
  if (!SCENE_PHASE[scene.id]) return []
  const frames = framesFor(run, scene)
  return frames.map(frame => ({ title: scene.title, narration: `${SCENE_TEXT[scene.id]} ${frame.why}`, frame }))
}

// The array as index -> value, with the pointers drawn on the cells they point to.
function JumpRow({ nums, slow, fast }) {
  return <div aria-label="Array as jumps from index to value" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', margin: '8px 0' }}>
    {nums.map((value, index) => {
      const s = slow === index
      const f = fast === index
      const style = s && f ? BOTH : s ? SLOW : f ? FAST : CELL
      return <span key={index} style={style}>
        <small style={{ fontSize: '0.7em' }}>{index}</small>
        <span>{value}</span>
        <small style={{ fontSize: '0.7em' }}>{s && f ? 'S=F' : s ? 'slow' : f ? 'fast' : ' '}</small>
      </span>
    })}
  </div>
}

function Comparison({ compare }) {
  if (!compare) return null
  return <p aria-label="Pointer comparison">
    <output>{compare.left.label} {compare.left.value} {compare.op} {compare.right.label} {compare.right.value}</output>: {compare.verdict}
  </p>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id
  if (!run) return <p>{SCENE_TEXT[id] ?? scene.title}</p>

  if (id === 'input-output') return <>
    <p>{SCENE_TEXT[id]}</p>
    <JumpRow nums={run.input} slow={-1} fast={-1} />
    <p>Repeated value for the current input: <output>{run.result}</output></p>
  </>

  const frames = framesFor(run, scene)
  if (!frames.length) return <p>This step does not run for the current input.</p>

  return <ol>{frames.map((frame, index) => <li key={index}>
    <p>{frame.message}</p>
    <JumpRow nums={frame.nums} slow={frame.slow} fast={frame.fast} />
    <Comparison compare={frame.compare} />
  </li>)}</ol>
}
