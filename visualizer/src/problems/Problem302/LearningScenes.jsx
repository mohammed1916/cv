// Guided-learning scenes for Problem 302. Every picture is drawn from the frames of the same run the walkthrough uses.

const CELL = 22

const SCENE_TEXT = {
  start: 'Start from the known black pixel. Because the black pixels form one connected region, every black column and every black row is a contiguous block, and it contains this pixel. Each edge is therefore found by a binary search on a monotone test.',
  'edge-left': 'Left edge: search the columns from 0 up to the known pixel. Columns before the left edge have no black pixels, and the first column that has one is the edge.',
  'edge-right': 'Right edge: search the columns after the known pixel. Columns inside the rectangle have black pixels, and the first column past the block has none, so that column is the exclusive right edge.',
  'edge-top': 'Top edge: search the rows from 0 up to the known pixel. The first row that contains a black pixel is the top edge.',
  'edge-bottom': 'Bottom edge: search the rows after the known pixel. The first row past the black block has no black pixels, so that row is the exclusive bottom edge.',
  rectangle: 'All four edges are known. The rectangle runs from the top to the bottom edge and from the left to the right edge, so its area is height times width.',
}

const EDGE_SCENES = {
  'edge-left': { search: 'left', axis: 'column' },
  'edge-right': { search: 'right', axis: 'column' },
  'edge-top': { search: 'top', axis: 'row' },
  'edge-bottom': { search: 'bottom', axis: 'row' },
}

// Which frames a scene draws. Edge scenes use their probes and the final edge; start and rectangle use one frame.
function framesFor(id, run) {
  if (id === 'start') return run.frames.filter(frame => frame.phase === 'init')
  if (id === 'rectangle') return run.frames.filter(frame => frame.phase === 'done')
  const edge = EDGE_SCENES[id]
  if (edge) return run.frames.filter(frame => frame.search === edge.search && (frame.phase === 'probe' || frame.phase === 'bound'))
  return []
}

// Draws the pixel grid. probe highlights the column or row being tested, found outlines the edge just fixed,
// box outlines the rectangle once it is known, and origin marks the given black pixel.
function Grid({ image, origin, probe, found, box }) {
  const rows = image.length
  const cols = image[0].length
  return <div role="grid" aria-label="Image pixels" style={{ display: 'inline-grid', gridTemplateColumns: `repeat(${cols}, ${CELL}px)`, gap: 2, margin: '6px 0' }}>
    {image.flatMap((row, r) => [...row].map((value, c) => {
      const black = value === '1'
      const inProbe = probe && (probe.axis === 'column' ? c === probe.index : r === probe.index)
      const inFound = found && (found.axis === 'column' ? c === found.index : r === found.index)
      const inBox = box && r >= box.top && r < box.bottom && c >= box.left && c < box.right
      const isOrigin = origin && r === origin.x && c === origin.y
      const style = {
        width: CELL, height: CELL, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontFamily: 'monospace', fontSize: 11, borderRadius: 3, border: '1px solid var(--border)',
        background: inProbe ? '#fde68a' : black ? '#374151' : 'var(--surface)',
        color: inProbe ? '#0f172a' : black ? '#fff' : 'var(--text-muted, #6b7280)',
        boxShadow: [
          isOrigin ? 'inset 0 0 0 3px #2563eb' : '',
          inFound ? 'inset 0 0 0 2px #7c3aed' : '',
          inBox ? 'inset 0 0 0 2px #22c55e' : '',
        ].filter(Boolean).join(', ') || 'none',
      }
      return <span key={`${r}-${c}`} style={style} aria-label={`row ${r} column ${c} ${black ? 'black' : 'white'}`}>{value}</span>
    }))}
  </div>
}

// Shows each probe of one edge search on the grid, then the edge that the search fixes.
function EdgeProbes({ run, sceneId }) {
  const edge = EDGE_SCENES[sceneId]
  const frames = framesFor(sceneId, run)
  if (!frames.length) return <p>This edge is not searched for the current input.</p>
  return <ol>{frames.map((frame, k) => {
    const isProbe = frame.phase === 'probe'
    const foundIndex = frame.bounds[edge.search] === null ? null : frame.search === 'right' ? frame.bounds.right - 1 : frame.search === 'bottom' ? frame.bounds.bottom - 1 : frame.bounds[edge.search]
    return <li key={k}>
      <Grid image={run.input.image} origin={run.input} probe={isProbe ? { axis: edge.axis, index: frame.mid } : null} found={isProbe ? null : { axis: edge.axis, index: foundIndex }} />
      <p>{frame.message}</p>
      {frame.why && <p><small>{frame.why}</small></p>}
    </li>
  })}</ol>
}

export default function LearningScenes({ scene, run }) {
  if (!run) return null
  const id = scene.id

  if (id === 'start') return <>
    <p>{SCENE_TEXT.start}</p>
    <Grid image={run.input.image} origin={run.input} />
    <p>Known black pixel: row {run.input.x}, column {run.input.y}.</p>
  </>

  if (EDGE_SCENES[id]) return <>
    <p>{SCENE_TEXT[id]}</p>
    <EdgeProbes run={run} sceneId={id} />
  </>

  if (id === 'rectangle') {
    const done = framesFor(id, run)[0]
    if (!done) return <p>{SCENE_TEXT.rectangle}</p>
    const { top, bottom, left, right } = done.bounds
    return <>
      <p>{SCENE_TEXT.rectangle}</p>
      <Grid image={run.input.image} origin={run.input} box={{ top, bottom, left, right }} />
      <p>Rows {top} to {bottom - 1}, columns {left} to {right - 1}: area <output>{done.result}</output>.</p>
    </>
  }

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}

// One beat per frame in the scene. Each beat keeps its frame so the walkthrough shows the same state.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const text = SCENE_TEXT[scene.id]
  if (!text) return []
  return framesFor(scene.id, run).map(frame => ({ title: scene.title, narration: `${text} ${frame.message}`, frame }))
}
