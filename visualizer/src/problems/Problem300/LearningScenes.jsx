// Guided-story scenes for Problem 300. Every picture is drawn from the frames of the same run
// the walkthrough uses, so the visual always matches the pseudocode line being narrated.

// Scene id -> the trace phase it shows. Each phase is one kind of decision in the code.
const SCENE_PHASES = {
  'start-dp': ['init'],
  'choose-end': ['outer'],
  'compare-pair': ['check'],
  'extend-dp': ['update'],
  'keep-dp': ['no_update'],
  'finish-max': ['done'],
}

// Pseudocode line each scene points at (1-based, matching code in algorithm.js).
const SCENE_LINE = {
  'start-dp': 3,
  'choose-end': 4,
  'compare-pair': 6,
  'extend-dp': 7,
  'keep-dp': 7,
  'finish-max': 8,
}

const CELL = {
  base: { minWidth: 34, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6, border: '1px solid var(--border)', display: 'inline-flex', flexDirection: 'column', alignItems: 'center' },
  plain: { background: 'var(--surface)', color: 'var(--text)' },
  active: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
  best: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700, outline: '2px solid var(--primary)' },
}

// Returns one narration step per matching frame of the run. The frame supplies the text, the
// array snapshot and the pointers, so nothing here is invented.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const phases = SCENE_PHASES[scene.id]
  if (!phases) return []
  return run.frames
    .filter(frame => phases.includes(frame.phase))
    .map(frame => ({ title: scene.title, narration: `${frame.why} ${frame.message}`, frame }))
}

// One array row with a label above each cell. Highlights the pointers i and j and, if asked, the best cell.
function ValueRow({ label, values, indexLabels, highlight, best }) {
  return <div aria-label={label} style={{ margin: '6px 0' }}>
    <div style={{ fontSize: '0.85em', opacity: 0.8 }}>{label}</div>
    <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap', alignItems: 'flex-end' }}>
      {values.map((value, index) => {
        const hot = highlight(index)
        const top = best && best(index)
        const style = top ? CELL.best : hot ? CELL.active : CELL.plain
        return <span key={index} style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center' }}>
          <span style={{ fontSize: '0.7em', minHeight: '1.2em' }}>{indexLabels(index)}</span>
          <span style={{ ...CELL.base, ...style }}>{value}</span>
        </span>
      })}
    </div>
  </div>
}

// The i and j pointer labels that sit above the nums cells.
function pointerLabel(frame) {
  return index => {
    if (frame.i === index && frame.j === index) return 'i, j'
    if (frame.i === index) return 'i'
    if (frame.j === index) return 'j'
    return ''
  }
}

// The comparison box uses the frame's compare record when the frame has one.
function Comparison({ compare }) {
  if (!compare) return null
  return <p aria-label="Comparison">
    <output>{compare.left.label} = {compare.left.value}</output>{' '}
    <strong>{compare.op}</strong>{' '}
    <output>{compare.right.label} = {compare.right.value}</output>
    <br />
    <small>{compare.verdict}</small>
  </p>
}

export default function LearningScenes({ scene, run }) {
  const steps = getLearningSteps({ scene, run })
  const line = SCENE_LINE[scene.id]

  if (!steps.length) return <p>This step does not run for the current input.</p>

  return <div>
    {steps.map((step, index) => {
      const frame = step.frame
      const done = frame.phase === 'done'
      const maxDp = Math.max(...frame.dp)
      return <section key={index} aria-label={`Frame ${index + 1}`} style={{ marginBottom: 10 }}>
        <p style={{ fontSize: '0.85em', opacity: 0.8 }}>Pseudocode line {line}</p>
        <ValueRow
          label="nums"
          values={frame.nums}
          indexLabels={pointerLabel(frame)}
          highlight={index => frame.i === index || frame.j === index}
        />
        <ValueRow
          label="dp (best length ending at each index)"
          values={frame.dp}
          indexLabels={index => (frame.i === index ? 'i' : '')}
          highlight={index => frame.i === index}
          best={index => done && frame.dp[index] === maxDp}
        />
        <Comparison compare={frame.compare} />
        {done && <p><strong>LIS length = {frame.result}</strong></p>}
        <p>{step.narration}</p>
      </section>
    })}
  </div>
}
