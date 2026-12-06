// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { buildTrace } from './algorithm.js'

// Each scene shows the frames of one pseudocode step. The phase names match algorithm.js.
const SCENE_PHASE = { start: 'init', check: 'check', read: 'read', add: 'add', write: 'write', carry: 'carry', advance: 'advance', finish: 'done' }

// Narration for each scene. The frame message is appended, so each beat has two to four sentences.
const SCENE_TEXT = {
  'input-output': 'The input is a JSON pair of digit strings, and the output is their sum as a string. The program never converts a whole string to a number, so long inputs stay safe.',
  start: 'Both pointers start at the last digit, because addition begins in the ones column. The carry starts at 0 and nothing has been written yet.',
  check: 'The loop keeps going while either number still has a digit or a carry is waiting. Once both are used up and the carry is 0, the loop stops.',
  read: 'Each number contributes the digit in the current column. A number that has run out of digits contributes 0, so the shorter number is treated as padded on the left.',
  add: 'The two digits and the incoming carry are added together. This total can be as large as 19, so it may need a carry into the next column.',
  write: 'The ones digit of the total is the digit this column keeps. It goes at the left end of the answer, since the columns are visited from the right.',
  carry: 'The total is compared with 10. A total of 10 or more leaves a carry of 1 for the next column, because the tens digit moves left.',
  advance: 'Both pointers move one column toward the start of their strings. The next pass reads the digits that sit to the left.',
  finish: 'The answer is complete when the loop stops. The digits written so far, in order, form the sum.',
  'edge-final-carry': 'A final carry can create a digit that neither input has. For 99 plus 1, the first two columns write 0 and carry 1, then the leftover carry writes 1 in a new leftmost column.',
}

const FINAL_CARRY_INPUT = ['99', '1']

const TEXT_STYLE = { fontFamily: 'monospace' }

function DigitRow({ label, digits, activeIndex, width, highlight }) {
  const cells = Array.from({ length: width }, (_, column) => {
    const offset = column - (width - digits.length)
    return { digit: offset >= 0 ? digits[offset] : '', offset }
  })
  return <div aria-label={`${label} digits`} style={{ display: 'grid', gridTemplateColumns: `52px repeat(${width}, minmax(28px, 1fr))`, gap: 4, alignItems: 'center', marginBottom: 6 }}>
    <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', ...TEXT_STYLE }}>{label}</span>
    {cells.map((cell, column) => {
      const active = cell.offset >= 0 && cell.offset === activeIndex
      const blank = cell.digit === ''
      return <span key={column} style={{
        textAlign: 'center', padding: '6px 0', borderRadius: 4, fontWeight: 700, ...TEXT_STYLE,
        border: active ? '2px solid var(--primary)' : blank ? '1px dashed var(--border)' : '1px solid var(--border)',
        background: active ? highlight : blank ? 'transparent' : 'var(--surface)',
        color: active ? 'var(--on-primary, #fff)' : 'var(--text)',
      }}>{cell.digit}</span>
    })}
  </div>
}

// Both numbers aligned on the right. The active column is highlighted for each number, and the carry sits beside them.
function Columns({ run, frame }) {
  const [num1, num2] = run.input
  const width = Math.max(num1.length, num2.length) + 1
  const reading = frame.phase === 'read'
  const showA = !reading || frame.activeLine === 4
  const showB = !reading || frame.activeLine === 5
  return <figure aria-label="Columns for the current step" style={{ margin: '8px 0' }}>
    <DigitRow label="num1" digits={num1} activeIndex={showA ? frame.i : null} width={width} highlight="#c7d2fe" />
    <DigitRow label="num2" digits={num2} activeIndex={showB ? frame.j : null} width={width} highlight="#bbf7d0" />
    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 4 }}>
      <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', width: 52, ...TEXT_STYLE }}>carry</span>
      <output aria-label="carry" style={{ minWidth: 32, padding: '4px 10px', borderRadius: 4, border: '2px solid #f59e0b', background: '#fef3c7', color: '#92400e', fontWeight: 700, ...TEXT_STYLE }}>{frame.carry}</output>
    </div>
  </figure>
}

