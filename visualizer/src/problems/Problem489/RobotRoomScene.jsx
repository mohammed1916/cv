// Unique scene for Problem 489: the room grid with the robot's true position and facing,
// the cells it has cleaned, and the last API call. The room is revealed here for teaching only;
// the algorithm itself only sees move(), turnRight() and clean().
const ARROWS = ['▲', '▶', '▼', '◀']
const LABELS = ['up', 'right', 'down', 'left']

export default function RobotRoomScene({ run, step }) {
  const room = run.input
  const cleaned = new Set(step.cleaned)
  const robot = step.robot
  const probeText = {
    known: 'already visited: no move() call',
    moved: 'move() succeeded',
    blocked: 'move() blocked by a wall',
  }[step.probe] ?? 'no probe yet'

  return <div className="rr-scene">
    <p className="rr-note">The room is shown for teaching. The algorithm only calls move(), turnRight(), clean().</p>
    <div className="rr-grid" style={{ gridTemplateColumns: `repeat(${room[0].length}, 36px)` }} role="img"
      aria-label={`Room with the robot at row ${robot.row}, column ${robot.col}, facing ${LABELS[robot.facing]}`}>
      {room.map((rowCells, r) => rowCells.map((cell, c) => {
        const isRobot = robot.row === r && robot.col === c
        const isCleaned = cleaned.has(`${r},${c}`)
        const className = cell === 0 ? 'rr-cell rr-cell--wall'
          : isCleaned ? 'rr-cell rr-cell--clean' : 'rr-cell rr-cell--open'
        return <div key={`${r}-${c}`} className={className + (isRobot ? ' rr-cell--robot' : '')}>
          {isRobot ? ARROWS[robot.facing] : cell === 0 ? '■' : ''}
        </div>
      }))}
    </div>
    <dl className="rr-stats">
      <div><dt>Robot</dt><dd>row {robot.row}, col {robot.col}</dd></div>
      <div><dt>Facing</dt><dd>{LABELS[robot.facing]}</dd></div>
      <div><dt>Cleaned</dt><dd>{step.cleaned.length}</dd></div>
      <div><dt>API calls</dt><dd>{step.calls}</dd></div>
    </dl>
    <p className="rr-note"><strong>Last call:</strong> {step.lastCall}. <strong>Probe:</strong> {step.probe ? `${LABELS[step.direction]}, ${probeText}` : probeText}.</p>

    <style>{`
      .rr-scene{display:flex;flex-direction:column;gap:10px}
      .rr-grid{display:grid;gap:3px;justify-content:start}
      .rr-cell{width:36px;height:36px;display:flex;align-items:center;justify-content:center;border-radius:4px;border:1px solid var(--border);font-size:14px;font-weight:700}
      .rr-cell--wall{background:#1f2937;color:#9ca3af;border-color:#111827}
      .rr-cell--open{background:var(--surface2)}
      .rr-cell--clean{background:#bbf7d0;color:#14532d}
      .rr-cell--robot{outline:3px solid #2563eb;outline-offset:-3px;background:#bfdbfe;color:#1e3a8a}
      .rr-stats{display:flex;gap:14px;flex-wrap:wrap;margin:0}
      .rr-stats div{display:flex;flex-direction:column}
      .rr-stats dt{font-size:11px;opacity:.7}
      .rr-stats dd{margin:0;font-weight:700}
      .rr-note{margin:0;font-size:12px}
    `}</style>
  </div>
}
