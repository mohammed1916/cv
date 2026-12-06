// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
// Frames come from buildTrace in algorithm.js: each carries i, j, p1, p2, product, total and a result snapshot.

const SCENE_TEXT = {
  'input-output': 'The input is two digit strings. The output is their product, also as a string, built without converting the whole number to an integer type.',
  'zero-check': 'If either factor is "0", the product is "0" and the digit work is skipped. Otherwise both factors are nonzero and the grid of digit pairs is needed.',
  'setup': 'Two digit strings of lengths m and n give a product of at most m + n digits. The result starts as m + n zero cells, so partial products can be added into them.',
  'digit-pairs': 'Every digit of num1 meets every digit of num2 exactly once. The loops run from the right, so the lowest place values are handled first.',
  'grid-placement': 'The pair num1[i] and num2[j] always writes into cells i + j and i + j + 1. Pairs on the same anti-diagonal share the same target cells, which is why their products are added together.',
  'add-and-write': 'The product is added to the lower cell, the ones digit stays in that cell, and the tens part moves one cell to the left. Carries never change digits that were already settled.',
  'trim-zeros': 'The result may begin with zero cells. Leading zeros are removed, but at least one digit is kept so that a value such as 0 still has a cell to return.',
  'finish': 'Every pair has been processed and the cells are joined in order. The string is the exact product of the two inputs.',
}

const CELL = {
  kept: { background: 'var(--surface)', color: 'var(--text)' },
  active: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
  target: { background: '#dbeafe', color: '#0f172a', fontWeight: 700 },
  done: { background: 'var(--surface)', color: 'var(--text)', opacity: 0.6 },
}

const cellStyle = state => ({
  minWidth: 32, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6,
  border: '1px solid var(--border)', display: 'inline-flex', flexDirection: 'column', alignItems: 'center',
  ...CELL[state],
})

function DigitRow({ label, digits, current }) {
  return <div aria-label={label} style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '6px 0' }}>
    <span style={{ minWidth: 70 }}>{label}</span>
    {[...digits].map((digit, index) => <span key={index} style={cellStyle(index === current ? 'active' : 'kept')}>{digit}</span>)}
  </div>
}

function ResultRow({ cells, p1, p2 }) {
  return <div aria-label="Result cells" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '6px 0' }}>
    <span style={{ minWidth: 70 }}>result</span>
    {cells.map((value, index) => {
      const state = index === p1 || index === p2 ? 'target' : 'kept'
      return <span key={index} style={{ ...cellStyle(state), minWidth: 34 }}>
        <span>{value}</span>
        <small style={{ fontSize: '0.7em' }}>{index}</small>
      </span>
    })}
  </div>
}

// The grid of all pairs. Finished pairs are dimmed, the current pair is highlighted.
function PairGrid({ num1, num2, frame, frames }) {
  const m = num1.length
  const n = num2.length
  const done = new Set()
  for (const f of frames) {
    if (f === frame) break
    if (f.phase === 'carry') done.add(`${f.i},${f.j}`)
  }
  return <table aria-label="Digit pair grid" style={{ borderCollapse: 'collapse', margin: '6px 0' }}>
    <thead><tr><th />{[...num2].map((d, j) => <th key={j} style={{ fontFamily: 'monospace', padding: 4 }}>{d}</th>)}</tr></thead>
    <tbody>{[...num1].map((a, i) => <tr key={i}>
      <th style={{ fontFamily: 'monospace', padding: 4 }}>{a}</th>
      {Array.from({ length: n }, (_, j) => {
        const isCur = frame.i === i && frame.j === j
        const state = isCur ? 'active' : done.has(`${i},${j}`) ? 'done' : 'kept'
        return <td key={j} style={{ padding: 2 }}><span style={cellStyle(state)}>{done.has(`${i},${j}`) || isCur ? `${i + j}` : ''}</span></td>
      })}
    </tr>)}</tbody>
    <caption style={{ textAlign: 'left' }}>{m} × {n} pairs. Each cell shows i + j, its lower target index.</caption>
  </table>
}

const FRAME_FILTERS = {
  'zero-check': frame => frame.phase === 'zero',
  'setup': frame => frame.phase === 'setup',
  'digit-pairs': frame => frame.phase === 'outer' || frame.phase === 'inner',
  'grid-placement': frame => frame.phase === 'multiply' || frame.phase === 'positions',
  'add-and-write': frame => frame.phase === 'add' || frame.phase === 'write' || frame.phase === 'carry',
  'trim-zeros': frame => frame.phase === 'trim',
  'finish': frame => frame.phase === 'done',
}

// Pure helper shared by the walkthrough and the scene. Returns one step per matching frame.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const text = SCENE_TEXT[scene.id]
  const filter = FRAME_FILTERS[scene.id]
  if (!filter) return text ? [{ title: scene.title, narration: text }] : []
  return run.frames.filter(filter).map(frame => ({
    title: scene.title,
    narration: `${text} ${frame.why ?? frame.message}`,
    frame,
  }))
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id
  const text = SCENE_TEXT[id] ?? scene.title
  const filter = FRAME_FILTERS[id]

  if (id === 'input-output' || !filter) {
    return <>
      <p>{text}</p>
      {run && <p>Current inputs: <output>{run.input[0]}</output> and <output>{run.input[1]}</output>. Result: <output>{run.result}</output>.</p>}
    </>
  }

  const [num1, num2] = run.input
  const frames = run.frames.filter(filter)
  if (!frames.length) return <><p>{text}</p><p>This step does not run for the current input.</p></>

  return <>
    <p>{text}</p>
    <ol>{frames.map((frame, index) => {
      const cells = frame.result ?? []
      return <li key={index}>
        <p>{frame.message}</p>
        {(id === 'digit-pairs' || id === 'grid-placement') && <>
          <DigitRow label="num1" digits={num1} current={frame.i} />
          <DigitRow label="num2" digits={num2} current={frame.j} />
        </>}
        {id === 'grid-placement' && <PairGrid num1={num1} num2={num2} frame={frame} frames={run.frames} />}
        {id === 'grid-placement' && frame.product !== null && frame.phase === 'multiply' && <p>Raw product: <output>{frame.product}</output></p>}
        {id !== 'zero-check' && id !== 'finish' && <ResultRow cells={cells} p1={frame.p1} p2={frame.p2} />}
        {frame.total !== null && frame.total !== undefined && id === 'add-and-write' && <p>total = {frame.product} + {frame.total - frame.product} = <output>{frame.total}</output>; ones digit {frame.total % 10}, carry {Math.floor(frame.total / 10)}.</p>}
        {frame.compare && <p>{frame.compare.left.label}: {frame.compare.left.value} {frame.compare.op} {frame.compare.right.label}: {frame.compare.right.value}. {frame.compare.verdict}</p>}
        {id === 'finish' && <p>Answer: <output>{run.result}</output></p>}
      </li>
    })}</ol>
  </>
}