// The arithmetic of the current column, shown only once the digits have been read.
function ColumnSum({ frame }) {
  if (frame.phase === 'read') {
    const which = frame.activeLine === 4 ? 'num1' : 'num2'
    const value = frame.activeLine === 4 ? frame.a : frame.b
    return <p style={{ ...TEXT_STYLE, margin: 0 }}>Reading {which}: digit <strong>{value}</strong></p>
  }
  if (frame.total == null || !['add', 'write', 'carry', 'advance'].includes(frame.phase)) return null
  return <p style={{ ...TEXT_STYLE, margin: 0 }}>
    {frame.a} + {frame.b} + carry {frame.total - frame.a - frame.b} = {frame.total}
    {frame.digit != null && <> → write <strong>{frame.digit}</strong></>}
  </p>
}

// The column sum against 10. The carry is decided by this comparison.
function CarryCompare({ frame }) {
  if (!frame.compare) return null
  const { left, right, op, verdict } = frame.compare
  return <div aria-label="Carry comparison" style={{ ...TEXT_STYLE, margin: '8px 0', padding: '6px 10px', borderRadius: 4, background: 'var(--surface2)', border: '1px solid var(--border)' }}>
    <div>{left.label} {left.value} {op} {right.label} {right.value}</div>
    <small>{verdict}</small>
  </div>
}

// The answer written so far, with the newest digit on the left.
function Answer({ written }) {
  return <div aria-label="Answer so far" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', minHeight: 34, padding: 6, borderRadius: 6, background: '#fce7f3', color: '#0f172a' }}>
    {written === ''
      ? <span style={{ color: 'var(--text-muted)', fontSize: 12, alignSelf: 'center' }}>empty</span>
      : written.split('').map((digit, index) => <span key={index} style={{ padding: '6px 9px', border: '2px solid #be185d', borderRadius: 4, background: '#fff', color: '#be185d', fontWeight: 700, ...TEXT_STYLE }}>{digit}</span>)}
  </div>
}

// One frame of the column walk: the digits, the sum, the comparison, and the answer so far.
function FrameView({ run, frame }) {
  return <>
    <Columns run={run} frame={frame} />
    <ColumnSum frame={frame} />
    <CarryCompare frame={frame} />
    <h4 style={{ margin: '10px 0 4px', fontSize: 12 }}>Answer written so far</h4>
    <Answer written={frame.written} />
  </>
}

// Shows the whole sum once the loop ends, with the column count and the final answer.
function Outcome({ run }) {
  const columns = Math.max(run.input[0].length, run.input[1].length)
  return <>
    <Columns run={run} frame={{ phase: 'done', i: -1, j: -1, carry: 0, activeLine: 10 }} />
    <p>The sum is <output>{run.result}</output>. The loop visited {columns} columns, plus one more when a final carry was left.</p>
    <Answer written={run.result} />
  </>
}

// The final carry case: 99 plus 1 writes a digit that neither input has.
function FinalCarry() {
  const sample = buildTrace(FINAL_CARRY_INPUT)
  const carries = sample.frames.filter(frame => frame.phase === 'carry')
  const last = carries[carries.length - 1]
  return <>
    <FrameView run={sample} frame={last} />
    <p>The answer <output>{sample.result}</output> has one more digit than either input.</p>
  </>
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const id = scene.id
  const text = SCENE_TEXT[id]
  if (!text) return []
  if (id === 'input-output') return [{ title: scene.title, narration: text }]
  if (id === 'edge-final-carry') {
    const sample = buildTrace(FINAL_CARRY_INPUT)
    const carries = sample.frames.filter(frame => frame.phase === 'carry')
    return [{ title: scene.title, narration: `${text} ${carries[carries.length - 1].message}` }]
  }
  const phase = SCENE_PHASE[id]
  if (!phase) return []
  return run.frames.filter(frame => frame.phase === phase).map(frame => ({
    title: scene.title,
    narration: `${text} ${frame.message}`,
    frame,
  }))
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id
  if (id === 'input-output') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Outcome run={run} />
  </>
  if (id === 'edge-final-carry') return <>
    <p>{SCENE_TEXT[id]}</p>
    <FinalCarry />
  </>
  const phase = SCENE_PHASE[id]
  if (!phase) return <p>{SCENE_TEXT[id] ?? scene.title}</p>
  const frames = run.frames.filter(frame => frame.phase === phase)
  if (!frames.length) return <p>{SCENE_TEXT[id]} This step does not run for the current input.</p>
  return <>
    <p>{SCENE_TEXT[id]}</p>
    <ol style={{ paddingLeft: 0, listStyle: 'none', margin: 0 }}>{frames.map((frame, index) => <li key={index} style={{ marginBottom: 12 }}>
      <p>{frame.message}</p>
      <FrameView run={run} frame={frame} />
    </li>)}</ol>
  </>
}
