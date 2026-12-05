import { getLearningSteps, traceFor, EDGE_CASES } from './learningSteps.js'

// Scene visuals for the guided story. Every picture is drawn from a run's own letters and frame snapshots.
const MOVE = { N: [0, 1], S: [0, -1], E: [1, 0], W: [-1, 0] }

// Positions reached after the first `moves` letters, starting at the origin.
function positionsOf(path, moves) {
  const out = [[0, 0]]
  let x = 0, y = 0
  for (const ch of [...path].slice(0, moves)) {
    const [dx, dy] = MOVE[ch]
    x += dx; y += dy
    out.push([x, y])
  }
  return out
}

// The snapshot to draw: the run's revisit frame when the walk crosses, otherwise its last frame.
function focusOf(run) {
  return (run.frames.find(f => f.phase === 'revisit') ?? run.frames.at(-1)).snapshot
}

// The walk on a grid. The box is the bounding box of the whole path, so it stays fixed while the walk grows.
function Walk({ path, state, note }) {
  const full = positionsOf(path, path.length)
  const minX = Math.min(...full.map(p => p[0])), maxX = Math.max(...full.map(p => p[0]))
  const minY = Math.min(...full.map(p => p[1])), maxY = Math.max(...full.map(p => p[1]))
  const moves = state.moves ?? 0
  const reached = positionsOf(path, moves)
  const order = new Map(reached.map(([x, y], i) => [`${x},${y}`, i]))
  const [cx, cy] = reached[reached.length - 1]
  const size = maxX - minX + 1 > 18 || maxY - minY + 1 > 18 ? 14 : 24
  const cells = []
  for (let y = maxY; y >= minY; y--) {
    for (let x = minX; x <= maxX; x++) {
      const key = `${x},${y}`
      const index = order.get(key)
      const seen = index !== undefined
      const current = x === cx && y === cy
      const alarm = current && state.crossed
      const label = !seen ? '' : index === 0 ? 'O' : size >= 24 ? String(index) : ''
      cells.push(<span key={key} title={`(${key})`} style={{
        width: size, height: size, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 10, fontFamily: 'monospace', borderRadius: 4,
        border: `${alarm ? 2 : 1}px solid ${alarm ? 'var(--danger, #b91c1c)' : seen ? 'var(--primary)' : 'var(--border)'}`,
        background: current ? 'var(--primary)' : seen ? 'var(--surface)' : 'transparent',
        color: current ? 'var(--on-primary, #fff)' : 'var(--text)', fontWeight: seen ? 700 : 400,
      }}>{label}</span>)
    }
  }
  return <figure aria-label="Walk on the grid" style={{ margin: '8px 0', overflowX: 'auto' }}>
    <div style={{ display: 'grid', gridTemplateColumns: `repeat(${maxX - minX + 1}, ${size}px)`, gap: 2, width: 'max-content' }}>
      {cells}
    </div>
    <figcaption>
      Moves {moves} of {path.length}; now at ({cx}, {cy}){state.crossed ? ', a point already visited' : ''}.{note ? ` ${note}` : ''}
    </figcaption>
    <small>O marks the origin; numbers show the order of the first visits when the grid is large enough.</small>
  </figure>
}

// The visited positions as chips, with the current one highlighted.
function VisitedSet({ visited, current, label = 'Recorded positions' }) {
  return <div aria-label={label} style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0' }}>
    {visited.map(p => {
      const hot = p === current
      return <span key={p} style={{
        fontFamily: 'monospace', padding: '3px 6px', borderRadius: 6, border: '1px solid var(--border)',
        fontWeight: hot ? 700 : 400, background: hot ? 'var(--primary)' : 'var(--surface)',
        color: hot ? 'var(--on-primary, #fff)' : 'var(--text)',
      }}>({p})</span>
    })}
  </div>
}

// The input letters, with one position optionally highlighted.
function LetterRow({ letters, at = -1 }) {
  return <div aria-label="Input letters" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0' }}>
    {[...letters].map((letter, index) => <span key={index} style={{
      minWidth: 30, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6,
      border: '1px solid var(--border)', fontWeight: index === at ? 700 : 400,
      background: index === at ? 'var(--primary)' : 'var(--surface)', color: index === at ? 'var(--on-primary, #fff)' : 'var(--text)',
    }}>{letter}</span>)}
  </div>
}

// Each letter next to the position it leads to.
function KeyPairs({ path, at = -1 }) {
  const points = positionsOf(path, path.length)
  return <ol aria-label="Letters and positions" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', listStyle: 'none', padding: 0, margin: '8px 0' }}>
    {[...path].map((letter, index) => {
      const [x, y] = points[index + 1]
      const hot = index === at
      return <li key={index} style={{
        fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6, border: '1px solid var(--border)',
        background: hot ? 'var(--primary)' : 'var(--surface)', color: hot ? 'var(--on-primary, #fff)' : 'var(--text)',
      }}>{letter} to ({x}, {y})</li>
    })}
  </ol>
}

