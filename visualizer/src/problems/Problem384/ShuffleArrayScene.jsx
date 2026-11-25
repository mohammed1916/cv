// Array tiles with the current i and j marked, and the locked (final) suffix shown separately.
const CSS = `
  .shuffle-scene { display: flex; flex-direction: column; gap: 12px; padding: 12px; }
  .shuffle-row { display: flex; flex-wrap: wrap; gap: 6px; align-items: flex-end; }
  .shuffle-label { font-size: 11px; font-weight: 600; color: var(--text-muted); width: 100%; }
  .shuffle-cell { display: flex; flex-direction: column; align-items: center; min-width: 44px; }
  .shuffle-tile { min-width: 40px; padding: 8px 6px; border-radius: 4px; border: 1px solid var(--border); font-weight: 600; font-size: 12px; text-align: center; background: var(--surface2); }
  .shuffle-tile--final { background: #dcfce7; border-color: #86efac; color: #166534; }
  .shuffle-tile--i { border: 2px solid #2563eb; background: #dbeafe; color: #1e3a8a; }
  .shuffle-tile--j { border: 2px solid #f59e0b; background: #fef3c7; color: #92400e; }
  .shuffle-index { font-size: 10px; color: var(--text-muted); margin-top: 2px; }
  .shuffle-mark { font-size: 10px; font-weight: 700; color: var(--text-muted); height: 14px; }
  .shuffle-note { font-size: 11px; color: var(--text-muted); }
`

export default function ShuffleArrayScene({ step }) {
  const { array, original, i, j, lockedFrom, phase, result } = step
  const cellClass = index => {
    if (index === i && phase !== 'complete') return 'shuffle-tile shuffle-tile--i'
    if (index === j && phase !== 'complete') return 'shuffle-tile shuffle-tile--j'
    if (index >= lockedFrom) return 'shuffle-tile shuffle-tile--final'
    return 'shuffle-tile'
  }
  const markFor = index => {
    if (index === i && phase !== 'complete') return 'i'
    if (index === j && phase !== 'complete' && j !== i) return 'j'
    if (index === j && j === i && phase !== 'complete') return 'i=j'
    return ''
  }
  return (
    <div className="shuffle-scene">
      <style>{CSS}</style>
      <div className="shuffle-row">
        <div className="shuffle-label">Working array (green = final)</div>
        {array.length === 0 && <span className="shuffle-note">Empty array: nothing to shuffle.</span>}
        {array.map((value, index) => (
          <div key={`a-${index}`} className="shuffle-cell">
            <div className="shuffle-mark">{markFor(index)}</div>
            <div className={cellClass(index)}>{value}</div>
            <div className="shuffle-index">{index}</div>
          </div>
        ))}
      </div>
      <div className="shuffle-row">
        <div className="shuffle-label">Original order (kept for reset)</div>
        {original.map((value, index) => (
          <div key={`o-${index}`} className="shuffle-cell">
            <div className="shuffle-tile">{value}</div>
            <div className="shuffle-index">{index}</div>
          </div>
        ))}
      </div>
      {result !== null && result !== undefined && (
        <div className="shuffle-note">Shuffled result: [{result.join(', ')}]</div>
      )}
    </div>
  )
}
