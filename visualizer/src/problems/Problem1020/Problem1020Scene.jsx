// Draws the grid for each frame. Sea is dark, unreached land is amber, reached land is green, and the cell being
// worked on and its neighbour get outlines so the learner can follow the spread.
const cellStyle = (value, reached, isCurrent, isNeighbour, done) => {
  let background = '#0f172a'
  if (value === 1) background = reached ? '#16a34a' : done ? '#f59e0b' : '#fde68a'
  return {
    width: 34, height: 34, background, borderRadius: 6,
    outline: isCurrent ? '3px solid #38bdf8' : isNeighbour ? '3px dashed #f472b6' : 'none',
    outlineOffset: -3,
  }
}

export default function Problem1020Scene({ run, step }) {
  if (!run || !step) {
    return <section aria-label="Grid"><p>Press Play to start spreading from the edge.</p></section>
  }
  const { grid } = run.input
  const done = step.phase === 'done'
  return (
    <section aria-label="Grid of sea and land" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      <div role="table" aria-label="Grid" style={{ display: 'inline-flex', flexDirection: 'column', gap: 4, alignSelf: 'flex-start' }}>
        {grid.map((row, i) => (
          <div key={i} role="row" style={{ display: 'flex', gap: 4 }}>
            {row.map((value, j) => {
              const isCurrent = step.cell && step.cell[0] === i && step.cell[1] === j
              const isNeighbour = step.neighbour && step.neighbour[0] === i && step.neighbour[1] === j
              return <span key={j} role="cell" aria-label={`row ${i}, column ${j}: ${value === 1 ? 'land' : 'sea'}${step.reached[i][j] ? ', reached' : ''}`}
                style={cellStyle(value, step.reached[i][j], isCurrent, isNeighbour, done)} />
            })}
          </div>
        ))}
      </div>
      <div style={{ display: 'flex', gap: 12, fontSize: 13, flexWrap: 'wrap' }}>
        <span>Dark: sea</span><span>Green: reached from the edge</span><span>Amber: enclosed</span>
        <span>Blue outline: current cell</span><span>Pink dashed: neighbour</span>
      </div>
      {done && <strong style={{ fontSize: 16 }}>Enclosed land cells: {step.count}</strong>}
    </section>
  )
}
