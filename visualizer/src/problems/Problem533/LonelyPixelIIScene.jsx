// Picture grid with row and column counts against target N. The current black pixel is amber; rows that share its
// column are outlined in blue, and the verdict on whether they are identical to its row is written out in text.
const CELL = 44

export default function LonelyPixelIIScene({ step }) {
  if (!step || !step.picture) return null
  const { picture, N, rowCount, colCount, r, c, lonelyCells, matchRows, identical } = step
  const rows = picture.length
  const isLonely = (row, col) => lonelyCells.some(([lr, lc]) => lr === row && lc === col)
  const inMatchColumn = row => matchRows.includes(row)

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16, padding: 16 }}>
      <div style={{ overflowX: 'auto' }}>
        <div style={{ display: 'inline-flex', flexDirection: 'column', gap: 4 }}>
          {picture.map((row, rowIndex) => (
            <div key={`row-${rowIndex}`} style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              <div style={{ width: 70, fontSize: 12, textAlign: 'right', paddingRight: 6, fontFamily: 'monospace',
                color: r === rowIndex ? '#b45309' : 'inherit', fontWeight: r === rowIndex ? 700 : 400 }}>
                row {rowCount[rowIndex]}
              </div>
              {row.map((cell, colIndex) => {
                const black = cell === 'B'
                const lonely = isLonely(rowIndex, colIndex)
                const current = r === rowIndex && c === colIndex
                const matched = c === colIndex && inMatchColumn(rowIndex) && black
                return (
                  <div key={`cell-${rowIndex}-${colIndex}`} title={`[${rowIndex}, ${colIndex}] ${cell}`}
                    style={{
                      width: CELL, height: CELL, borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontWeight: 700, fontFamily: 'monospace', fontSize: 14,
                      background: lonely ? '#10b981' : black ? '#1f2937' : '#f8fafc',
                      color: lonely || black ? '#f8fafc' : '#334155',
                      border: `3px solid ${current ? '#f59e0b' : matched ? '#0284c7' : '#cbd5e1'}`,
                      transform: current ? 'scale(1.08)' : 'none',
                    }}>
                    {cell}
                  </div>
                )
              })}
            </div>
          ))}
          <div style={{ display: 'flex', gap: 4, paddingLeft: 74 }}>
            {colCount.map((count, colIndex) => (
              <div key={`col-${colIndex}`} style={{ width: CELL, textAlign: 'center', fontSize: 12, fontFamily: 'monospace',
                color: c === colIndex ? '#b45309' : 'inherit', fontWeight: c === colIndex ? 700 : 400 }}>
                col {count}
              </div>
            ))}
          </div>
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: 10 }}>
        <Tile label="Target N" value={N} />
        <Tile label="Lonely pixels found" value={lonelyCells.length} strong />
        <Tile label="Identical-rows test" value={identical === null ? '—' : identical ? 'passes' : 'fails'} />
      </div>
      <div style={{ fontSize: 12, opacity: 0.85 }}>{step.message}</div>
      {rows > 0 && <div style={{ fontSize: 11, opacity: 0.7 }}>Blue outline: black pixels sharing the current column.</div>}
    </div>
  )
}

function Tile({ label, value, strong }) {
  return (
    <div style={{ padding: 10, borderRadius: 6, border: '1px solid #cbd5e1', textAlign: 'center' }}>
      <div style={{ fontSize: 11, opacity: 0.75 }}>{label}</div>
      <div style={{ fontSize: strong ? 22 : 15, fontWeight: 700, fontFamily: 'monospace' }}>{value}</div>
    </div>
  )
}
