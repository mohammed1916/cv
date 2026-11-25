import './ShortestDistancefromAllBuildingsVisualizer.css'

// Unique scene for Problem 317: the grid with each empty cell showing its accumulated distance,
// the building currently being walked, and the cell being reached.
export default function ShortestDistancefromAllBuildingsScene({ run, step }) {
  const grid = run.input.grid
  const active = step.cell
  return <div className="shortest-distancefrom-all-buildings-panel">
    <div className="shortest-distancefrom-all-buildings-panel-body">
      <div className="shortest-distancefrom-all-buildings-step-info"><h3>{step.message}</h3></div>
      <div className="shortest-distance-grid" style={{ gridTemplateColumns: `repeat(${grid[0].length}, 1fr)` }}>
        {grid.flatMap((row, ri) => row.map((v, ci) => {
          const isActive = active?.[0] === ri && active?.[1] === ci
          const label = v === 1 ? '⌂' : v === 2 ? '■' : step.total[ri][ci]
          return <b key={`${ri}-${ci}`} className={`cell-${v} ${isActive ? 'active' : ''}`} title={v === 0 ? `reached by ${step.reach[ri][ci]} building(s)` : undefined}>{label}</b>
        }))}
      </div>
      <p>{step.building ? `Walking from building (${step.building.join(', ')}).` : 'Totals add up one building at a time.'}</p>
    </div>
  </div>
}
