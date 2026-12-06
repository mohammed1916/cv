// Guided-story scenes for Problem 485. Every picture is drawn from the trace frames of the same run,
// so each scene shows the bit row and counters that the matching code line changes.

const PHASE_FOR_SCENE = {
  init: 'init',
  scan: 'scan',
  extend: 'extend',
  record: 'record',
  reset: 'reset',
  done: 'done',
}

const SCENE_TEXT = {
  'input-output': 'The input is a binary array, and the output is the length of its longest unbroken block of 1s. An array with no 1s gives 0.',
  init: 'Before reading any bit, the running count of the current block and the best block seen so far both start at 0.',
  scan: 'The loop reads one bit at a time from left to right. The cursor marks the bit being read, and that bit decides which branch runs next.',
  extend: 'A 1 grows the current block by one. The block is still unbroken, so its length is the new current count.',
  record: 'The best length becomes the larger of the best so far and the current block. The highlighted bits show the block that the best now covers.',
  reset: 'A 0 breaks the block. The current count goes back to 0, while the best length already recorded is kept.',
  done: 'Every bit has been read, so the best length is the answer.',
}

const LEFT = { extend: 'current', record: 'best' }

// Builds the list of scene steps. Each step carries the frame it draws, so the picture matches the line that ran.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  if (scene.id === 'input-output') return [{ title: scene.title, narration: SCENE_TEXT['input-output'], frame: run.frames[0] }]
  const phase = PHASE_FOR_SCENE[scene.id]
  if (!phase) return []
  return run.frames
    .filter(frame => frame.phase === phase)
    .map(frame => ({ title: scene.title, narration: `${SCENE_TEXT[scene.id]} ${frame.why}`, frame }))
}

// Draws the bit row. The current block is shaded only while a 1 is being counted, and the best block is outlined in amber.
function BitRow({ bits, frame }) {
  const cur = frame.phase === 'extend' || frame.phase === 'record'
  const inRun = index => cur && frame.runStart != null && frame.index != null && index >= frame.runStart && index <= frame.index
  const inBest = index => frame.bestRange != null && index >= frame.bestRange.start && index <= frame.bestRange.end
  return <div aria-label="Bits" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0' }}>
    {bits.map((bit, index) => {
      const isCursor = frame.index === index
      return <span key={index} style={{
        display: 'inline-flex', flexDirection: 'column', alignItems: 'center', minWidth: 30, padding: '4px 6px',
        fontFamily: 'monospace', fontWeight: 700, borderRadius: 6,
        border: `2px solid ${inBest(index) ? '#f59e0b' : 'var(--border)'}`,
        background: inBest(index) ? '#fde68a' : inRun(index) ? '#bfdbfe' : 'var(--surface)',
        color: inBest(index) || inRun(index) ? '#0f172a' : 'var(--text)',
        outline: isCursor ? '3px solid #7c3aed' : 'none',
      }}>
        <span>{bit}</span>
        <small style={{ fontWeight: 400, fontSize: '0.7em' }}>{index}</small>
      </span>
    })}
  </div>
}

// Shows the counters at this frame and, when the frame compares two numbers, the comparison itself.
function Counters({ frame }) {
  return <>
    <p style={{ margin: '6px 0', fontFamily: 'monospace' }}>
      cursor {frame.index ?? '-'} · current {frame.current} · best {frame.best}
      {frame.newBest ? ' (best updated)' : ''}
    </p>
    {frame.compare && <p style={{ margin: '4px 0' }}>
      {frame.compare.left.label} {frame.compare.left.value} {frame.compare.op} {frame.compare.right.label} {frame.compare.right.value}: {frame.compare.verdict}
    </p>}
    {LEFT[frame.phase] && <small>Highlighted counter: {LEFT[frame.phase]}.</small>}
  </>
}

// Scene view: the scene's frames, one picture per frame. The code line for each frame is shown as a label.
export default function LearningScenes({ scene, run }) {
  if (!run) return null
  if (scene.id === 'input-output') return <>
    <p>{SCENE_TEXT['input-output']}</p>
    <BitRow bits={run.input} frame={run.frames[0]} />
    <p>Answer for this input: <output>{run.result}</output></p>
  </>
  const steps = getLearningSteps({ scene, run })
  if (!steps.length) return <p>This step does not run for the current input.</p>
  return <>
    <p>{SCENE_TEXT[scene.id]}</p>
    <ol style={{ paddingLeft: 18 }}>
      {steps.map((step, index) => <li key={index}>
        <BitRow bits={run.input} frame={step.frame} />
        <Counters frame={step.frame} />
        <p style={{ margin: '4px 0' }}>{step.frame.message}</p>
      </li>)}
    </ol>
  </>
}
