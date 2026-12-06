// Guided-story scenes for Problem 241. Every picture is drawn from the frames of the same run the walkthrough uses,
// so the visual always matches the code line that is highlighted. Frame fields used: phase, range, split, op,
// produced, results, stack and memo. No new trace fields are needed.

const SCENE_TEXT = {
  'trace-enter': 'The code asks for the values of one range of numbers. A range with one number returns that number. A range that was already solved returns its memo.',
  'trace-split': 'For each operator in the range, the code treats it as the last one evaluated. The numbers on its left and right are solved on their own first.',
  'trace-combine': 'Every value from the left side meets every value from the right side with the chosen operator. Each pair is kept, even when two results are equal.',
  'trace-store': 'When every split of the range has been tried, the full list of values is stored in the memo so the same range is never solved twice.',
  'trace-done': 'The whole expression, from the first number to the last, has been solved. Its stored list is the answer.',
}

// Which frame phases each scene draws. The scene id is the one used by the guided story.
const SCENE_PHASES = {
  'trace-enter': ['enter', 'leaf', 'memo_hit'],
  'trace-split': ['split'],
  'trace-combine': ['combine'],
  'trace-store': ['store'],
  'trace-done': ['done'],
}

const TOKEN_STYLE = {
  num: { display: 'inline-flex', flexDirection: 'column', alignItems: 'center', minWidth: 30, padding: '4px 6px', borderRadius: 6, border: '1px solid var(--border)', fontFamily: 'monospace', background: 'var(--surface)', color: 'var(--text)' },
  numInRange: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
  op: { display: 'inline-flex', alignItems: 'center', padding: '4px 6px', fontFamily: 'monospace', color: 'var(--text)' },
  opSplit: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700, borderRadius: 6 },
}

const cell = { padding: '2px 6px', fontFamily: 'monospace', border: '1px solid var(--border)' }

// The expression with the active range and the split operator highlighted, so the frame's range is visible.
function ExpressionRow({ run, frame }) {
  const { nums, ops } = run.input
  const [lo, hi] = frame.range ?? [-1, -1]
  const tokens = []
  nums.forEach((value, index) => {
    tokens.push(<span key={`n${index}`} style={{ ...TOKEN_STYLE.num, ...(index >= lo && index <= hi ? TOKEN_STYLE.numInRange : null) }}>
      {value}<small>#{index}</small>
    </span>)
    if (index < ops.length) {
      tokens.push(<span key={`o${index}`} style={frame.split === index ? { ...TOKEN_STYLE.op, ...TOKEN_STYLE.opSplit } : TOKEN_STYLE.op}>{ops[index]}</span>)
    }
  })
  return <div aria-label="Expression" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', alignItems: 'center', margin: '8px 0' }}>{tokens}</div>
}

// The recursion stack, bottom to top, as the ranges currently being solved.
function StackChips({ stack }) {
  if (!stack?.length) return <small>call stack is empty</small>
  return <div aria-label="Call stack" style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
    {stack.map((range, index) => <span key={index} style={{ ...cell, borderRadius: 6 }}>
      solve {range[0]} to {range[1]}
    </span>)}
  </div>
}

// The memo table: each solved range with its list of values.
function MemoTable({ memo }) {
  if (!memo?.length) return <small>memo is empty</small>
  return <table aria-label="Memo table" style={{ borderCollapse: 'collapse', margin: '6px 0' }}>
    <tbody>
      {memo.map(entry => <tr key={`${entry.range[0]},${entry.range[1]}`}>
        <td style={cell}>range {entry.range[0]} to {entry.range[1]}</td>
        <td style={cell}>[{entry.values.join(', ')}]</td>
      </tr>)}
    </tbody>
  </table>
}

// Values produced by the current frame (combine) or the values already kept for the range (other frames).
function ValueList({ label, values }) {
  if (!values?.length) return null
  return <p aria-label={label}><small>{label}: </small><output>[{values.join(', ')}]</output></p>
}

function FrameCard({ run, frame }) {
  return <li>
    <p>{frame.message}</p>
    <ExpressionRow run={run} frame={frame} />
    {frame.split !== undefined && frame.op !== undefined && <p><small>Split operator {frame.op} between numbers {frame.split} and {frame.split + 1}.</small></p>}
    <StackChips stack={frame.stack} />
    <ValueList label="Produced by this split" values={frame.produced} />
    <ValueList label="Values so far for this range" values={frame.results} />
    <MemoTable memo={frame.memo} />
  </li>
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const phases = SCENE_PHASES[scene.id]
  const text = SCENE_TEXT[scene.id]
  if (!phases || !text) return []
  const frames = run.frames.filter(frame => phases.includes(frame.phase))
  if (!frames.length) return [{ title: scene.title, narration: text }]
  return frames.map(frame => ({ title: scene.title, narration: `${text} ${frame.message}`, frame }))
}

export default function LearningScenes({ scene, run }) {
  const phases = SCENE_PHASES[scene.id]
  const text = SCENE_TEXT[scene.id]
  if (!run || !phases || !text) return null
  const frames = run.frames.filter(frame => phases.includes(frame.phase))
  return <>
    <p>{text}</p>
    {frames.length
      ? <ol>{frames.map((frame, index) => <FrameCard key={index} run={run} frame={frame} />)}</ol>
      : <p><em>This step does not run for the current input.</em></p>}
  </>
}
