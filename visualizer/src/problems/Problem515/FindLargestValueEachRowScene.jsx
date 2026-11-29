// Unique scene for Problem 515: the binary tree with its BFS queue, the current row and row maxima.
// It reads only `run` (the array and its reachable nodes) and the frame it is given.

function reachableIndices(arr) {
  const present = new Set()
  if (arr.length === 0 || arr[0] === null) return present
  const stack = [0]
  while (stack.length) {
    const index = stack.pop()
    present.add(index)
    for (const child of [2 * index + 1, 2 * index + 2]) {
      if (child < arr.length && arr[child] !== null) stack.push(child)
    }
  }
  return present
}

function layout(index) {
  const depth = Math.floor(Math.log2(index + 1))
  const offset = index + 1 - 2 ** depth
  return { depth, x: (offset + 0.5) / 2 ** depth, y: depth }
}

export default function FindLargestValueEachRowScene({ run, step }) {
  const arr = run.tree
  const present = reachableIndices(arr)
  const maxDepth = present.size ? Math.max(...[...present].map(index => layout(index).depth)) : 0
  const width = 480
  const height = 60 + maxDepth * 70
  const position = index => {
    const { x, y } = layout(index)
    return { cx: 30 + x * (width - 60), cy: 30 + y * 70 }
  }
  const queued = new Set(step.queue)
  const visited = new Set(step.levelNodes)
  const isDone = step.phase === 'done'

  return <div className="fl-scene">
    <section aria-label="Binary tree">
      <h4>Tree (array positions: children of i are 2i+1 and 2i+2)</h4>
      {present.size === 0 ? <p className="fl-empty">The tree is empty.</p> : <svg viewBox={`0 0 ${width} ${height}`} width="100%" role="img" aria-label="Binary tree with BFS state">
        {[...present].filter(index => index > 0).map(index => {
          const parent = Math.floor((index - 1) / 2)
          const a = position(parent)
          const b = position(index)
          return <line key={`e-${index}`} x1={a.cx} y1={a.cy} x2={b.cx} y2={b.cy} stroke="var(--border)" strokeWidth="2" />
        })}
        {[...present].map(index => {
          const { cx, cy } = position(index)
          const isCurrent = step.current === index
          const isVisited = visited.has(index)
          const isQueued = queued.has(index)
          const fill = isCurrent ? '#fbcfe8' : isVisited ? '#fce7f3' : isQueued ? '#e0f2fe' : 'var(--surface2)'
          const stroke = isCurrent ? '#db2777' : isVisited ? '#f472b6' : isQueued ? '#0284c7' : 'var(--border)'
          return <g key={`n-${index}`}>
            <circle cx={cx} cy={cy} r={isCurrent ? 24 : 21} fill={fill} stroke={stroke} strokeWidth={isCurrent ? 3 : 2} />
            <text x={cx} y={cy} textAnchor="middle" dy="0.35em" fontFamily="monospace" fontSize="13" fontWeight="700" fill="#111827">{arr[index]}</text>
            <text x={cx} y={cy + 34} textAnchor="middle" fontSize="10" fill="#4b5563">[{index}]</text>
          </g>
        })}
      </svg>}
      <p className="fl-legend"><span className="fl-chip fl-chip--current">current</span><span className="fl-chip fl-chip--queued">queued</span><span className="fl-chip fl-chip--visited">visited this row</span></p>
    </section>
    <section aria-label="Queue and current row">
      <h4>Queue (front first): {step.queue.length === 0 ? 'empty' : step.queue.map(index => arr[index]).join(', ')}</h4>
      <h4>Row {step.depth}: {step.levelNodes.length === 0 ? 'no nodes visited yet' : step.levelNodes.map(index => arr[index]).join(', ')}</h4>
      <p className="fl-max">levelMax = {step.levelMax === null ? '-∞' : step.levelMax}</p>
    </section>
    <section aria-label="Row maxima">
      <h4>Row maxima so far</h4>
      <div className="fl-results">
        {step.maxValues.length === 0 ? <span className="fl-empty">none recorded yet</span>
          : step.maxValues.map((value, row) => <span key={row} className={!isDone && row === step.maxValues.length - 1 && step.phase === 'record' ? 'fl-result fl-result--new' : 'fl-result'}>Row {row}: {value}</span>)}
      </div>
    </section>
    <style>{`
      .fl-scene{display:flex;flex-direction:column;gap:12px}
      .fl-scene h4{margin:0 0 6px;font-size:12px}
      .fl-legend{display:flex;gap:6px;flex-wrap:wrap;font-size:11px;margin:6px 0 0}
      .fl-chip{padding:2px 6px;border-radius:4px;border:1px solid var(--border)}
      .fl-chip--current{background:#fbcfe8;border-color:#db2777;color:#0f172a;}
      .fl-chip--queued{background:#e0f2fe;border-color:#0284c7;color:#0f172a;}
      .fl-chip--visited{background:#fce7f3;border-color:#f472b6;color:#0f172a;}
      .fl-max{font-family:monospace;font-size:12px;margin:0}
      .fl-results{display:flex;gap:6px;flex-wrap:wrap;min-height:34px;padding:6px;border-radius:4px;background:var(--surface)}
      .fl-result{padding:6px 10px;border:1px solid #f472b6;border-radius:4px;background:#fce7f3;color:#9d174d;font-weight:700;font-size:12px}
      .fl-result--new{border:2px solid #db2777}
      .fl-empty{color:var(--text-muted);font-size:12px}
    `}</style>
  </div>
}
