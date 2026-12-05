// Scenes for the guided story. Pictures come from the fixed edge boards or from the same trace frames the walkthrough uses.
export { getLearningSteps } from './learningSteps';

const cell = { minWidth: 36, padding: '4px 6px', textAlign: 'center', fontFamily: 'monospace', border: '1px solid var(--border)', color: 'var(--text)' }
const hotCell = { ...cell, background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 }
const rowCell = { ...cell, background: 'var(--surface2)' }

// marks is a Set of "row,col" keys that are highlighted; hotRow shades one whole row.
function Board({ grid, label, marks = new Set(), hotRow = -1 }) {
  return <table aria-label={label} style={{ borderCollapse: 'collapse' }}>
    <tbody>{grid.map((row, r) => <tr key={r}>{row.map((v, c) => {
      const hot = marks.has(`${r},${c}`)
      return <td key={c} style={hot ? hotCell : r === hotRow ? rowCell : cell}>{v}</td>
    })}</tr>)}</tbody>
  </table>;
}

// Rows are the first robot column a, columns are the second robot column b. isHot(a, b, value) picks highlighted cells.
function PairTable({ table, isHot = () => false, label = 'Best totals by robot columns' }) {
  return <table aria-label={label} style={{ borderCollapse: 'collapse' }}>
    <thead><tr><th style={cell}>a \ b</th>{table.map((_, b) => <th key={b} style={cell}>{b}</th>)}</tr></thead>
    <tbody>{table.map((line, a) => <tr key={a}><th style={cell}>{a}</th>{line.map((v, b) => <td key={b} style={isHot(a, b, v) ? hotCell : cell}>{v === null ? '-' : v}</td>)}</tr>)}</tbody>
  </table>;
}

const tableAt = (run, r) => run.frames[r]?.snapshot.table

// The nine predecessors of pair (a, b) in the previous row table. Off-board moves are skipped.
function predecessors(table, a, b) {
  const cols = table.length
  const out = []
  for (let pa = a - 1; pa <= a + 1; pa++) {
    for (let pb = b - 1; pb <= b + 1; pb++) {
      if (pa >= 0 && pa < cols && pb >= 0 && pb < cols) out.push({ pa, pb, value: table[pa][pb] })
    }
  }
  return out
}

// The largest reachable pair on the last row, with its candidate predecessors from the row before.
function lastUpdate(run) {
  const rows = run.input.grid.length
  if (rows < 2) return null
  const table = tableAt(run, rows - 1)
  const prevTable = tableAt(run, rows - 2)
  let target = null
  table.forEach((line, a) => line.forEach((v, b) => {
    if (v !== null && (!target || v > target.value)) target = { a, b, value: v }
  }))
  if (!target) return null
  const reachable = predecessors(prevTable, target.a, target.b).filter(p => p.value !== null)
  const best = reachable.reduce((m, p) => (p.value > m.value ? p : m), reachable[0])
  return { ...target, prevTable, reachable, best, gain: target.value - best.value }
}

// Only the left robot, moving at most one column per row, starting in column 0. Used to show one route on its own.
function leftRobotRoute(grid) {
  const rows = grid.length
  const cols = grid[0].length
  let best = grid[0].map((v, c) => (c === 0 ? v : -Infinity))
  const parents = []
  for (let r = 1; r < rows; r++) {
    const next = Array(cols).fill(-Infinity)
    const parent = Array(cols).fill(-1)
    for (let c = 0; c < cols; c++) {
      let from = -1
      let val = -Infinity
      for (const pc of [c - 1, c, c + 1]) {
        if (pc >= 0 && pc < cols && best[pc] > val) { val = best[pc]; from = pc }
      }
      next[c] = from === -1 ? -Infinity : val + grid[r][c]
      parent[c] = from
    }
    parents.push(parent)
    best = next
  }
  let end = best.indexOf(Math.max(...best))
  const path = [end]
  for (let r = rows - 1; r >= 1; r--) {
    end = parents[r - 1][end]
    path.unshift(end)
  }
  return path
}

function EdgeBoard({ grid, id }) {
  const last = grid[0].length - 1
  const marks = new Set(['0,0', `0,${last}`])
  if (id === 'shared-cell') marks.add('1,1')
  return <Board grid={grid} label="Edge-case board" marks={marks} />
}

