// Guided story scenes for Problem 413. Every picture is drawn from the trace frames of the same run.
// Scene ids match the algorithm phases, so each scene shows the code line it describes.

const SCENE_TEXT = {
  init: 'Three values are needed for one arithmetic slice, so every dp entry starts at zero and the running total starts at zero.',
  check: 'Compare the step between the two most recent pairs. If the two steps are equal, the three values form an arithmetic run.',
  extend: 'When the run continues, every slice that ended at the previous index also ends here, and one new shortest slice of length three starts. The total grows by that dp value.',
  reset: 'The steps differ, so no arithmetic slice ends at this index. The run is broken and dp restarts at zero.',
  done: 'All indices have been checked. The total is the number of arithmetic slices in the array.',
}

const FILTERS = {
  init: frame => frame.phase === 'init',
  check: frame => frame.phase === 'check',
  extend: frame => frame.phase === 'extend',
  reset: frame => frame.phase === 'reset',
  done: frame => frame.phase === 'done',
}

const SCENE_IDS = Object.keys(FILTERS)

// One narration step per frame of the scene's phase, so the walkthrough follows the run.
export function getLearningSteps({ scene, run }) {
  if (!run || !FILTERS[scene.id]) return []
  return run.frames.filter(FILTERS[scene.id]).map(frame => ({
    title: scene.title,
    narration: `${SCENE_TEXT[scene.id]} ${frame.message}`,
    frame,
  }))
}

const CELL = {
  base: { display: 'inline-flex', flexDirection: 'column', alignItems: 'center', minWidth: 44, padding: '4px 6px', borderRadius: 6, border: '2px solid var(--border)', background: 'var(--surface)', color: 'var(--text)', fontFamily: 'monospace' },
  triple: { borderColor: '#f59e0b', background: '#fef3c7', color: '#0f172a' },
  current: { borderColor: '#6366f1', background: '#c7d2fe', color: '#0f172a' },
  changed: { background: '#86efac', color: '#0f172a' },
}

function ValueRow({ values, current }) {
  const triple = current != null ? [current - 2, current - 1, current] : []
  return <div aria-label="Values" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', margin: '8px 0' }}>
    {values.map((value, index) => {
      const style = { ...CELL.base, ...(triple.includes(index) ? CELL.triple : {}), ...(index === current ? CELL.current : {}) }
      return <span key={index} style={style}><small>i={index}</small><strong>{value}</strong></span>
    })}
  </div>
}

function DpRow({ dp, current, changed }) {
  return <div aria-label="dp row" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', margin: '8px 0' }}>
    {dp.map((value, index) => {
      const style = { ...CELL.base, minWidth: 36, ...(index === current ? CELL.current : {}), ...(changed && index === current ? CELL.changed : {}) }
      return <span key={index} style={style}><small>dp[{index}]</small><strong>{value}</strong></span>
    })}
  </div>
}

function StepCompare({ frame }) {
  if (frame.i == null || !frame.diffs) return null
  const { prev, next } = frame.diffs
  return <p style={{ padding: '6px 10px', borderRadius: 4, border: '1px solid var(--border)', fontWeight: 600 }}>
    Previous step {prev} {frame.isArith ? '=' : '≠'} current step {next}: {frame.isArith ? 'the run continues' : 'the run breaks'}
  </p>
}

// Picks the frame for this scene: the beat's own frame when the walkthrough supplies it, otherwise the first frame of the phase.
function sceneFrame(run, scene, beat) {
  if (beat?.frame) return beat.frame
  return run.frames.find(FILTERS[scene.id]) ?? run.frames[0]
}

export default function LearningScenes({ scene, run, beat }) {
  if (!run || !SCENE_IDS.includes(scene.id)) return <p>{scene.title}</p>
  const frame = sceneFrame(run, scene, beat)
  const changed = scene.id === 'extend'
  return <div>
    <p>{SCENE_TEXT[scene.id]}</p>
    <ValueRow values={run.input} current={frame.i ?? null} />
    <DpRow dp={frame.dp} current={frame.i ?? null} changed={changed} />
    <StepCompare frame={frame} />
    <p>Total slices so far: <output><strong>{frame.total}</strong></output></p>
  </div>
}
