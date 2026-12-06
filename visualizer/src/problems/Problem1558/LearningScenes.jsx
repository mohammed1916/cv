// Scenes for the guided story. Every picture is drawn from the same trace the walkthrough uses.
import { buildTrace } from './algorithm'
import { edgeExamples, IMPLEMENTATION, SCENE_TEXT } from './learningSteps'

export { getLearningSteps } from './learningSteps'

const cellStyle = (lit, hot) => ({
  minWidth: 26, textAlign: 'center', fontFamily: 'monospace', padding: '3px 5px', borderRadius: 6,
  border: '1px solid var(--border)', fontWeight: hot ? 700 : 400,
  background: hot ? 'var(--primary)' : lit ? 'var(--surface2)' : 'var(--surface)',
  color: hot ? 'var(--on-primary, #fff)' : 'var(--text)',
})

// One row per element: its binary digits as cells, set bits lit. The current element is highlighted.
// `shift` pads the row on the right so doublings read as every element moving left together.
function BitGrid({ nums, highlight = -1, shift = 0, width }) {
  const bits = nums.map(v => v.toString(2))
  const cols = width ?? Math.max(1, ...bits.map(b => b.length))
  return <figure aria-label="Binary digits of each element" style={{ margin: '8px 0' }}>
    <table style={{ borderCollapse: 'separate', borderSpacing: 3 }}>
      <tbody>{nums.map((value, row) => {
        const digits = [...bits[row]]
        const padded = Array(Math.max(0, cols - digits.length)).fill('').concat(digits)
        return <tr key={row} data-element={row} data-highlight={row === highlight ? 'yes' : undefined}>
          <th style={{ fontFamily: 'monospace', paddingRight: 8 }}>{value}</th>
          {padded.map((digit, col) => <td key={col}>
            <span style={cellStyle(digit === '1', row === highlight && digit === '1')}>{digit || ' '}</span>
          </td>)}
          <td style={{ paddingLeft: 8 }}>{[...bits[row]].filter(c => c === '1').length} set</td>
        </tr>
      })}</tbody>
    </table>
    {shift > 0 && <figcaption>Each doubling shifts every row one place left, so {shift} doubling{shift === 1 ? '' : 's'} move all bits {shift} place{shift === 1 ? '' : 's'}.</figcaption>}
  </figure>
}

function Tally({ total, doublings, result }) {
  return <p>Increments: <strong>{total ?? 0}</strong>. Doublings: <strong>{doublings ?? 'not yet known'}</strong>.{result !== undefined && <> Answer: <strong>{result}</strong>.</>}</p>
}

function EdgeScene({ nums }) {
  const run = buildTrace({ nums })
  const done = run.frames.at(-1).snapshot
  return <>
    <BitGrid nums={nums} />
    <Tally total={done.total} doublings={done.doublings} result={run.result} />
  </>
}

function ImplementationScene({ id, run }) {
  const { phase } = IMPLEMENTATION[id]
  const frames = run ? run.frames.filter(frame => frame.phase === phase) : []
  if (!frames.length) return <p>Nothing to show for this step.</p>
  const last = frames.at(-1)
  const { index, total, doublings } = last.snapshot
  if (id === 'impl-start') return <>
    <p role="status">{last.message}</p>
    <Tally total={0} doublings={undefined} />
    <BitGrid nums={run.input.nums} />
  </>
  if (id === 'impl-count-bits') return <>
    <p role="status">{last.message}</p>
    <BitGrid nums={run.input.nums} highlight={index} />
    <Tally total={total} doublings={undefined} />
  </>
  if (id === 'impl-doublings') {
    const max = Math.max(...run.input.nums)
    return <>
      <p role="status">{last.message}</p>
      <BitGrid nums={run.input.nums} width={max.toString(2).length} shift={doublings} />
      <Tally total={total} doublings={doublings} />
    </>
  }
  return <>
    <p role="status">{last.message}</p>
    <BitGrid nums={run.input.nums} />
    <Tally total={total} doublings={doublings} result={run.result} />
  </>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id
  if (edgeExamples[id]) return <>
    <p>{SCENE_TEXT[id] ?? scene.title}</p>
    <EdgeScene nums={edgeExamples[id].nums} />
  </>
  if (IMPLEMENTATION[id]) return <ImplementationScene id={id} run={run} />
  if (id === 'input-output' && run) return <>
    <p>{SCENE_TEXT[id]}</p>
    <BitGrid nums={run.input.nums} />
  </>
  if (id === 'expected-answer' && run) return <>
    <p>{SCENE_TEXT[id]}</p>
    <BitGrid nums={run.input.nums} />
    <Tally total={run.frames.at(-1).snapshot.total} doublings={run.frames.at(-1).snapshot.doublings} result={run.result} />
  </>
  if (id === 'requirement-shared-doublings' && run) return <>
    <p>{SCENE_TEXT[id]}</p>
    <BitGrid nums={run.input.nums} width={Math.max(...run.input.nums).toString(2).length} shift={run.frames.at(-1).snapshot.doublings} />
  </>
  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}
