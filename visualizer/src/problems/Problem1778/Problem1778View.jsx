import CompareStrip from '../../components/shared/CompareStrip'
import './Problem1778View.css'

const LABEL = { start: 'S', target: 'T', blocked: '#', open: '' }

// The learned map is drawn relative to the start cell. Cells the robot has not probed stay blank.
export default function Problem1778View({ run, step }) {
  if (!run || !step) {
    return (
      <section className="hg-view" aria-label="Hidden grid">
        <p className="hg-empty">Press Play to start probing the hidden grid.</p>
      </section>
    )
  }

  const points = [...step.cells, { r: step.pos[0], c: step.pos[1] }, ...(step.focus ? [{ r: step.focus[0], c: step.focus[1] }] : [])]
  const r0 = Math.min(...points.map(p => p.r)), r1 = Math.max(...points.map(p => p.r))
  const c0 = Math.min(...points.map(p => p.c)), c1 = Math.max(...points.map(p => p.c))
  const cols = c1 - c0 + 1
  const known = new Map(step.cells.map(cell => [`${cell.r},${cell.c}`, cell.kind]))
  const dist = new Map(step.dist.map(x => [`${x.r},${x.c}`, x.d]))
  const at = (point, r, c) => point && point[0] === r && point[1] === c

  const rows = []
  for (let r = r0; r <= r1; r++) {
    for (let c = c0; c <= c1; c++) {
      const k = `${r},${c}`
      const kind = known.get(k) ?? 'unknown'
      const robot = at(step.pos, r, c)
      const focus = at(step.focus, r, c)
      const text = robot ? 'R' : step.phase === 'bfs' || step.phase === 'pop' || step.phase === 'relax' || step.phase === 'skip' || step.phase === 'done'
        ? (dist.has(k) ? dist.get(k) : LABEL[kind] ?? '')
        : LABEL[kind] ?? ''
      rows.push(
        <span key={k} role="cell" className={`hg-cell hg-cell--${kind}${robot ? ' hg-cell--robot' : ''}${focus ? ' hg-cell--focus' : ''}`}>
          {text}
        </span>,
      )
    }
  }

  return (
    <section className="hg-view" aria-label="Learned grid">
      <p className="hg-rule">The robot only asks about its four neighbours. Cells appear as it learns them, and breadth first search then counts steps.</p>
      <div className="hg-grid" role="table" aria-label="Learned cells" style={{ gridTemplateColumns: `repeat(${cols}, 2.25rem)` }}>
        {rows}
      </div>
      <p className="hg-key">R robot, S start, T target, # blocked. Numbers are known step counts.</p>
      {step.compare && <CompareStrip compare={step.compare} />}
      <p className="hg-message">{step.message}</p>
    </section>
  )
}
