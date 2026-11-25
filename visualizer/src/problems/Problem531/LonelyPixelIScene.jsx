// Picture grid with row and column counts. The current cell's row and column are tinted, and lonely pixels turn green.
const CELL = 44

export default function LonelyPixelIScene({ step }) {
  if (!step || !step.picture) return null
  const { picture, rowCount, colCount, r, c, lonelyCells } = step
  const rows = picture.length
  const cols = picture[0].length
  const isLonely = (row, col) => lonelyCells.some(([lr, lc]) => lr === row && lc === col)
  const isCurrent = (row, col) => r === row && c === col
  const inCurrentLine = (row, col) => r !== null && c !== null && (row === r || col === c)

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16, padding: 16 }}>
      <div style={{ overflowX: 'auto' }}>
        <div style={{ display: 'inline-flex', flexDirection: 'column', gap: 4 }}>
          {picture.map((row, rowIndex) => (
            <div key={`row-${rowIndex}`} style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              <div style={{ width: 62, fontSize: 12, textAlign: 'right', paddingRight: 6, fontFamily: 'monospace',
                color: r === rowIndex ? '#b45309' : 'inherit', fontWeight: r === rowIndex ? 700 : 400 }}>
                row {rowCount[rowIndex]}
              </div>
              {row.map((cell, colIndex) => {
                const black = cell === 'B'
                const lonely = isLonely(rowIndex, colIndex)
                const current = isCurrent(rowIndex, colIndex)
                return (
                  <div key={`cell-${rowIndex}-${colIndex}`} title={`[${rowIndex}, ${colIndex}] ${cell}`}
                    style={{
                      width: CELL, height: CELL, borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontWeight: 700, fontFamily: 'monospace', fontSize: 14,
                      background: lonely ? '#10b981' : black ? '#1f2937' : inCurrentLine(rowIndex, colIndex) ? '#fef3c7' : '#f8fafc',
                      color: lonely || black ? '#f8fafc' : '#334155',
                      border: `3px solid ${current ? '#f59e0b' : lonely ? '#047857' : '#cbd5e1'}`,
                      transform: current ? 'scale(1.08)' : 'none',
                    }}>
                    {cell}
                  </div>
                )
              })}
            </div>
          ))}
          <div style={{ display: 'flex', gap: 4, paddingLeft: 66 }}>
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
        <Tile label="Lonely pixels found" value={lonelyCells.length} strong />
        <Tile label="Current cell" value={r === null ? 'none' : `[${r}, ${c}]`} />
        <Tile label="Rows x columns" value={`${rows} x ${cols}`} />
      </div>
      <div style={{ fontSize: 12, opacity: 0.85 }}>{step.message}</div>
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
