// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
// Each scene shows the frames of one phase, so the picture matches the code line being discussed.

const SCENE_TEXT = {
  init: 'The minimum can be anywhere in the array, so the search window starts as the whole array, from index 0 to the last index.',
  loop: 'The loop keeps going while the window holds two or more values. Each pass cuts the window in about half.',
  calc_mid: 'The middle index is found with floor division. Its value is compared with the value at the right end of the window.',
  go_right: 'When the middle is larger than the right end, the drop must lie to its right, so the left part, including mid, is discarded.',
  go_left: 'When the middle is not larger than the right end, the minimum is at mid or to its left, so the right part is discarded.',
  done: 'The window holds one index, so the value there is the minimum.',
}

const PHASE_TITLES = {
  init: 'Search window',
  loop: 'Check window',
  calc_mid: 'Probe middle',
  go_right: 'Go right',
  go_left: 'Keep left',
  done: 'Complete',
}

// Positions outside the window are dimmed, so the discarded part stays visible.
function WindowStrip({ values, lo, hi, mid, done, result }) {
  return <div aria-label="Array window" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', alignItems: 'flex-start', margin: '8px 0' }}>
    {values.map((value, index) => {
      const inside = index >= lo && index <= hi
      const isResult = done && index === lo
      const isMid = index === mid
      const pointers = [
        index === lo && !done ? 'lo' : null,
        isMid ? 'mid' : null,
        index === hi && !done ? 'hi' : null,
      ].filter(Boolean)
      return <span key={index} style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center', minWidth: 38 }}>
        <span style={{
          width: 38, height: 34, display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
          fontFamily: 'monospace', fontWeight: 700, borderRadius: 6,
          border: isResult ? '3px solid #16a34a' : isMid ? '2px solid #f97316' : '1px solid var(--border)',
          background: isResult ? '#dcfce7' : isMid ? '#ffedd5' : 'var(--surface)',
          color: isResult ? '#15803d' : isMid ? '#0f172a' : 'var(--text)',
          opacity: inside ? 1 : 0.35, textDecoration: inside ? 'none' : 'line-through',
        }}>{value}</span>
        <small style={{ fontSize: '0.7em', color: 'var(--text-muted)' }}>{index}</small>
        <span style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', minHeight: 14 }}>
          {pointers.map(name => <small key={name} style={{ fontSize: '0.65em', padding: '0 4px', borderRadius: 3, color: '#fff',
            background: name === 'lo' ? '#2563eb' : name === 'mid' ? '#f97316' : '#7c3aed' }}>{name}</small>)}
        </span>
      </span>
    })}
  </div>
}

// Shows the two values compared at a probe, in the same words the code uses.
function Comparison({ compare }) {
  if (!compare) return null
  const { left, right, op } = compare
  return <p>
    <output>{left.label} = {left.value}</output> {op} <output>{right.label} = {right.value}</output>
    {op === '>' ? ': the drop is to the right of mid.' : ': mid is not larger than the right end.'}
  </p>
}

// One frame of the run, drawn with the whole array and its window.
function FrameView({ run, frame }) {
  const done = frame.phase === 'done'
  return <li>
    <p>{frame.message}</p>
    <WindowStrip values={run.input} lo={frame.lo} hi={frame.hi} mid={frame.mid} done={done} result={frame.result} />
    <Comparison compare={frame.compare} />
    {done && <p>Minimum: <output>{frame.result}</output></p>}
  </li>
}

// Frames of the run that belong to one phase.
function framesFor(run, phase) {
  return run.frames.filter(frame => frame.phase === phase)
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const phase = scene.phase ?? scene.id
  const text = SCENE_TEXT[phase]
  if (!text) return []
  const frames = framesFor(run, phase)
  if (!frames.length) return [{ title: scene.title ?? PHASE_TITLES[phase], narration: text }]
  return frames.map(frame => ({ title: scene.title ?? PHASE_TITLES[phase], narration: `${text} ${frame.why}`, frame }))
}

export default function LearningScenes({ scene, run }) {
  const phase = scene.phase ?? scene.id
  const text = SCENE_TEXT[phase]
  if (!text) return <p>{scene.title}</p>
  const frames = framesFor(run, phase)
  return <>
    <p>{text}</p>
    {frames.length
      ? <ol>{frames.map((frame, index) => <FrameView key={index} run={run} frame={frame} />)}</ol>
      : <p><em>This step does not run for the current input.</em></p>}
  </>
}
