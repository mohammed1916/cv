// Unique scene for Problem 5: the string strip with the best window and the current ends, plus the
// bottom-up DP table. Frames refer to a prefix of run.cells, so the table is rebuilt from the run alone.
// Visual limit: the DP grid is drawn only for up to 30 characters. The strip and message are always shown.
const GRID_MAX = 30

export default function PalindromeScene({ run, step }) {
  const s = run.input
  const n = s.length
  const computed = new Map(run.cells.slice(0, step.known).map(cell => [`${cell.i},${cell.j}`, cell.value]))
  const bestEnd = step.best.start + step.best.len - 1
  const drawGrid = n <= GRID_MAX
  const innerFrom = step.i !== null && step.len > 2 ? step.i + 1 : null
  const innerTo = step.i !== null && step.len > 2 ? step.j - 1 : null

  return <div className="pal-scene">
    <div className="pal-strip" aria-label="String with the best palindrome highlighted">
      {[...s].map((char, index) => {
        const inBest = index >= step.best.start && index <= bestEnd
        const isEnd = index === step.i || index === step.j
        const inInner = innerFrom !== null && index >= innerFrom && index <= innerTo
        const cls = ['pal-char', inBest ? 'pal-char--best' : '', inInner ? 'pal-char--inner' : '', isEnd ? 'pal-char--end' : ''].join(' ')
        return <span key={index} className={cls}><b>{char}</b><i>{index}</i></span>
      })}
    </div>

    <div className="pal-best">
      Best so far: <code>{s.slice(step.best.start, bestEnd + 1)}</code> (length {step.best.len})
      {step.i !== null && <span> · window s[{step.i}..{step.j}] length {step.len}</span>}
    </div>

    {drawGrid ? <div className="pal-grid-wrap">
      <div className="pal-grid" style={{ gridTemplateColumns: `minmax(22px,auto) repeat(${n}, minmax(20px,1fr))` }}>
        <span />
        {[...s].map((char, j) => <span key={`h${j}`} className="pal-head">{j}</span>)}
        {Array.from({ length: n }, (_, i) => <Row key={`r${i}`} i={i} n={n} s={s} computed={computed} step={step} />)}
      </div>
    </div> : <p className="pal-note">The DP grid is drawn up to 30 characters (visual limit). The strip shows the current window.</p>}

    <p className="pal-message">{step.message}</p>

    <style>{`
      .pal-scene{display:flex;flex-direction:column;gap:12px}
      .pal-strip{display:flex;flex-wrap:wrap;gap:4px}
      .pal-char{display:flex;flex-direction:column;align-items:center;min-width:24px;padding:4px 6px;border:1px solid var(--border);border-radius:6px;font-family:monospace}
      .pal-char b{font-size:15px}
      .pal-char i{font-style:normal;font-size:10px;color:var(--text-muted)}
      .pal-char--best{background:#dcfce7;border-color:#22c55e;color:#0f172a;}
      .pal-char--inner{background:#e0f2fe;color:#0f172a;}
      .pal-char--end{outline:2px solid #f59e0b}
      .pal-best{font-size:13px}
      .pal-best code{font-size:14px}
      .pal-grid-wrap{overflow:auto}
      .pal-grid{display:grid;gap:2px;font-size:11px;font-family:monospace;min-width:max-content}
      .pal-head{text-align:center;color:var(--text-muted)}
      .pal-cell{display:flex;align-items:center;justify-content:center;min-height:20px;border-radius:3px;background:#f9fafb;color:var(--text-muted)}
      .pal-cell--true{background:#bbf7d0;color:#14532d;font-weight:700}
      .pal-cell--false{background:#e5e7eb;color:#374151}
      .pal-cell--current{outline:2px solid #f59e0b}
      .pal-cell--source{outline:2px dashed #0ea5e9}
      .pal-cell--blank{background:transparent}
      .pal-note,.pal-message{margin:0;font-size:13px}
      .pal-message{color:var(--text,#111827)}
      .pal-note{color:var(--text-muted)}
    `}</style>
  </div>
}

function Row({ i, n, s, computed, step }) {
  const cells = []
  cells.push(<span key="label" className="pal-head">{i}</span>)
  for (let j = 0; j < n; j++) {
    if (j < i) {
      cells.push(<span key={j} className="pal-cell pal-cell--blank" />)
      continue
    }
    const key = `${i},${j}`
    const known = computed.has(key)
    const value = computed.get(key)
    const current = step.i === i && step.j === j
    const source = step.len > 2 && step.i !== null && step.i + 1 === i && step.j - 1 === j
    const cls = ['pal-cell', known ? (value ? 'pal-cell--true' : 'pal-cell--false') : '', current ? 'pal-cell--current' : '', source ? 'pal-cell--source' : ''].join(' ')
    cells.push(<span key={j} className={cls} title={`s[${i}..${j}]`}>{known ? (value ? 'T' : '·') : ''}</span>)
  }
  return cells
}
