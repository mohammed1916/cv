// Grid view for the hidden-grid trace. Each cell shows what the robot has learned so far:
// wall, robot, sensed cost, tentative distance, or a settled (final) distance.
export default function Problem1810Scene({ run, step }) {
  if (!run || !step) {
    return <p>Press Play to watch the robot explore and then run the cheapest-cost search.</p>
  }
  const { grid, target } = run.input
  const cellLabel = (r, c) => {
    const k = `${r},${c}`
    if (step.pos[0] === r && step.pos[1] === c) return 'robot'
    if (step.walls.includes(k)) return 'wall'
    if (step.settled.includes(k)) return `final ${step.dist[k]}`
    if (step.dist[k] !== undefined) return `dist ${step.dist[k]}`
    if (step.cost[k] !== undefined) return `cost ${step.cost[k]}`
    return '?'
  }
  return (
    <table aria-label="Hidden grid" style={{ borderCollapse: 'collapse', margin: '0 auto' }}>
      <tbody>
        {grid.map((row, r) => (
          <tr key={r}>
            {row.map((_, c) => {
              const isTarget = target[0] === r && target[1] === c
              const isCurrent = step.current === `${r},${c}`
              return (
                <td key={c} data-state={cellLabel(r, c)} style={{ border: '1px solid currentColor', padding: '6px 8px', textAlign: 'center', fontWeight: isTarget ? 700 : 400, outline: isCurrent ? '2px solid #7c3aed' : 'none' }}>
                  {isTarget ? `target: ${cellLabel(r, c)}` : cellLabel(r, c)}
                </td>
              )
            })}
          </tr>
        ))}
      </tbody>
    </table>
  )
}