function TextVisual({ id, run }) {
  const grid = run.input.grid
  const rows = grid.length
  const cols = grid[0].length
  const last = cols - 1

  if (id === 'input-output') return <Board grid={grid} label="Current board" />

  if (id === 'two-robots') return <>
    <Board grid={grid} label="Robot start board" marks={new Set(['0,0', `0,${last}`])} hotRow={0} />
    <p>The highlighted cells are where the two robots start on the top row.</p>
  </>

  if (id === 'state-is-columns') {
    const table = tableAt(run, rows > 1 ? 1 : 0)
    return <>
      <PairTable table={table} isHot={(a, b, v) => v !== null} label="Reachable column pairs after one row" />
      <p>Each highlighted cell is one state (a, b) the robots can reach on this row. The route that led there is not shown, because it does not change the choices left.</p>
    </>
  }

  if (id === 'nine-moves') {
    const update = lastUpdate(run)
    if (!update) return <p>With one row there are no moves to show.</p>
    const block = new Set(predecessors(update.prevTable, update.a, update.b).map(p => `${p.pa},${p.pb}`))
    return <>
      <PairTable table={update.prevTable} isHot={(a, b) => block.has(`${a},${b}`)} label="Previous row column pairs" />
      <p>{`The highlighted block is the nine possible predecessors of pair (${update.a}, ${update.b}) on the last row.`}</p>
    </>
  }

  if (id === 'keep-best-per-pair') {
    const update = lastUpdate(run)
    if (!update) return <p>With one row there is only one route for each pair.</p>
    return <>
      <ul aria-label="Candidate totals for one pair">
        {[...update.reachable].sort((x, y) => y.value - x.value).map(p => <li key={`${p.pa},${p.pb}`}>
          {`From (${p.pa}, ${p.pb}): ${p.value} ${p === update.best ? 'kept' : 'dropped'}`}
        </li>)}
      </ul>
      <p>{`Only the kept total ${update.best.value} goes on to pair (${update.a}, ${update.b}), which then adds ${update.gain} cherries for this row.`}</p>
    </>
  }

  if (id === 'brute-force') return <>
    <table aria-label="Route pairs by number of rows" style={{ borderCollapse: 'collapse' }}>
      <thead><tr><th style={cell}>Rows</th><th style={cell}>Route pairs (up to)</th><th style={cell}>Table states</th></tr></thead>
      <tbody>{Array.from({ length: rows }, (_, k) => k + 1).map(k => {
        const style = k === rows ? rowCell : cell
        return <tr key={k}>
          <td style={style}>{k}</td>
          <td style={style}>{(9 ** (k - 1)).toLocaleString('en-US')}</td>
          <td style={style}>{k * cols * cols}</td>
        </tr>
      })}</tbody>
    </table>
    <p>{`This board has ${rows} rows. Each extra row can multiply the route pairs by nine, while the table grows only by a factor of ${cols * cols} per row.`}</p>
  </>

  if (id === 'top-down-memo') {
    const counts = Array.from({ length: rows }, (_, r) => tableAt(run, r).flat().filter(v => v !== null).length)
    return <>
      <table aria-label="Cached pairs by row" style={{ borderCollapse: 'collapse' }}>
        <thead><tr><th style={cell}>Row</th><th style={cell}>Cached pairs</th><th style={cell}>All pairs</th></tr></thead>
        <tbody>{counts.map((count, r) => <tr key={r}>
          <td style={cell}>{r}</td>
          <td style={r === rows - 1 ? hotCell : cell}>{count}</td>
          <td style={cell}>{cols * cols}</td>
        </tr>)}</tbody>
      </table>
      <p>Each row caches only the pairs reachable from the start, so the cache holds those counts rather than every pair.</p>
    </>
  }

  if (id === 'one-robot-at-a-time') {
    const path = leftRobotRoute(grid)
    const marks = new Set(path.map((c, r) => `${r},${c}`))
    const total = path.reduce((sum, c, r) => sum + grid[r][c], 0)
    return <>
      <Board grid={grid} label="Left robot alone" marks={marks} />
      <p>{`Routed alone, the left robot collects ${total} cherries along the highlighted path. The right robot then has to route around these cells.`}</p>
    </>
  }

  if (id === 'chosen-table') return <>
    <PairTable table={tableAt(run, rows - 1)} isHot={(a, b, v) => v !== null && v === run.frames[run.frames.length - 1].snapshot.best} label="Final row column pairs" />
    <p>{`The highlighted cells hold the largest total on the last row, which is the answer ${run.frames[run.frames.length - 1].snapshot.best}.`}</p>
  </>

  return null
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id

  if (beat?.edge) return <div style={{ display: 'grid', gap: 10 }}>
    <EdgeBoard grid={beat.edge.grid} id={id} />
    <output aria-label="Edge-case answer">Answer for this board: {beat.edge.answer}</output>
  </div>

  if (beat?.frame) {
    const { snapshot } = beat.frame
    const cols = run.input.grid[0].length
    const isHot = id === 'best-finish' || id === 'return-total'
      ? (a, b, v) => v !== null && v === snapshot.best
      : id === 'start-state'
        ? (a, b, v) => a === 0 && b === cols - 1 && v !== null
        : (a, b, v) => v !== null
    return <div style={{ display: 'grid', gap: 10 }}>
      <Board grid={run.input.grid} label="Board" hotRow={snapshot.row} />
      <PairTable table={snapshot.table} isHot={isHot} />
      <output aria-label="Best total">Best total: {snapshot.best}</output>
    </div>
  }

  if (run) return <TextVisual id={id} run={run} />
  return null
}
