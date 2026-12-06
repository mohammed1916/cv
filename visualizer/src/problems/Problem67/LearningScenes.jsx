// Guided-story scenes for Problem 67 (Add Binary). Every picture reads the trace frame it is
// given: the column pointers, the carry, the bits read, the column total and the emitted result.
// Edge scenes use authored inputs, so they show their case even when the learner's input does not.
import { buildTrace, parseInput } from './algorithm.js'

const WINDOW = 14

// Scene ids in story order. The guided stages (storyGuide.json) own their grouping.
export const SCENE_IDS = [
  'input-output',
  'start-pointers',
  'loop-test',
  'read-bits',
  'add-column',
  'emit-bit',
  'carry-forward',
  'advance',
  'result',
  'edge-unequal-length',
  'edge-carry-out',
]

const EDGE_INPUTS = {
  'edge-unequal-length': '1010 11',
  'edge-carry-out': '11 1',
}

// Which frames each scene draws. A frame is kept when its phase matches and, if given, its activeLine matches.
const FRAME_TESTS = {
  'start-pointers': f => f.phase === 'init',
  'loop-test': f => f.phase === 'check_loop',
  'read-bits': f => f.phase === 'get_vals',
  'add-column': f => f.phase === 'sum',
  'emit-bit': f => f.phase === 'append' && f.activeLine === 6,
  'carry-forward': f => f.phase === 'append' && f.activeLine === 7,
  'advance': f => f.phase === 'advance',
  'result': f => f.phase === 'done',
}

const TEXT = {
  'input-output': 'The input is two binary strings separated by a space. The output is their sum, written as one binary string with no leading zeros except the single digit 0. The strings can be up to 10000 bits long, so the sum is built column by column rather than converted to a number.',
  'start-pointers': 'Addition starts at the least significant bits, which are the right ends of both strings. Two pointers begin there, the carry is 0, and nothing has been written yet.',
  'loop-test': 'The loop keeps going while a pointer is still inside its string, or while a carry of 1 is waiting to be written. This is why a carry can add one more digit after both strings are used up.',
  'read-bits': 'Each pointer reads its bit. A string that has already run out contributes 0, so the shorter string lines up with the longer one.',
  'add-column': 'The column total is the two bits plus the carry from the column to the right. The total can be 0, 1, 2 or 3.',
  'emit-bit': 'The digit written for this column is the total mod 2, which is its remainder after division by 2. Digits are produced from the right, so this one goes to the front of the answer.',
  'carry-forward': 'The total div 2 is the carry for the next column to the left. A total of 2 or 3 leaves a carry of 1, and 0 or 1 leaves no carry.',
  'advance': 'The column is finished, so both pointers step one position toward the front. The next pass of the loop reads the column to their left.',
  'result': 'The bits were written least significant first, so reading them backwards gives the answer from most to least significant. The final frame shows the complete string.',
  'edge-unequal-length': 'In this example the strings have different lengths. The shorter one reads 0 once its pointer passes the start, and the loop continues until both strings are used up.',
  'edge-carry-out': 'Here both strings are used up but a carry of 1 is still waiting. The loop runs one more time with both bits as 0, so the carry becomes the leading 1 of the answer.',
}

const sampleCache = {}
function sampleRun(input) {
  if (!sampleCache[input]) sampleCache[input] = buildTrace(parseInput(input))
  return sampleCache[input]
}

// The run a scene draws from: the learner's run, or an authored one for edge scenes.
function sourceRun(sceneId, run) {
  if (EDGE_INPUTS[sceneId]) return sampleRun(EDGE_INPUTS[sceneId])
  return run
}

// Frames that belong to a scene, in trace order.
function framesFor(sceneId, run) {
  const test = FRAME_TESTS[sceneId]
  if (!test || !run) return []
  return run.frames.filter(test)
}

// Narration for one beat: the scene's own sentence plus the frame's message. One beat per
// frame, so each operation is shown in turn with its own state.
export function getLearningSteps({ scene, run }) {
  const id = scene.id
  const text = TEXT[id]
  if (!text) return []
  if (id === 'input-output') {
    if (!run) return []
    return [{ title: scene.title, narration: text, input: run.input, frame: null }]
  }
  const source = sourceRun(id, run)
  if (!source) return []
  if (EDGE_INPUTS[id]) {
    const frame = source.frames.find(FRAME_TESTS.result)
    return [{ title: scene.title, narration: `${text} ${frame.message}`, input: source.input, frame }]
  }
  return framesFor(id, source).map(frame => ({ title: scene.title, narration: `${text} ${frame.message}`, input: source.input, frame }))
}

