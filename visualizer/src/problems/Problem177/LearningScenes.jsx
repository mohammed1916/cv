// Guided story scenes for Problem 177. Every picture is drawn from the same run the walkthrough uses:
// the rank board is the frame's own `top` list, and the employee row shows the frame's `index`.
import { buildTrace } from './algorithm'

const PHASE_OF_SCENE = {
  'impl-start': 'init',
  'impl-read': 'scan',
  'impl-duplicate': 'duplicate',
  'impl-insert': 'insert',
  'impl-trim': 'trim',
  'impl-done': 'done',
}

const SCENE_TEXT = {
  'input-output': 'The input is a table of employees with integer salaries, and a rank n. The output is the nth highest distinct salary, or null when there are fewer than n distinct salaries.',
  'req-distinct': 'Ranks count distinct values. If two employees share a salary, that salary takes only one rank, so a repeat must not push the board down.',
  'impl-start': 'Start with an empty board. It can hold at most n distinct salaries, kept from highest to lowest.',
  'impl-read': 'Read each employee salary in turn. Compare it with the salaries already on the board before deciding anything.',
  'impl-duplicate': 'When the salary is already on the board, it adds no new rank. The row is skipped and the board stays the same.',
  'impl-insert': 'A new distinct salary goes onto the board, and the board is sorted again from highest to lowest.',
  'impl-trim': 'If the board now holds more than n values, the smallest one is dropped. Only the top n can affect the answer.',
  'impl-done': 'After every row is read, the board holds the top n distinct salaries if there are at least n of them. The answer is the entry at position n.',
  'edge-short-list': 'When the table has fewer than n distinct salaries, the board never fills up. The answer is null, not the last salary seen.',
  'chosen-strategy': 'The board keeps only n values and is updated once per row. Time is O(m × n log n) and space is O(n), with no need to sort the whole table.',
}

// Authored teaching input. It is our own data, not a copy of any statement example.
const SHORT_TABLE = { employees: [{ id: 1, salary: 500 }, { id: 2, salary: 500 }, { id: 3, salary: 300 }], n: 3 }

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const phase = PHASE_OF_SCENE[scene.id]
  if (phase) {
    const frames = run.frames.filter(frame => frame.phase === phase)
    return frames.map(frame => ({ title: scene.title, narration: `${SCENE_TEXT[scene.id]} ${frame.message}`, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

function RankBoard({ run, frame }) {
  const { n } = run.input
  const slots = Array.from({ length: n }, (_, index) => frame.top[index])
  const overflow = frame.top.length > n ? frame.top[n] : null
  return <div aria-label="Rank board" style={{ margin: '8px 0' }}>
    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
      {slots.map((value, index) => {
        const target = index === n - 1
        const inserted = frame.phase === 'insert' && value === frame.salary
        return <span key={index} style={{
          display: 'inline-flex', flexDirection: 'column', minWidth: 80, padding: '6px 8px', borderRadius: 6,
          border: '1px solid var(--border)', fontFamily: 'monospace', textAlign: 'center',
          background: inserted ? '#fbbf24' : 'var(--surface)', color: inserted ? '#0f172a' : 'var(--text)',
          boxShadow: target ? '0 0 0 2px var(--primary)' : 'none',
        }}>
          <small>rank {index + 1}</small>
          <strong>{value === undefined ? '-' : value}</strong>
        </span>
      })}
    </div>
    {overflow !== null && <p>{overflow} is one above the board, so it is trimmed next.</p>}
    {frame.dropped !== null && frame.dropped !== undefined && <p>Dropped: <output>{frame.dropped}</output></p>}
  </div>
}

function ReadRow({ run, frame }) {
  return <ol aria-label="Employee salaries" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', listStyle: 'none', padding: 0 }}>
    {run.input.employees.map((employee, index) => {
      const current = frame.index === index
      const read = frame.index !== null && index < frame.index
      return <li key={employee.id ?? index} style={{
        padding: '4px 8px', borderRadius: 4, fontFamily: 'monospace',
        border: '1px solid var(--border)', opacity: read ? 0.6 : 1,
        background: current ? '#fef3c7' : 'var(--surface)', color: current ? '#0f172a' : 'var(--text)',
        outline: current ? '2px solid #f59e0b' : 'none',
      }}>#{employee.id ?? index + 1}: {employee.salary}</li>
    })}
  </ol>
}

function Comparison({ compare }) {
  if (!compare) return null
  return <p aria-label="Comparison">
    {compare.left.label} {compare.left.value} {compare.op} {compare.right.label.toLowerCase()} {compare.right.value}. <strong>{compare.verdict}</strong>
  </p>
}

function FrameList({ run, frames }) {
  if (!frames.length) return <p>This step does not run for the current input.</p>
  return <ol style={{ paddingLeft: 18 }}>{frames.map((frame, index) => <li key={index}>
    <p>{frame.message}</p>
    <RankBoard run={run} frame={frame} />
    {frame.index !== null && <ReadRow run={run} frame={frame} />}
    <Comparison compare={frame.compare} />
    <small>{frame.why}</small>
  </li>)}</ol>
}

function Outcome({ run }) {
  return <>
    <ReadRow run={run} frame={{ index: null }} />
    <p>Result for the current input: <output>{run.result === null ? 'null' : run.result}</output></p>
  </>
}

function ShortTableExample() {
  const sample = buildTrace(SHORT_TABLE)
  const last = sample.frames[sample.frames.length - 1]
  return <section aria-label="Short table example">
    <p>Table salaries 500, 500, 300 with n = 3: only two distinct salaries exist.</p>
    <RankBoard run={sample} frame={last} />
    <p>Result for this example: <output>{sample.result === null ? 'null' : sample.result}</output></p>
  </section>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id
  const phase = PHASE_OF_SCENE[id]

  if (phase) {
    const frames = run.frames.filter(frame => frame.phase === phase)
    return <FrameList run={run} frames={frames} />
  }

  if (id === 'input-output') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Outcome run={run} />
  </>

  if (id === 'edge-short-list') return <>
    <p>{SCENE_TEXT[id]}</p>
    <ShortTableExample />
  </>

  if (id === 'req-distinct' || id === 'chosen-strategy') return <p>{SCENE_TEXT[id]}</p>

  return <p>{SCENE_TEXT[id] ?? ''}</p>
}
