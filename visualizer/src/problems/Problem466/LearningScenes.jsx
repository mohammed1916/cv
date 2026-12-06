// Scenes for the guided story. Every picture is drawn from the trace frames of the same run.
import { buildTrace, parseInput } from './algorithm.js'

// Own wording for each scene. These are independent explanations, not statement text.
export const SCENE_TEXT = {
  'input-output': 'The input is s1, n1, s2 and n2. s1 is written n1 times in a row, and s2 is a target block. The output is M, the largest number of s2 copies that can be read in order inside the long s1 run, divided by n2 and rounded down.',
  'req-repeat-blocks': 'A subsequence keeps the letters in order but may skip letters between them. Checking s2 repeated M times against the long s1 run letter by letter is too slow, so the method records one block of progress at a time.',
  'table-setup': 'Each pointer position in s2 gets one row. A row stores how many full copies of s2 finish while one copy of s1 is scanned from that pointer, and the pointer position where that scan ends.',
  'table-row': 'Scan one copy of s1 from this row start. A letter that matches s2 at the pointer moves the pointer forward. When the pointer passes the end of s2, it wraps to 0 and one more copy is counted.',
  'walk-start': 'The walk starts at pointer 0 with no copies counted. Each copy of s1 then reads the table row for the current pointer.',
  'walk-add': 'Add the completed copies stored in the row for the current pointer to the running total.',
  'walk-move': 'Move the pointer to the landing spot stored in that row, so the next copy of s1 starts there.',
  'expected-answer': 'After all n1 copies have been walked, the total is the number of completed s2 copies. Divide it by n2 and round down to get the answer.',
  'edge-missing-letter': 'If s1 never supplies a letter that s2 needs, the pointer cannot finish a copy of s2. Every row is zero, so the walk adds nothing.',
}

const FRAME_FILTERS = {
  'table-setup': frame => frame.phase === 'init',
  'table-row': frame => frame.phase === 'table',
  'walk-start': frame => frame.phase === 'block' && frame.block === 0,
  'walk-add': frame => frame.activeLine === 11,
  'walk-move': frame => frame.activeLine === 12,
  'expected-answer': frame => frame.phase === 'done',
}

const SINGLE_SCENES = ['input-output', 'req-repeat-blocks']

// Authored edge inputs for the edge scene. Each one is independent of the statement examples.
const EDGE_INPUTS = {
  'edge-missing-letter': { label: 'a letter of s2 never appears in s1', input: 'abc,3,ad,1' },
}

function edgeRun(id) {
  const edge = EDGE_INPUTS[id]
  return edge ? buildTrace(parseInput(edge.input)) : null
}

export function getLearningSteps({ scene, run }) {
  const id = scene.id
  if (EDGE_INPUTS[id]) {
    const sample = edgeRun(id)
    return [{
      title: scene.title,
      narration: `${SCENE_TEXT[id]} Example: ${EDGE_INPUTS[id].label}, so the answer is ${sample.result}.`,
      frame: sample.frames.at(-1),
      run: sample,
    }]
  }
  if (!run) return []
  if (SINGLE_SCENES.includes(id)) return [{ title: scene.title, narration: SCENE_TEXT[id], frame: null, run }]
  const filter = FRAME_FILTERS[id]
  if (!filter) return []
  return run.frames.filter(filter).map(frame => ({ title: scene.title, narration: frame.why, frame, run }))
}

const CELL = {
  base: { minWidth: 30, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6, border: '1px solid var(--border)', display: 'inline-flex', flexDirection: 'column', alignItems: 'center' },
  kept: { background: 'var(--surface)', color: 'var(--text)' },
  pair: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
  top: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
}

const ROW = { display: 'flex', gap: 4, flexWrap: 'wrap', alignItems: 'flex-start', margin: '8px 0' }

// One letter cell. The caption is optional and sits under the letter.
function Cell({ letter, state, caption, index }) {
  return <span style={{ ...CELL.base, ...CELL[state] }}>
    {index !== undefined && <small style={{ fontSize: '0.7em' }}>{index}</small>}
    <span>{letter}</span>
    {caption && <small style={{ fontSize: '0.7em' }}>{caption}</small>}
  </span>
}

// The target s2 with its indexes. The highlighted cell is the pointer for the current frame.
function TargetRow({ s2, pointer }) {
  return <div aria-label="Target s2 with pointer" style={ROW}>
    <span>s2:</span>
    {[...s2].map((letter, i) => <Cell key={i} index={i} letter={letter} state={i === pointer ? 'top' : 'kept'} />)}
  </div>
}

