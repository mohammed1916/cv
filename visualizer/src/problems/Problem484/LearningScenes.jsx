// Guided-story scenes for Problem 484. Each scene shows one kind of trace frame (one operation of the
// code), so the picture always matches the line being explained. Everything is read from the frame.

// Scene id -> trace phase(s) it covers, in the order the code reaches them.
export const SCENE_PHASES = {
  'start': ['init'],
  'scan': ['scan'],
  'increase': ['increase'],
  'extend': ['extend'],
  'reverse': ['reverse'],
  'advance': ['advance'],
  'done': ['done'],
}

export const SCENE_TITLES = {
  'start': 'Start with the identity order',
  'scan': 'Read the pattern letter',
  'increase': 'An I keeps the order',
  'extend': 'Grow the D run',
  'reverse': 'Reverse the run',
  'advance': 'Continue after the run',
  'done': 'Return the permutation',
}

// Each step is one trace frame: the narration is the frame's own reason, and the frame drives the picture.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const phases = SCENE_PHASES[scene.id]
  if (!phases) return []
  return run.frames
    .filter(frame => phases.includes(frame.phase))
    .map(frame => ({ title: SCENE_TITLES[scene.id] ?? scene.title, narration: frame.why, frame }))
}

const cell = (active, tone) => ({
  minWidth: 30, textAlign: 'center', fontFamily: 'monospace', padding: '6px 8px', borderRadius: 6,
  border: `1px solid ${active ? '#f59e0b' : 'var(--border)'}`,
  background: tone === 'run' ? '#fde68a' : tone === 'mark' ? '#ddd6fe' : 'var(--surface)',
  color: 'var(--text)', fontWeight: active ? 700 : 400,
})

function Row({ label, children }) {
  return <div style={{ margin: '8px 0' }}>
    <div style={{ fontSize: 12, marginBottom: 4 }}>{label}</div>
    <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>{children}</div>
  </div>
}

// Pattern letters with the current position (i) marked, and the run [from..to] shaded when given.
function PatternRow({ input, current, runFrom, runTo }) {
  return <Row label="Pattern (I = next is larger, D = next is smaller)">
    {[...input].map((letter, index) => {
      const inRun = runFrom != null && index >= runFrom && index < runTo
      return <span key={index} style={{
        ...cell(index === current, inRun ? 'run' : null), width: 26,
        color: letter === 'D' ? '#991b1b' : '#047857', borderColor: index === current ? '#f59e0b' : undefined,
      }}>{letter}</span>
    })}
  </Row>
}

// Permutation values by position. Positions in [from..to] are shaded; mark is used for the before-state.
function PermRow({ label, values, from, to, activeIndex }) {
  return <Row label={label}>
    {values.map((value, index) => {
      const inSpan = from != null && index >= from && index <= to
      return <span key={index} style={cell(index === activeIndex, inSpan ? 'run' : null)}>
        {value}
      </span>
    })}
  </Row>
}

export default function LearningScenes({ scene, run, step }) {
  const frame = step?.frame ?? run?.frames?.find(f => SCENE_PHASES[scene.id]?.includes(f.phase))
  if (!run || !frame) return null
  const input = run.input
  const n = input.length

  // Before a reverse frame, the run still held the values in ascending order, so undo the reversal for the before-state.
  const hasSpan = frame.phase === 'reverse' && frame.from != null
  const before = hasSpan
    ? frame.perm.map((value, index) => (index >= frame.from && index <= frame.to)
      ? frame.perm[frame.from + frame.to - index]
      : value)
    : null

  return <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
    <PatternRow input={input} current={frame.i ?? -1} runFrom={frame.phase === 'extend' ? frame.i : hasSpan ? frame.from : null} runTo={frame.phase === 'extend' ? frame.j : hasSpan ? frame.to + 1 : null} />

    {frame.phase === 'init' && <p style={{ margin: 0, fontSize: 13 }}>
      The pattern has {n} letters, so the permutation needs {n + 1} values: 1 to {n + 1}, each used once.
    </p>}

    {frame.phase === 'scan' && <p style={{ margin: 0, fontSize: 13 }}>
      Position {frame.i} is the next unread letter, and the loop continues while {frame.i} is less than {n}.
    </p>}

    {frame.phase === 'extend' && <p style={{ margin: 0, fontSize: 13 }}>
      The run covers positions {frame.i} to {frame.j}. It grows while the letter at the end is still D.
    </p>}

    {frame.phase === 'advance' && <p style={{ margin: 0, fontSize: 13 }}>
      Scanning resumes at position {frame.i}, the I that ended the run.
    </p>}

    {frame.phase === 'done' && <p style={{ margin: 0, fontSize: 13 }}>
      Every letter has been handled, so the permutation is final.
    </p>}

    {hasSpan
      ? <>
        <PermRow label={`Before: positions ${frame.from} to ${frame.to} still ascending`} values={before} from={frame.from} to={frame.to} />
        <PermRow label="After: the run is reversed" values={frame.perm} from={frame.from} to={frame.to} />
      </>
      : <PermRow label="Permutation so far" values={frame.perm} activeIndex={frame.i} />}

    {frame.result && <p style={{ margin: 0, fontSize: 13 }}>Result: <code>{frame.result.join(' ')}</code></p>}
  </div>
}