// Shows at most WINDOW columns of the two strings, centred on the column being added.
function Board({ a, b, frame }) {
  const width = Math.max(a.length, b.length)
  const k = frame ? a.length - 1 - frame.i : -1 // columns already processed from the right
  const current = k >= 0 && k < width ? width - 1 - k : -1 // column index in the aligned grid
  const start = Math.max(0, Math.min(current >= 0 ? current - Math.floor(WINDOW / 2) : width - WINDOW, width - WINDOW))
  const end = Math.min(width, start + WINDOW)
  const columns = Array.from({ length: Math.max(0, end - start) }, (_, index) => start + index)
  const rowFor = (label, text) => {
    const offset = width - text.length
    return <div className="guided-learning-ab__row" style={{ '--cols': columns.length }}>
      <span>{label}</span>
      {columns.map(col => {
        const pad = col < offset
        const isCurrent = col === current && !pad
        const consumed = current >= 0 && col > current && !pad
        const cls = pad ? 'pad' : isCurrent ? 'current' : consumed ? 'past' : ''
        return <span key={col} className={`guided-learning-ab__cell ${cls}`}>{pad ? '·' : text[col - offset]}</span>
      })}
    </div>
  }
  const carryIn = frame ? frame.carry : 0
  return <section aria-label="Aligned strings" className="guided-learning-ab">
    <p><small>{width > WINDOW ? `Columns ${start + 1} to ${end} of ${width}, counted from the left. ` : ''}Strings are aligned on the right.</small></p>
    {rowFor('a', a)}
    {rowFor('b', b)}
    <div className="guided-learning-ab__row" style={{ '--cols': columns.length }}>
      <span>carry</span>
      {columns.map(col => <span key={col} className="guided-learning-ab__cell carry">{col === current ? carryIn : ''}</span>)}
    </div>
  </section>
}

function Readout({ frame, a, b }) {
  if (!frame) return null
  const k = a.length - 1 - frame.i
  const column = k >= 0 ? `Column ${k + 1} from the right` : 'Before the first column'
  return <dl className="guided-learning-ab__readout">
    <div><dt>Pointer i</dt><dd>{frame.i}</dd></div>
    <div><dt>Pointer j</dt><dd>{frame.j}</dd></div>
    <div><dt>Bit a</dt><dd>{frame.bitA ?? '-'}</dd></div>
    <div><dt>Bit b</dt><dd>{frame.bitB ?? '-'}</dd></div>
    <div><dt>Carry in</dt><dd>{frame.carry}</dd></div>
    <div><dt>Total</dt><dd>{frame.total ?? '-'}</dd></div>
    <div><dt>Where</dt><dd>{column}</dd></div>
  </dl>
}

function ResultSoFar({ frame, fallback }) {
  const text = frame ? frame.result : fallback
  if (!text) return <p><small>No bits written yet.</small></p>
  return <div aria-label="Result so far" className="guided-learning-ab__result">
    {text.split('').map((bit, index) => <span key={`${index}-${bit}`} className={frame?.done ? 'bit done' : 'bit'}>{bit}</span>)}
  </div>
}

export default function LearningScenes({ scene, run, beat }) {
  const id = scene.id
  const text = TEXT[id]
  if (!text) return null
  const src = beat?.input ? sampleOrRun(beat, id, run) : sourceRun(id, run)
  if (!src) return null
  const frame = beat?.frame ?? null
  const { a, b } = src.input
  const showBoard = id !== 'input-output'
  return <div className="guided-learning-ab-scene">
    <p>{text}</p>
    {showBoard && <Board a={a} b={b} frame={frame} />}
    {showBoard && <Readout frame={frame} a={a} b={b} />}
    {frame?.compare && <p className="guided-learning-ab__compare">{frame.compare.left.label} = {frame.compare.left.value}, {frame.compare.right.label} = {frame.compare.right.value}. {frame.compare.verdict}</p>}
    {frame?.why && <p><strong>Why:</strong> {frame.why}</p>}
    <ResultSoFar frame={frame} fallback={src.result} />
    {id === 'input-output' && <p>Input: <code>{a}</code> and <code>{b}</code>. Output: <output>{src.result}</output></p>}
    <style>{`
      .guided-learning-ab{display:flex;flex-direction:column;gap:6px;margin:8px 0}
      .guided-learning-ab__row{display:grid;grid-template-columns:52px repeat(var(--cols),minmax(18px,1fr));gap:3px;align-items:center}
      .guided-learning-ab__row>span:first-child{font:700 12px monospace;color:var(--text-muted)}
      .guided-learning-ab__cell{display:flex;align-items:center;justify-content:center;height:28px;border:2px solid var(--border);border-radius:6px;font:700 13px monospace;background:var(--surface)}
      .guided-learning-ab__cell.pad{border-style:dashed;color:var(--text-muted);background:transparent}
      .guided-learning-ab__cell.past{background:#d1fae5;border-color:#34d399}
      .guided-learning-ab__cell.current{background:#dbeafe;border-color:#0ea5e9;color:#0c4a6e}
      .guided-learning-ab__cell.carry{border-style:dashed;border-color:#f59e0b;background:transparent;color:#92400e}
      .guided-learning-ab__readout{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0;font-size:12px}
      .guided-learning-ab__readout div{padding:4px 8px;border:1px solid var(--border);border-radius:6px;background:var(--surface2)}
      .guided-learning-ab__readout dt{color:var(--text-muted)}
      .guided-learning-ab__readout dd{margin:0;font:700 13px monospace}
      .guided-learning-ab__result{display:flex;flex-wrap:wrap;gap:4px;min-height:32px;padding:6px;border-radius:6px;background:var(--surface)}
      .guided-learning-ab__result .bit{padding:3px 7px;border-radius:4px;background:#dbeafe;color:#1e40af;font:700 14px monospace}
      .guided-learning-ab__result .bit.done{background:#86efac;color:#14532d}
    `}</style>
  </div>
}

// A beat from an edge scene carries its own input; a learner beat uses the learner's run.
function sampleOrRun(beat, id, run) {
  return beat.input ? { input: beat.input, result: beat.frame?.result ?? (sourceRun(id, run)?.result ?? '') } : sourceRun(id, run)
}
