// Scenes for the guided story of The Maze. Each scene draws the state of one trace frame, so the
// picture matches the pseudocode line that frame highlights (init, pop, check, roll, enqueue, done).
const SCENE_TEXT = {
  'maze-goal': 'The maze is a grid of open cells (0) and walls (1). The ball only moves by rolling: it keeps going until the next cell is a wall or the edge of the grid. The question is whether the ball can come to rest exactly on the destination D, starting from S.',
  'maze-start': 'The search begins with the ball at the start cell. Only stopping cells are queued, because the ball can only change direction where it stops. The start is marked as seen so it is never queued twice.',
  'maze-pop': 'Take the next stopping cell from the front of the queue. From this cell the ball can roll in each of the four directions.',
  'maze-destination-check': 'The cell is compared with the destination. Rolling over D does not count; only a stop on D does, so a cell that is not a stop on D keeps the search going.',
  'maze-roll': 'Roll the ball in one direction. It keeps moving through open cells and comes to rest on the last open cell before a wall or the edge. The cells it passes are highlighted.',
  'maze-enqueue': 'The stop reached by the roll either has not been seen, so it joins the back of the queue, or it has been seen, so it is skipped. Never queueing a stop twice keeps the search finite.',
  'maze-decide': 'The search ends in one of two ways: a dequeued stop equals the destination, so the answer is true; or the queue empties with no such stop, so the answer is false.',
}

// Which trace phases each scene draws. The goal scene has no trace frame: it shows the grid alone.
const PHASE_FOR_SCENE = {
  'maze-start': 'init',
  'maze-pop': 'pop',
  'maze-destination-check': 'check',
  'maze-roll': 'roll',
  'maze-enqueue': 'enqueue',
  'maze-decide': 'done',
}

const keyOf = cell => `${cell[0]},${cell[1]}`

// Narration beats for one scene: one beat per matching frame, so the walkthrough moves frame by frame.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  if (scene.id === 'maze-goal') return [{ title: scene.title, narration: SCENE_TEXT[scene.id], frame: null }]
  const phase = PHASE_FOR_SCENE[scene.id]
  if (!phase) return []
  const frames = run.frames.filter(frame => frame.phase === phase)
  return frames.map(frame => ({ title: scene.title, narration: `${SCENE_TEXT[scene.id]} ${frame.message}`, frame }))
}

// Cells the ball passes over while rolling, from the cell it left up to the stop (not including the start cell).
function rollPath(frame) {
  if (!frame || frame.phase !== 'roll' && frame.phase !== 'enqueue') return new Set()
  if (!frame.cell || !frame.stop || !frame.dir) return new Set()
  const [dr, dc] = { up: [-1, 0], down: [1, 0], left: [0, -1], right: [0, 1] }[frame.dir]
  const keys = new Set()
  let r = frame.cell[0] + dr
  let c = frame.cell[1] + dc
  while (true) {
    keys.add(`${r},${c}`)
    if (r === frame.stop[0] && c === frame.stop[1]) break
    r += dr
    c += dc
  }
  return keys
}

export default function LearningScenes({ scene, run, beat }) {
  const { maze, start, destination } = run.input
  const frame = beat?.frame ?? null
  const visited = new Set(frame ? frame.visited.map(cell => keyOf(cell)) : [])
  const queued = new Set(frame ? frame.queue.map(cell => keyOf(cell)) : [])
  const currentKey = frame?.cell ? keyOf(frame.cell) : null
  const stopKey = frame?.stop ? keyOf(frame.stop) : null
  const path = rollPath(frame)
  const isGoal = scene.id === 'maze-goal'

  return <div className="mzl-scene">
    <div className="mzl-grid" style={{ gridTemplateColumns: `repeat(${maze[0].length}, 34px)` }}
      role="img" aria-label={`Maze with start ${start.join(', ')}, destination ${destination.join(', ')}${currentKey ? `, ball at ${currentKey}` : ''}`}>
      {maze.map((row, r) => row.map((cell, c) => {
        const key = `${r},${c}`
        const isStart = r === start[0] && c === start[1]
        const isDest = r === destination[0] && c === destination[1]
        const isCurrent = key === currentKey
        const isStop = key === stopKey
        let className = 'mzl-cell'
        if (cell === 1) className += ' mzl-cell--wall'
        else if (visited.has(key)) className += ' mzl-cell--seen'
        if (path.has(key)) className += ' mzl-cell--path'
        if (queued.has(key)) className += ' mzl-cell--queued'
        if (isStop) className += ' mzl-cell--stop'
        if (isCurrent) className += ' mzl-cell--current'
        const label = cell === 1 ? '■' : isCurrent ? 'B' : isDest ? 'D' : isStart ? 'S' : ''
        return <div key={key} className={className} title={`(${r}, ${c})`}>{label}</div>
      }))}
    </div>

    {isGoal ? <p className="mzl-note">Start S at ({start[0]}, {start[1]}), destination D at ({destination[0]}, {destination[1]}).</p> : <>
      <p className="mzl-note">
        <strong>Ball</strong> at {currentKey ? `(${currentKey})` : 'start'}
        {frame?.dir ? <> · <strong>Rolling</strong> {frame.dir} to ({frame.stop[0]}, {frame.stop[1]})</> : null}
        {frame?.added === true ? ' · new stop, queued' : frame?.added === false ? ' · already seen, skipped' : ''}
        {frame?.winner ? ' · the ball stopped on D' : ''}
      </p>
      <p className="mzl-note">
        Queue: {!frame || frame.queue.length === 0 ? 'empty' : frame.queue.map(cell => `(${cell[0]},${cell[1]})`).join(' ')}
        {' · '}Seen stops: {frame ? frame.visited.length : 0}
      </p>
    </>}

    <p className="mzl-legend">
      Legend: S start, D destination, B ball, ■ wall. Teal = seen stop, light blue = cells passed while rolling, dashed amber = queued, orange outline = latest roll stop.
    </p>

    <style>{`
      .mzl-scene{display:flex;flex-direction:column;gap:10px}
      .mzl-grid{display:grid;gap:2px;justify-content:start}
      .mzl-cell{width:34px;height:34px;display:flex;align-items:center;justify-content:center;border:1px solid var(--border);border-radius:3px;font-size:12px;font-weight:700;background:var(--surface2)}
      .mzl-cell--wall{background:#1f2937;color:#9ca3af;border-color:#111827}
      .mzl-cell--seen{background:#ccfbf1;color:#134e4a}
      .mzl-cell--path{background:#dbeafe;color:#1e3a8a}
      .mzl-cell--queued{border:2px dashed #d97706}
      .mzl-cell--stop{outline:3px solid #f97316;outline-offset:-3px}
      .mzl-cell--current{background:#bfdbfe;color:#1e3a8a}
      .mzl-note,.mzl-legend{margin:0;font-size:12px}
      .mzl-legend{opacity:.8}
    `}</style>
  </div>
}
