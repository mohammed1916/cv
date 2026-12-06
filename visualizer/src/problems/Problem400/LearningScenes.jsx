// Scenes for the guided story. Every picture is drawn from the frames of the same run the walkthrough uses.
// Each scene shows one operation from algorithm.js: the block ladder, the block check, the skip,
// the number lookup, and the final digit read.

const LADDER_ROWS = 10

// The phases of algorithm.js that each scene covers, in the order the code runs them.
const SCENE_PHASES = {
  'input-output': ['init'],
  'length-blocks': ['init', 'init_vars'],
  'check-block': ['check_range'],
  'skip-block': ['range_update'],
  'locate-number': ['find_number', 'calculate'],
  'read-digit': ['extract_digit', 'done'],
}

// Narration written for this folder. It describes the operation, not any statement example.
export const SCENE_TEXT = {
  'input-output': 'The input is one position n, from 1 to 2 to the power 31 minus 1. The output is the single digit at that position in the endless string made by writing 1, 2, 3, ... one after another. Only that one digit is needed, so the string is never built.',
  'length-blocks': 'Numbers with d digits form one block. The block holds 9 times 10 to the power d minus 1 numbers, and each writes d digits. The table lists these block sizes, and the search skips over them one at a time.',
  'check-block': 'Compare the remaining position with the digits in the current block. If the position is larger, the whole block lies before it, so the block is skipped. If not, the target is inside this block.',
  'skip-block': 'Subtract the block digits from the position, then move to the next digit length. The count of numbers grows tenfold, and the first number of the next block is ten times larger.',
  'locate-number': 'With the position inside a block of d-digit numbers, each number takes d positions. Integer division counts the whole numbers before the position, which gives the number that holds the target digit.',
  'read-digit': 'The offset inside that number picks one character, counting from 0 on the left. Reading that character gives the digit. The loop has already ended, so this is the answer.',
}

const SCENE_TITLE_FALLBACK = 'This step does not run for the current input.'

const fmt = value => (typeof value === 'number' ? value.toLocaleString('en-US') : String(value))

// Replays the scene's frames for one run and returns one narration beat per frame.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const phases = SCENE_PHASES[scene.id]
  if (!phases) return []
  const frames = run.frames.filter(frame => phases.includes(frame.phase))
  if (!frames.length) return [{ title: scene.title, narration: SCENE_TITLE_FALLBACK, frame: null }]
  if (scene.id === 'input-output' || scene.id === 'length-blocks') {
    return [{ title: scene.title, narration: SCENE_TEXT[scene.id], frame: frames[0] }]
  }
  return frames.map(frame => ({ title: scene.title, narration: frame.why, frame }))
}

// Table of digit-length blocks. Blocks shorter than the current length are struck through as skipped.
function BlockLadder({ length, skipped, count, start }) {
  const rows = Array.from({ length: LADDER_ROWS }, (_, i) => {
    const digits = i + 1
    const low = 10 ** (digits - 1)
    const high = 10 ** digits - 1
    return { digits, low, high, total: 9 * low * digits }
  })
  return <section aria-label="Digit-length blocks">
    <table className="nd-ladder">
      <thead><tr><th>length</th><th>numbers</th><th>digits in block</th><th>state</th></tr></thead>
      <tbody>
        {rows.map(row => {
          const current = row.digits === length
          const done = row.digits < length
          return <tr key={row.digits} className={current ? 'nd-row--current' : done ? 'nd-row--skipped' : ''}>
            <td>{row.digits}</td>
            <td>{fmt(row.low)}–{fmt(row.high)}</td>
            <td>{fmt(row.total)}</td>
            <td>{current ? 'current block' : done ? 'skipped' : 'later'}</td>
          </tr>
        })}
      </tbody>
    </table>
    <p className="nd-note">length = <b>{length}</b>, count = <b>{fmt(count)}</b>, start = <b>{fmt(start)}</b>, digits skipped so far = <b>{fmt(skipped)}</b></p>
  </section>
}