function sortedPoints(list) {
  const key = p => p.split(',').map(Number)
  return [...list].sort((a, b) => { const [ax, ay] = key(a), [bx, by] = key(b); return ax - bx || ay - by })
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id
  const narration = beat?.narration ?? getLearningSteps({ scene, run })[0]?.narration

  const edge = EDGE_CASES.find(e => e.id === id)
  if (edge) {
    const trace = beat?.run ?? traceFor(edge.path)
    const state = focusOf(trace)
    return <>
      <p>{narration}</p>
      <p>Path <code>{JSON.stringify(edge.path)}</code></p>
      <Walk path={trace.input} state={state} />
      <VisitedSet visited={state.visited} current={`${state.x},${state.y}`} />
      <p role="status">Result: {String(trace.result)}</p>
    </>
  }

  if (id === 'problem-input-output') return <>
    <p>{narration}</p>
    <p>Input path <code>{JSON.stringify(run.input)}</code>; result {String(run.result)}.</p>
    <LetterRow letters={run.input} />
  </>

  if (id === 'problem-question') {
    const state = focusOf(run)
    return <>
      <p>{narration}</p>
      <Walk path={run.input} state={state} />
      <p>This run answers {String(run.result)}.</p>
    </>
  }

  if (id === 'intuition-position-key') return <>
    <p>{narration}</p>
    <KeyPairs path={run.input} />
  </>

  if (id === 'intuition-membership') {
    const state = focusOf(run)
    const current = `${state.x},${state.y}`
    return <>
      <p>{narration}</p>
      <Walk path={run.input} state={state} />
      <VisitedSet visited={state.visited} current={current} />
      <p>{state.crossed
        ? `(${state.x}, ${state.y}) is already in the set, so the answer is true.`
        : `The newest point was looked up among the ${state.visited.length - 1} earlier points, not found, and then added.`}</p>
    </>
  }

  if (id === 'intuition-first-repeat') {
    const state = focusOf(run)
    return <>
      <p>{narration}</p>
      <Walk path={run.input} state={state} />
      <p>{state.crossed
        ? `Stopped after move ${state.moves} of ${run.input.length}; the remaining letters are never read.`
        : `No repeat: all ${run.input.length} moves were read.`}</p>
    </>
  }

  if (id === 'intuition-check-after-move') {
    const checks = run.frames.filter(f => f.phase === 'fresh' || f.phase === 'revisit')
    return <>
      <p>{narration}</p>
      <ol aria-label="Check after each move">{checks.map((f, i) => <li key={i} data-tone={f.phase === 'revisit' ? 'current' : undefined}>{f.message}</li>)}</ol>
      {!checks.length && <p>No move was checked for this input.</p>}
    </>
  }

  if (id === 'alt-pairwise') {
    const state = focusOf(run)
    const current = `${state.x},${state.y}`
    const earlier = state.crossed ? state.visited : state.visited.slice(0, -1)
    return <>
      <p>{narration}</p>
      <VisitedSet visited={state.visited} current={current} label="Points compared" />
      <ol aria-label="Comparisons for the newest point">{earlier.map(p => <li key={p}>({p}) {p === current ? 'matches' : 'differs'}</li>)}</ol>
      <p>This step made {earlier.length} comparisons, one for each earlier point.</p>
    </>
  }

  if (id === 'alt-sorted-list') {
    const state = focusOf(run)
    const current = `${state.x},${state.y}`
    return <>
      <p>{narration}</p>
      <VisitedSet visited={sortedPoints(state.visited)} current={current} label="Sorted positions" />
      <p>The list holds {state.visited.length} positions in order; a new point is inserted at its sorted place.</p>
    </>
  }

  if (id === 'alt-marked-grid') {
    const state = focusOf(run)
    return <>
      <p>{narration}</p>
      <Walk path={run.input} state={state} note="This view shows only the bounding box of this run; the full marked grid would cover minus n to n on both axes." />
    </>
  }

  if (id === 'selection-set') {
    const state = focusOf(run)
    return <>
      <p>{narration}</p>
      <Walk path={run.input} state={state} />
      <VisitedSet visited={state.visited} current={`${state.x},${state.y}`} />
      <p>The set stores only the {state.visited.length} positions the walk reached.</p>
    </>
  }

  if (id.startsWith('impl-')) {
    const state = beat?.step?.snapshot ?? focusOf(run)
    const note = beat?.step ? undefined : 'This step does not run for the current input.'
    return <>
      <p>{narration}</p>
      <Walk path={run.input} state={state} note={note} />
      <VisitedSet visited={state.visited} current={`${state.x},${state.y}`} />
    </>
  }

  return <p>{narration}</p>
}

export { getLearningSteps }