// A plain row of the letters of s1, read once.
function Letters({ label, text }) {
  return <div aria-label={label} style={ROW}>
    <span>{label}:</span>
    {[...text].map((letter, i) => <Cell key={i} letter={letter} state="kept" />)}
  </div>
}

// One copy of s1 for a table row. Each letter shows the pointer before and after it.
function ScanStrip({ scan, start }) {
  return <div aria-label={`One copy of s1 scanned from row ${start}`} style={ROW}>
    <span>Scan from row {start}:</span>
    {scan.map((step, i) => <Cell key={i} letter={step.ch}
      state={step.to !== step.from || step.wrapped ? 'pair' : 'kept'}
      caption={`${step.from}→${step.to}${step.wrapped ? ' +1' : ''}`} />)}
  </div>
}

// Table rows are known only after their scan. The active row is the one being built or walked.
function PassTable({ run, frame }) {
  const m = run.input.s2.length
  const ready = frame.phase !== 'init'
  const upTo = frame.phase === 'table' ? frame.start : m - 1
  const activeRow = frame.phase === 'table' ? frame.start : frame.phase === 'done' ? null : frame.from ?? frame.j ?? null
  return <table style={{ borderCollapse: 'collapse', fontSize: 12, margin: '8px 0' }}>
    <thead><tr><th style={TH}>row</th><th style={TH}>completed copies</th><th style={TH}>lands at</th></tr></thead>
    <tbody>
      {Array.from({ length: m }, (_, i) => {
        const known = ready && i <= upTo
        const style = i === activeRow ? { background: '#dbeafe', fontWeight: 700, color: '#0f172a' } : {}
        return <tr key={i} style={style}>
          <td style={TD}>{i}</td>
          <td style={TD}>{known ? frame.cnt[i] : '–'}</td>
          <td style={TD}>{known ? frame.nxt[i] : '–'}</td>
        </tr>
      })}
    </tbody>
  </table>
}

const TH = { border: '1px solid var(--border)', padding: '4px 10px', textAlign: 'center' }
const TD = { border: '1px solid var(--border)', padding: '4px 10px', textAlign: 'center' }

// The walk so far: each copy of s1 that read a row, up to the current copy.
function WalkHistory({ run, frame }) {
  if (frame.phase !== 'block' || !frame.block) return null
  const copies = run.frames.filter(f => f.activeLine === 11 && f.block <= frame.block)
  return <ol aria-label="Copies walked so far" style={{ fontSize: 12, paddingLeft: 20 }}>
    {copies.map(f => <li key={f.block}>Copy {f.block}: row {f.from} adds {f.cnt[f.from]}, total {f.total}</li>)}
  </ol>
}

function Totals({ run, frame }) {
  return <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 8, margin: '8px 0' }}>
    <div><span>Copies of s1 walked</span><strong> {frame.block ?? 0} / {run.input.n1}</strong></div>
    <div><span>Completed s2 copies</span><strong> {frame.total ?? 0}</strong></div>
    <div><span>Divide by n2 = {run.input.n2}</span><strong> {frame.phase === 'done' ? run.result : '–'}</strong></div>
  </div>
}

export default function LearningScenes({ scene, beat, run: mainRun }) {
  const id = scene.id
  const run = beat?.run ?? mainRun
  if (!run) return <p>{SCENE_TEXT[id] ?? scene.title}</p>
  const frame = beat?.frame ?? run.frames[0]
  const { s1, s2, n1 } = run.input
  const pointer = frame.phase === 'table' ? frame.start : frame.phase === 'done' ? null : frame.from ?? frame.j ?? null

  return <>
    <p>{SCENE_TEXT[id] ?? scene.title}</p>
    {beat?.narration && beat.narration !== SCENE_TEXT[id] && <p>{beat.narration}</p>}
    {id === 'input-output' && <>
      <Letters label="s1, first copies" text={s1.repeat(Math.min(n1, 3))} />
      <p>n1 = {n1} copies of s1 are used in total. s2 is walked once per copy of s1 below.</p>
    </>}
    <TargetRow s2={s2} pointer={pointer} />
    {frame.scan ? <ScanStrip scan={frame.scan} start={frame.start} /> : (SINGLE_SCENES.includes(id) || frame.phase === 'init' ? null : <Letters label="s1" text={s1} />)}
    <PassTable run={run} frame={frame} />
    <Totals run={run} frame={frame} />
    <WalkHistory run={run} frame={frame} />
    {frame.compare && <p><output>{frame.compare.verdict}</output></p>}
    {frame.message && <p role="status">{frame.message}</p>}
  </>
}
