// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { code } from './algorithm.js'

// Scene order for the story. Each id is either a text scene or a frame scene.
export const learningScenes = [
  { id: 'input-output', title: 'Input and output' },
  { id: 'ends', title: 'Take one end' },
  { id: 'gain-meaning', title: 'Score difference' },
  { id: 'start', title: 'Start with the full row' },
  { id: 'enter', title: 'Enter an interval' },
  { id: 'single', title: 'One number left' },
  { id: 'memo-hit', title: 'Reuse a memo entry' },
  { id: 'take-left', title: 'Option: take left' },
  { id: 'take-right', title: 'Option: take right' },
  { id: 'store', title: 'Keep the better end' },
  { id: 'return', title: 'Return the gain' },
  { id: 'decide', title: 'Decide the winner' },
]

// Text for each scene. One or two sentences; frame scenes add the frame message after this text.
const SCENE_TEXT = {
  'input-output': 'The input is an array of 1 to 20 non-negative integers. The output is true when Player 1 finishes with at least as many points as Player 2 under best play.',
  'ends': 'Players alternate, and each turn takes the number at the left end or the right end of what remains. The row shrinks by one each turn, so the recursion always ends.',
  'gain-meaning': 'The key value is gain(i, j): the mover score minus the opponent score on nums[i..j] under best play. Player 1 wins exactly when gain for the whole row is 0 or more.',
  'start': 'The method starts with the whole row and an empty memo table. Nothing has been solved yet, so every interval must be computed.',
  'enter': 'Each call works on one interval nums[i..j], and the stack lists the calls still waiting for an answer. The newest call is on top.',
  'single': 'When one number is left, the mover has no choice and takes it. This is the base case that stops the recursion.',
  'memo-hit': 'A memo hit means this interval was already solved, so its stored gain is returned at once. This is what keeps the work to one solve per interval.',
  'take-left': 'Taking the left end scores nums[i] for the mover. The opponent then moves first on the rest, so their gain is subtracted.',
  'take-right': 'Taking the right end scores nums[j] for the mover, with the same subtraction of the opponent gain on the rest. Both ends are now compared.',
  'store': 'The mover picks the better of the two ends. The larger option is stored in the memo for this interval.',
  'return': 'The stored gain goes back to the caller, which uses it as the opponent gain one level up.',
  'decide': 'The recursion returned to the full row, so gain(0, n - 1) is final. Player 1 wins when that gain is 0 or more.',
}

// Frame scenes: each one shows the trace frames that match one line or phase of the method.
const FRAME_FILTERS = {
  'start': frame => frame.phase === 'init',
  'enter': frame => frame.phase === 'call',
  'single': frame => frame.phase === 'base',
  'memo-hit': frame => frame.phase === 'hit',
  'take-left': frame => frame.phase === 'option' && frame.activeLine === 7,
  'take-right': frame => frame.phase === 'option' && frame.activeLine === 8,
  'store': frame => frame.phase === 'store' && frame.activeLine === 9,
  'return': frame => frame.phase === 'store' && frame.activeLine === 10,
  'decide': frame => frame.phase === 'done',
}

// One beat per matching frame. The narration is the scene text plus that frame's own message.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const text = SCENE_TEXT[scene.id]
  const filter = FRAME_FILTERS[scene.id]
  if (!filter) return text ? [{ title: scene.title, narration: text }] : []
  return run.frames.filter(filter).map(frame => ({ title: scene.title, narration: `${text} ${frame.message}`, frame }))
}

const CELL = {
  base: { minWidth: 44, padding: '6px 8px', borderRadius: 6, border: '1px solid var(--border)', display: 'inline-flex', flexDirection: 'column', alignItems: 'center', fontFamily: 'monospace', background: 'var(--surface)', color: 'var(--text)' },
  inside: { background: '#e0f2fe', borderColor: '#0ea5e9', color: '#0f172a' },
  end: { background: '#fbbf24', borderColor: '#b45309', color: '#111827', fontWeight: 700 },
  outside: { opacity: 0.4 },
}

// The row of numbers. Cells inside the current interval are blue, and its two ends are amber.
function NumberRow({ nums, i, j }) {
  const active = i !== null && i !== undefined
  return <div aria-label="Number row" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', margin: '8px 0' }}>
    {nums.map((value, index) => {
      const isEnd = active && (index === i || index === j)
      const inside = active && index >= i && index <= j
      const state = isEnd ? CELL.end : inside ? CELL.inside : active ? CELL.outside : null
      return <span key={index} style={{ ...CELL.base, ...state }}>
        <small style={{ fontSize: '0.7em' }}>{index}</small>
        <strong>{value}</strong>
        {isEnd && <small style={{ fontSize: '0.7em' }}>{index === i ? 'left' : 'right'}</small>}
      </span>
    })}
  </div>
}