// Two bars for the comparison in the frame. Widths are proportional to the larger value.
function ComparisonBars({ compare }) {
  const max = Math.max(compare.left.value, compare.right.value, 1)
  const bar = (item, color) => <div>
    <span className="nd-bar-label">{item.label} = <b>{fmt(item.value)}</b></span>
    <div className="nd-bar-track"><div className="nd-bar-fill" style={{ width: `${Math.max(2, (item.value / max) * 100)}%`, background: color }} /></div>
  </div>
  return <div aria-label="Comparison" className="nd-bars">
    {bar(compare.left, '#f59e0b')}
    {bar(compare.right, '#64748b')}
    <p className="nd-note">{compare.left.label} {compare.op} {compare.right.label}: {compare.verdict}</p>
  </div>
}

// The concatenated numbers around the target. The target digit is highlighted.
function ConcatWindow({ num, index, digit }) {
  const values = [num - 1, num, num + 1].filter(value => value >= 1)
  return <div aria-label="Concatenated text around the target number" className="nd-window">
    {values.map(value => <span key={value} className={value === num ? 'nd-number nd-number--target' : 'nd-number'}>
      {[...String(value)].map((char, position) => <b key={position}
        className={value === num && position === index ? 'nd-digit nd-digit--target' : 'nd-digit'}>{char}</b>)}
    </span>)}
    {digit !== undefined && digit !== null && <small className="nd-note">digit {digit}</small>}
  </div>
}

function sceneBody(scene, frame, run) {
  const id = scene.id
  if (id === 'input-output') return <>
    <p>Position n: <output>{fmt(run.input)}</output></p>
    <p>Answer digit: <output>{run.result}</output></p>
  </>
  if (id === 'length-blocks') return <BlockLadder length={frame.length} skipped={frame.skipped} count={frame.count} start={frame.start} />
  if (id === 'check-block' && frame.compare) return <>
    <BlockLadder length={frame.length} skipped={frame.skipped} count={frame.count} start={frame.start} />
    <ComparisonBars compare={frame.compare} />
  </>
  if (id === 'skip-block') return <>
    <BlockLadder length={frame.length} skipped={frame.skipped} count={frame.count} start={frame.start} />
    <p>Position left: <output>{fmt(frame.n)}</output></p>
  </>
  if (id === 'locate-number') return <>
    <p>Position inside this block: <output>{fmt(frame.n)}</output>, number: <output>{fmt(frame.num)}</output>, offset: <output>{frame.index ?? '…'}</output></p>
    {frame.num !== null && <ConcatWindow num={frame.num} index={frame.index ?? -1} digit={null} />}
  </>
  if (id === 'read-digit') return <>
    {frame.num !== null && frame.index !== null && <ConcatWindow num={frame.num} index={frame.index} digit={frame.digit} />}
    <p>Return <output>{frame.digit ?? run.result}</output></p>
  </>
  return null
}

export default function LearningScenes({ scene, run, beat }) {
  if (!run) return <p>No valid input.</p>
  const phases = SCENE_PHASES[scene.id] ?? []
  const frame = beat?.frame ?? run.frames.find(item => phases.includes(item.phase)) ?? run.frames[0]
  const narration = beat?.narration ?? SCENE_TEXT[scene.id] ?? scene.title
  return <div className="nd-scene">
    <p>{narration}</p>
    {sceneBody(scene, frame, run)}
    <style>{`
      .nd-scene{display:flex;flex-direction:column;gap:12px}
      .nd-ladder{width:100%;border-collapse:collapse;font-size:12px}
      .nd-ladder th,.nd-ladder td{padding:4px 6px;border-bottom:1px solid var(--border);text-align:left}
      .nd-row--current td{background:#fef3c7;font-weight:700;color:#0f172a;}
      .nd-row--skipped td{color:var(--text-muted);text-decoration:line-through}
      .nd-bars{display:flex;flex-direction:column;gap:6px;font-size:13px}
      .nd-bar-track{height:10px;border-radius:5px;background:var(--border);overflow:hidden}
      .nd-bar-fill{height:100%}
      .nd-window{display:flex;gap:10px;flex-wrap:wrap;align-items:center}
      .nd-number{display:inline-flex;padding:4px 6px;border:1px solid var(--border);border-radius:6px;font-family:monospace}
      .nd-number--target{border-color:#f59e0b}
      .nd-digit{padding:2px 4px;border-radius:3px}
      .nd-digit--target{background:#f59e0b;color:#111827;font-weight:700}
      .nd-note{margin:6px 0 0;font-size:12px;color:var(--text-muted)}
    `}</style>
  </div>
}
