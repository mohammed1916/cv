// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { buildTrace, parseInput } from './algorithm.js'

// Narration for every scene. Each beat is two to four sentences, written for this problem.
const SCENE_TEXT = {
  'input-output': 'The input is a grid. 0 is empty land, 1 is a building and 2 is an obstacle. The output is one number: the smallest total walking distance from an empty cell to every building, or -1 if no empty cell can reach them all.',
  'expected-answer': 'The answer is an empty cell, not a building. Each empty cell that every building can reach gets a total, which is the sum of its distances. The smallest total is returned. The totals below come from the run.',
  'req-every-building': 'A cell counts only when every building can walk to it. A small total from one building is not enough, because one unreachable building disqualifies the cell. The reach count of each cell shows how many buildings got there.',
  'req-walk-empty': 'Walks may step only onto empty cells. Buildings and obstacles block the walk, so a route has to go around them or it is impossible. Distances are the number of steps along such a route.',
  'edge-single-building': 'With one building, every reachable empty cell qualifies because there is only one distance to add. The smallest distance wins, which is the empty cell closest to that building. This checks that the rule still works with a single walk.',
  'edge-unreachable': 'Here the empty cell is walled off from the second building by an obstacle. The first building can reach it, but the second cannot, so no cell qualifies. The answer is -1.',
  'impl-start': 'Each building starts its own walk at distance 0 from its own position. Its distances are measured from this building only, and the walk spreads outward over empty land.',
  'impl-reach': 'Each empty cell reached for the first time in this walk gets the walk distance added to its total. The reach count goes up by one, so the cell records that one more building can get there.',
  'impl-best': 'Only cells reached by every building are candidates. The smallest total among them is the best meeting cell, and the cell with the smallest total is kept.',
  'impl-done': 'Every building has finished its walk, so the totals are complete. The best total is returned, or -1 if no candidate was found.',
}

// Implementation scenes show the trace frames that match one kind of decision.
const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'start',
  'impl-reach': frame => frame.phase === 'reach',
  'impl-best': frame => frame.phase === 'best',
  'impl-done': frame => frame.phase === 'done',
}

const IMPLEMENTATION_TEXT = {
  'impl-start': 'Start a walk from this building at distance 0.',
  'impl-reach': 'Reach an empty cell from this building.',
  'impl-best': 'Compare the candidate cells that every building reaches.',
  'impl-done': 'Return the answer.',
}

const TILE = {
  display: 'flex', alignItems: 'center', justifyContent: 'center', width: 34, height: 34,
  borderRadius: 6, border: '1px solid var(--border)', fontFamily: 'monospace', fontSize: '0.85em',
  background: 'var(--surface)', color: 'var(--text)',
}
const TILE_BY_KIND = {
  building: { background: 'var(--surface-strong, var(--surface))', fontWeight: 700 },
  obstacle: { background: 'var(--border)' },
  hot: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
  active: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', outline: '2px solid var(--primary)' },
}

const countBuildings = grid => grid.reduce((sum, row) => sum + row.filter(v => v === 1).length, 0)

// Draws the grid. B is a building, X an obstacle, and empty cells show the text from cellText.
function Grid({ grid, cellText = () => '', hot = [], active = null, label }) {
  const same = (cell, r, c) => Array.isArray(cell) && cell[0] === r && cell[1] === c
  return <div role="img" aria-label={label} style={{ display: 'grid', gridTemplateColumns: `repeat(${grid[0].length}, 34px)`, gap: 3, margin: '8px 0' }}>
    {grid.flatMap((row, r) => row.map((v, c) => {
      const kind = v === 1 ? 'building' : v === 2 ? 'obstacle' : null
      const isHot = hot.some(cell => same(cell, r, c))
      const isActive = same(active, r, c)
      const text = v === 1 ? 'B' : v === 2 ? 'X' : cellText(r, c)
      return <span key={`${r}-${c}`} style={{ ...TILE, ...(kind ? TILE_BY_KIND[kind] : {}), ...(isHot ? TILE_BY_KIND.hot : {}), ...(isActive ? TILE_BY_KIND.active : {}) }}>{text}</span>
    }))}
  </div>
}

// The final totals for the whole run, with the best meeting cell highlighted.
function FinalTotals({ run }) {
  const last = run.frames[run.frames.length - 1]
  const count = countBuildings(run.input.grid)
  return <>
    <Grid grid={run.input.grid} label="Totals after every walk" hot={last.bestCell ? [last.bestCell] : []}
      cellText={(r, c) => (last.reach[r][c] === count ? String(last.total[r][c]) : '-')} />
    <p><small>B is a building, X an obstacle, a number is the total for an empty cell reached by every building, and - is an empty cell some building cannot reach.</small></p>
  </>
}