// Triangular table of solved intervals. The current interval is outlined, and a memo hit is highlighted.
function MemoTable({ n, memo, frame, hit }) {
  const solved = new Map(memo.map(entry => [`${entry.i},${entry.j}`, entry.value]))
  const cell = (row, column) => {
    const key = `${row},${column}`
    const value = solved.get(key)
    const current = frame.i === row && frame.j === column
    const style = { ...CELL.base, minWidth: 30, padding: '3px 4px', fontSize: 12 }
    if (value !== undefined) Object.assign(style, { background: '#dcfce7', color: '#14532d', fontWeight: 700 })
    if (hit && current) Object.assign(style, { background: '#ddd6fe', color: '#2e1065' })
    if (current) Object.assign(style, { outline: '2px solid #f59e0b' })
    return <span key={key} style={style}>{value !== undefined ? value : ''}</span>
  }
  return <section aria-label="Memo table">
    <h4 style={{ margin: '6px 0', fontSize: 12 }}>Memo: solved gain for (i, j), {memo.length} stored</h4>
    <div style={{ display: 'grid', gap: 2, gridTemplateColumns: `auto repeat(${n}, minmax(30px, 1fr))`, overflow: 'auto' }}>
      <span />
      {Array.from({ length: n }, (_, column) => <span key={`h${column}`} style={{ textAlign: 'center', fontSize: 12, opacity: 0.75 }}>j{column}</span>)}
      {Array.from({ length: n }, (_, row) => <div key={`r${row}`} style={{ display: 'contents' }}>
        <span style={{ fontSize: 12, opacity: 0.75 }}>i{row}</span>
        {Array.from({ length: n }, (_, column) => column >= row
          ? cell(row, column)
          : <span key={`${row},${column}`} />)}
      </div>)}
    </div>
  </section>
}

// Calls still waiting for an answer, bottom to top. The newest call is on the right.
function CallStack({ stack }) {
  return <section aria-label="Calls in progress">
    <h4 style={{ margin: '6px 0', fontSize: 12 }}>Calls in progress</h4>
    {stack.length === 0 ? <small>none</small> : <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
      {stack.map((entry, index) => <span key={`${index}-${entry.i}-${entry.j}`} style={{ padding: '3px 8px', borderRadius: 4, background: '#dbeafe', color: '#1e3a8a', fontFamily: 'monospace', fontSize: 12 }}>
        gain({entry.i}, {entry.j})
      </span>)}
    </div>}
  </section>
}

// The pseudocode with the frame's line highlighted, so the picture and the code line match.
function CodeLines({ activeLine }) {
  return <pre aria-label="Pseudocode" style={{ fontSize: 12, margin: '8px 0', padding: 8, borderRadius: 6, background: 'var(--surface)', overflow: 'auto' }}>
    {code.map((line, index) => <div key={index} style={{
      whiteSpace: 'pre', fontWeight: index + 1 === activeLine ? 700 : 400,
      background: index + 1 === activeLine ? '#fef3c7' : 'transparent', color: 'var(--text)',
    }}>{line}</div>)}
  </pre>
}

// Arithmetic for the two options, derived from the frame and the input row.
function OptionMath({ run, frame }) {
  const { i, j, takeLeft, takeRight } = frame
  const nums = run.input
  if (frame.activeLine === 7) {
    const leftRest = nums[i] - takeLeft
    return <p aria-label="Left option" style={{ margin: '6px 0' }}>
      take left = nums[{i}] - gain({i + 1}, {j}) = {nums[i]} - {leftRest} = <output>{takeLeft}</output>
    </p>
  }
  const rightRest = nums[j] - takeRight
  return <>
    <p aria-label="Left option" style={{ margin: '6px 0' }}>take left = <output>{takeLeft}</output></p>
    <p aria-label="Right option" style={{ margin: '6px 0' }}>
      take right = nums[{j}] - gain({i}, {j - 1}) = {nums[j]} - {rightRest} = <output>{takeRight}</output>
    </p>
  </>
}

// Compare the two options, as recorded on the store frame.
function Verdict({ compare }) {
  if (!compare) return null
  return <p aria-label="Comparison" style={{ margin: '6px 0' }}>
    {compare.left.label} {compare.left.value} {compare.op} {compare.right.label.toLowerCase()} {compare.right.value}. {compare.verdict}
  </p>
}

// Shows the full row with no interval selected. Used by the text-only scenes.
function WholeRow({ run }) {
  return <NumberRow nums={run.input} i={0} j={run.input.length - 1} />
}

// The main picture for one frame: row, memo, calls, code line and the options that are known so far.
function FrameView({ run, frame, id }) {
  const n = run.input.length
  const showOptions = frame.activeLine === 7 || frame.activeLine === 8
  return <>
    <NumberRow nums={run.input} i={frame.i} j={frame.j} />
    <p style={{ margin: '4px 0' }}>{frame.why}</p>
    {showOptions && <OptionMath run={run} frame={frame} />}
    {frame.compare && id !== 'take-left' && id !== 'take-right' && <Verdict compare={frame.compare} />}
    <MemoTable n={n} memo={frame.memo} frame={frame} hit={id === 'memo-hit'} />
    <CallStack stack={frame.stack} />
    <CodeLines activeLine={frame.activeLine} />
    {frame.done && <div aria-label="Winner" style={{ padding: 10, borderRadius: 6, fontWeight: 700, textAlign: 'center',
      background: frame.winner ? '#dcfce7' : '#fee2e2', color: frame.winner ? '#14532d' : '#7f1d1d' }}>
      {frame.winner ? 'Player 1 can win (or tie)' : 'Player 1 cannot win'}, gain = {frame.value}
    </div>}
  </>
}

export default function LearningScenes({ scene, run, beat }) {
  const id = scene.id
  const text = SCENE_TEXT[id] ?? scene.title

  if (!FRAME_FILTERS[id]) {
    return <>
      <p>{text}</p>
      {run && <WholeRow run={run} />}
      {run && id === 'input-output' && <p>Result for the current input: <output>{run.result ? 'Player 1 wins or ties' : 'Player 1 loses'}</output></p>}
    </>
  }

  const frame = beat?.frame ?? run?.frames.find(FRAME_FILTERS[id])
  if (!frame) return <>
    <p>{text}</p>
    <p><em>This step does not run for the current input.</em></p>
  </>

  return <>
    <p>{text}</p>
    <FrameView run={run} frame={frame} id={id} />
  </>
}
