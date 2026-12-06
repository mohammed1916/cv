// Scenes for the guided story. Every picture is drawn from the same trace frames the walkthrough uses.
// Scene ids match the algorithm phases: init, loop, match, mismatch, done.

// One beat per trace frame of the scene's phase. The narration is the frame's own explanation.
export function getLearningSteps({ scene, run }) {
  if (!run?.frames) return []
  return run.frames
    .filter(frame => frame.phase === scene.id)
    .map(frame => ({ title: scene.title, narration: frame.why, frame }))
}

const cellStyle = {
  border: '1px solid var(--border)', padding: '4px 6px', minWidth: 24, textAlign: 'center', fontFamily: 'monospace',
}

// The string with the active substring s[i..j] highlighted.
function StringStrip({ text, i, j }) {
  return <div aria-label="String" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0' }}>
    {[...text].map((letter, index) => {
      const active = i >= 0 && index >= i && index <= j
      return <span key={index} style={{
        ...cellStyle, display: 'inline-flex', flexDirection: 'column', alignItems: 'center', borderRadius: 6,
        background: active ? 'var(--primary)' : 'var(--surface)', color: active ? 'var(--on-primary, #fff)' : 'var(--text)',
        fontWeight: active ? 700 : 400,
      }}>
        <span>{letter}</span>
        <small style={{ fontSize: '0.7em' }}>{index}</small>
      </span>
    })}
  </div>
}

// The DP table so far. Unfilled cells below the diagonal are blank. Highlights mark the cells the step reads or writes.
function DpTable({ frame, text, reads = [], writes = [] }) {
  const n = frame.dp.length
  const hit = (list, r, c) => list.some(([x, y]) => x === r && y === c)
  return <div style={{ overflowX: 'auto' }}>
    <table aria-label="DP table" style={{ borderCollapse: 'collapse', fontSize: 12 }}>
      <tbody>
        {frame.dp.map((row, r) => <tr key={r}>
          <th style={{ ...cellStyle, background: 'var(--surface)' }}>{text[r]}</th>
          {row.map((value, c) => {
            const outside = r > c
            const writing = hit(writes, r, c)
            const reading = hit(reads, r, c)
            return <td key={c} style={{
              ...cellStyle,
              color: outside ? 'var(--text-muted, #888)' : 'var(--text)',
              background: writing ? 'var(--primary)' : reading ? 'var(--surface2, #fef08a)' : 'var(--surface)',
              fontWeight: writing ? 700 : 400,
            }}>{outside ? '·' : value}</td>
          })}
        </tr>)}
      </tbody>
    </table>
    <small>Columns are j = 0 to {n - 1}. Highlighted in the primary colour is the cell being written; the lighter cells are read.</small>
  </div>
}

// The two end letters of the substring, and whether they match.
function EndCompare({ frame }) {
  if (frame.i < 0) return null
  const same = frame.compare?.op === '='
  return <p>
    Ends: <output>s[{frame.i}] = '{frame.compare?.left?.value}'</output> and <output>s[{frame.j}] = '{frame.compare?.right?.value}'</output>
    {' '}({same ? 'match' : 'differ'}).
  </p>
}

export default function LearningScenes({ scene, run, beat }) {
  const frames = run?.frames ?? []
  const frame = beat?.frame ?? frames.find(f => f.phase === scene.id)
  if (!frame) return <p>This step does not run for the current input.</p>
  const text = run.input
  const n = text.length

  if (scene.id === 'init') return <>
    <p>{frame.message}</p>
    <StringStrip text={text} i={-1} j={-1} />
    <DpTable frame={frame} text={text} writes={[...Array(n).keys()].map(k => [k, k])} />
  </>

  if (scene.id === 'loop') return <>
    <p>{frame.message}</p>
    <StringStrip text={text} i={frame.i} j={frame.j} />
    <EndCompare frame={frame} />
    <DpTable frame={frame} text={text} reads={frame.i >= 0 ? [[frame.i, frame.j]] : []} />
  </>

  if (scene.id === 'match') return <>
    <p>{frame.message}</p>
    <StringStrip text={text} i={frame.i} j={frame.j} />
    <EndCompare frame={frame} />
    <DpTable frame={frame} text={text} reads={[[frame.i + 1, frame.j - 1]]} writes={[[frame.i, frame.j]]} />
  </>

  if (scene.id === 'mismatch') return <>
    <p>{frame.message}</p>
    <StringStrip text={text} i={frame.i} j={frame.j} />
    <EndCompare frame={frame} />
    <DpTable frame={frame} text={text} reads={[[frame.i + 1, frame.j], [frame.i, frame.j - 1]]} writes={[[frame.i, frame.j]]} />
  </>

  // done
  return <>
    <p>{frame.message}</p>
    <DpTable frame={frame} text={text} writes={[[0, n - 1]]} />
    <p>The answer is <output>{run.result}</output>, the value of dp[0][{n - 1}].</p>
  </>
}