function Outcome({ run }) {
  return <>
    <p>Input grid, with {countBuildings(run.input.grid)} building(s):</p>
    <Grid grid={run.input.grid} label="Input grid" />
    <p>Result for the current input: <output>{run.result}</output></p>
  </>
}

// Shows a small grid with each reachable cell's reach count, so the all-buildings rule is visible.
function ReachCounts({ run }) {
  const last = run.frames[run.frames.length - 1]
  const count = countBuildings(run.input.grid)
  return <>
    <Grid grid={run.input.grid} label="Buildings reaching each cell"
      cellText={(r, c) => String(last.reach[r][c])} hot={last.bestCell ? [last.bestCell] : []} />
    <p>Each number is how many of the {count} building(s) reach that cell. Only a cell showing {count} can be the answer.</p>
  </>
}

function EdgeExample({ input, label }) {
  const sample = buildTrace(parseInput(input))
  const last = sample.frames[sample.frames.length - 1]
  const count = countBuildings(sample.input.grid)
  return <section aria-label={label}>
    <p><strong>{label}</strong></p>
    <Grid grid={sample.input.grid} label={`${label} totals`} hot={last.bestCell ? [last.bestCell] : []}
      cellText={(r, c) => (last.reach[r][c] === count ? String(last.total[r][c]) : '-')} />
    <p>Result for this example: <output>{sample.result}</output></p>
  </section>
}

// One frame per building walk start. Each one shows the grid of totals at that moment.
function WalkStart({ run, frame }) {
  return <>
    <p>{frame.message}</p>
    <Grid grid={run.input.grid} label="Totals before this walk" active={frame.building}
      cellText={(r, c) => (frame.reach[r][c] ? String(frame.total[r][c]) : '')} />
  </>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (IMPLEMENTATION_FILTERS[id]) {
    const frames = run.frames.filter(IMPLEMENTATION_FILTERS[id])
    if (!frames.length) return <p>This step does not run for the current input.</p>
    if (id === 'impl-start') return <ol>{frames.map((frame, index) => <li key={index}><WalkStart run={run} frame={frame} /></li>)}</ol>
    if (id === 'impl-best' || id === 'impl-done') return <>
      <p>{SCENE_TEXT[id]}</p>
      {frames.map((frame, index) => <div key={index}>
        <p>{frame.message}</p>
        <Grid grid={run.input.grid} label="Totals at this step" hot={frame.bestCell ? [frame.bestCell] : []}
          cellText={(r, c) => (frame.reach[r][c] === countBuildings(run.input.grid) ? String(frame.total[r][c]) : '-')} />
        {frame.compare && <p>{frame.compare.left.label}: <output>{frame.compare.left.value}</output> of <output>{frame.compare.right.value}</output>. {frame.compare.verdict}</p>}
      </div>)}
    </>
    return <ol>{frames.map((frame, index) => <li key={index}>
      <p>{IMPLEMENTATION_TEXT[id]} {frame.message}</p>
      <p><small>Walk from ({frame.building.join(', ')}), distance {frame.distance}, cell ({frame.cell.join(', ')}) now has total {frame.total[frame.cell[0]][frame.cell[1]]}.</small></p>
    </li>)}</ol>
  }

  if (id === 'input-output') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Outcome run={run} />
  </>

  if (id === 'expected-answer') return <>
    <p>{SCENE_TEXT[id]}</p>
    <FinalTotals run={run} />
    <p>Best total for the current input: <output>{run.result}</output></p>
  </>

  if (id === 'req-every-building') return <>
    <p>{SCENE_TEXT[id]}</p>
    <ReachCounts run={run} />
  </>

  if (id === 'req-walk-empty') return <>
    <p>{SCENE_TEXT[id]}</p>
    <EdgeExample input='{"grid":[[1,2,0,0],[0,0,0,1]]}' label="A route around an obstacle" />
  </>

  if (id === 'edge-single-building') return <>
    <p>{SCENE_TEXT[id]}</p>
    <EdgeExample input='{"grid":[[1,0,0]]}' label="One building" />
  </>

  if (id === 'edge-unreachable') return <>
    <p>{SCENE_TEXT[id]}</p>
    <EdgeExample input='{"grid":[[1,0,2,1]]}' label="Obstacle blocks the second building" />
  </>

  return <p>{SCENE_TEXT[id] ?? ''}</p>
}

// Each scene gets one step with its narration. Implementation scenes get one step per matching frame.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) {
    return run.frames.filter(filter).map(frame => ({ title: scene.title, narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.message}`, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}
