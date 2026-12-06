// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
// Each scene shows the frames of one phase of the sliding window, so the drawing matches the code line that runs.

const SCENES = [
  { id: 'input-output', title: 'Input and output', text: 'The input is an object with nums, an array of 0s and 1s. The output is the length of the longest run of 1s after flipping at most one 0 to 1.' },
  { id: 'expected-answer', title: 'What the answer means', text: 'A window that contains at most one zero is exactly a run that becomes all ones after one flip. The answer is the length of the longest such window.' },
  { id: 'start', title: 'Start empty', text: 'The window starts with no entries and no zeros. Both edges begin at the start of the array, and nothing is counted yet.', phase: 'start' },
  { id: 'extend', title: 'Extend the right edge', text: 'The right edge moves one index forward and takes in one more value. This is the only change that can break the rule.', phase: 'right' },
  { id: 'count-zero', title: 'Count a zero', text: 'A zero uses up the one flip we are allowed, so it is counted inside the window.', phase: 'zero' },
  { id: 'shrink', title: 'Shrink from the left', text: 'While the window holds two zeros, the left edge moves forward. If the value it leaves behind is a zero, the count goes down.', phase: 'shrink' },
  { id: 'best', title: 'Record the best length', text: 'The window now has at most one zero. Its length is compared with the best length so far, and the larger one is kept.', phase: 'best' },
  { id: 'done', title: 'Result', text: 'Every index has been scanned, so the best length is the answer.', phase: 'done' },
]

const sceneById = Object.fromEntries(SCENES.map(scene => [scene.id, scene]))

const CELL = {
  base: { minWidth: 30, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6, border: '1px solid var(--border)', display: 'inline-flex', flexDirection: 'column', alignItems: 'center' },
  outside: { background: 'var(--surface)', color: 'var(--text)', opacity: 0.45 },
  inside: { background: 'color-mix(in srgb, var(--primary) 20%, var(--surface2))', color: 'var(--text)' },
  edge: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
}

// The array drawn with the window [left, right] shaded. The edges are captioned L and R.
function WindowStrip({ frame }) {
  const { nums, left, right } = frame
  if (right < 0) {
    return <div aria-label="Empty window" style={{ display: 'flex', gap: 4, margin: '8px 0', flexWrap: 'wrap' }}>
      {nums.map((value, index) => <span key={index} style={{ ...CELL.base, ...CELL.outside }}>
        <span>{value}</span>
      </span>)}
      <small>window is empty</small>
    </div>
  }
  return <div aria-label={`Window from ${left} to ${right}`} style={{ display: 'flex', gap: 4, flexWrap: 'wrap', alignItems: 'flex-start', margin: '8px 0' }}>
    {nums.map((value, index) => {
      const inside = index >= left && index <= right
      const edge = index === left || index === right
      const caption = [index === left ? 'L' : '', index === right ? 'R' : ''].filter(Boolean).join(' ')
      return <span key={index} style={{ ...CELL.base, ...(edge ? CELL.edge : inside ? CELL.inside : CELL.outside) }}>
        <span>{value}</span>
        <small style={{ fontSize: '0.7em' }}>{caption || ' '}</small>
      </span>
    })}
  </div>
}

// Shows the comparison the code makes at this line, when the frame has one.
function Compare({ compare }) {
  if (!compare) return null
  return <p>
    {compare.left.label} <output>{compare.left.value}</output> {compare.op} {compare.right.label.toLowerCase()} <output>{compare.right.value}</output>. {compare.verdict}
  </p>
}

// Draws every frame of one phase. The frame text is authored in algorithm.js, so each picture matches its code line.
function PhaseFrames({ frames, emptyText }) {
  if (!frames.length) return <p>{emptyText}</p>
  return <ol>{frames.map((frame, index) => <li key={index}>
    <p>{frame.message}</p>
    <WindowStrip frame={frame} />
    <p>zeros <output>{frame.zeros}</output> · best <output>{frame.best}</output></p>
    <Compare compare={frame.compare} />
  </li>)}</ol>
}

// The result scene shows the whole array with the final window and the answer.
function Result({ run }) {
  const last = run.frames[run.frames.length - 1]
  return <>
    <div aria-label="Final array" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0' }}>
      {run.input.nums.map((value, index) => <span key={index} style={{ ...CELL.base, ...CELL.outside }}>
        <span>{value}</span>
      </span>)}
    </div>
    <p>Zeros seen in the last window <output>{last.zeros}</output> · answer <output>{run.result}</output></p>
  </>
}

// Input and output scenes show the run's own array and result.
function InputOutput({ run }) {
  return <>
    <p>Array: <output>{run.input.nums.join(', ')}</output></p>
    <p>Length of the longest run after one flip: <output>{run.result}</output></p>
  </>
}

// Returns the frames for a scene, or none when the scene is only text.
function framesFor(run, scene) {
  if (!scene.phase) return []
  return run.frames.filter(frame => frame.phase === scene.phase)
}

// Narration for each beat. The text comes from the scene and the frame's own reason.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const known = sceneById[scene.id]
  if (!known) return []
  if (!known.phase) return [{ title: known.title, narration: known.text }]
  return framesFor(run, known).map(frame => ({ title: known.title, narration: `${known.text} ${frame.why}`, frame }))
}

export default function LearningScenes({ scene, run }) {
  const known = sceneById[scene.id]
  if (!known) return <p>{scene.title}</p>

  if (scene.id === 'input-output') return <>
    <p>{known.text}</p>
    <InputOutput run={run} />
  </>

  if (scene.id === 'expected-answer') return <>
    <p>{known.text}</p>
    <InputOutput run={run} />
  </>

  if (scene.id === 'done') return <>
    <p>{known.text}</p>
    <Result run={run} />
  </>

  return <>
    <p>{known.text}</p>
    <PhaseFrames frames={framesFor(run, known)} emptyText="This step does not run for the current input." />
  </>
}
