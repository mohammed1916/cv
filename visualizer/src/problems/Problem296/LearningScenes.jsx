// Guided-learning scenes for Problem 296 (Best Meeting Point). Every picture is drawn from the trace
// frames in algorithm.js, or from small authored grids used for examples and the brute-force comparison.
import BestMeetingPointScene from './BestMeetingPointScene'
import { buildTrace, parseInput } from './algorithm'

// Authored sample grid: 1 is a home, 0 is an empty cell.
const SAMPLE = [[1, 0, 0, 0], [0, 0, 1, 0], [0, 1, 0, 0]]

export const edgeExamples = [
  { sceneId: 'edge-no-home', label: 'No homes at all', input: '[[0,0,0],[0,0,0]]' },
  { sceneId: 'edge-single-home', label: 'One home', input: '[[0,0,0],[0,1,0]]' },
  { sceneId: 'edge-even-homes', label: 'Two homes, even count', input: '[[1,0,0,1]]' },
]

// Implementation scenes show the trace frames that belong to one phase of the code.
export const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'init',
  'impl-scan': frame => frame.phase === 'scan',
  'impl-sort': frame => frame.phase === 'sort',
  'impl-median': frame => frame.phase === 'median',
  'impl-row-sum': frame => frame.phase === 'sum_rows',
  'impl-col-sum': frame => frame.phase === 'sum_cols',
  'impl-done': frame => frame.phase === 'done',
}

const IMPLEMENTATION_TEXT = {
  'impl-start': 'Start with empty row and column lists, because no cell has been read yet.',
  'impl-scan': 'Read each cell in turn. A 1 adds its row to the row list and its column to the column list. A 0 is skipped.',
  'impl-sort': 'Sort both lists so that the middle entry of each is its median.',
  'impl-median': 'Take the middle entry of each sorted list. Those two values form the meeting cell.',
  'impl-row-sum': 'For each home row, add its distance to the meeting row to the running total.',
  'impl-col-sum': 'For each home column, add its distance to the meeting column to the running total.',
  'impl-done': 'Return the running total as the answer.',
}

// Narration for every non-implementation scene. Each beat is two to four sentences.
export const SCENE_TEXT = {
  'input-output': 'The input is a rectangular grid where 1 marks a home and 0 marks an empty cell. The output is the smallest total Manhattan distance from one chosen cell to every home. The meeting cell may be any cell, including an empty one.',
  'expected-answer': 'The answer is one number: the sum of all row and column distances to the best meeting cell. The star marks the cell the method picks, and the running total shows how the number is built.',
  'req-separable': 'The distance between two cells is the row gap plus the column gap. So the total over all homes splits into a sum of row gaps and a separate sum of column gaps. Each sum depends only on one coordinate, so each can be minimised on its own.',
  'intuition-median': 'A sum of absolute gaps is smallest at a median. Moving the meeting value by one step changes the sum by the number of values it moves away from minus the number it moves toward. The table shows this for four values; the cheapest candidates are the middle ones.',
  'impl-start': IMPLEMENTATION_TEXT['impl-start'],
  'impl-scan': IMPLEMENTATION_TEXT['impl-scan'],
  'impl-sort': IMPLEMENTATION_TEXT['impl-sort'],
  'impl-median': IMPLEMENTATION_TEXT['impl-median'],
  'impl-row-sum': IMPLEMENTATION_TEXT['impl-row-sum'],
  'impl-col-sum': IMPLEMENTATION_TEXT['impl-col-sum'],
  'impl-done': IMPLEMENTATION_TEXT['impl-done'],
  'chosen-strategy': 'The code takes the median row and the median column of the homes. Those two choices are independent, and together they form the meeting cell. The method makes one scan, two sorts and two short sums.',
  'alt-brute-force': 'A slower method tries every cell as the meeting point and adds up the distance to every home. It is correct but does about cells times homes work. The median method reaches the same minimum without testing every cell.',
  'edge-no-home': 'With no homes, no cell has any distance to add. The code returns 0 right after the scan, before any sorting.',
  'edge-single-home': 'With one home, the median is that home itself, so the total distance is 0.',
  'edge-even-homes': 'With an even number of homes, either middle value is a median. The code takes the upper of the two middle entries. The total is the same for any value between them.',
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) {
    const frames = run.frames.filter(filter)
    return frames.map(frame => ({ title: scene.title, narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.message}`, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

const CELL = { width: 26, height: 26, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', border: '1px solid var(--border)', borderRadius: 6, fontFamily: 'monospace', fontSize: 13 }
const CHIP = { minWidth: 30, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6, border: '1px solid var(--border)', display: 'inline-flex', flexDirection: 'column', alignItems: 'center' }

// The grid with homes (dot), the chosen meeting cell (star) and the cell being read (outline).
function GridView({ grid, pointer = null, meet = null, label }) {
  return <div role="table" aria-label={label} style={{ display: 'inline-flex', flexDirection: 'column', gap: 3, margin: '8px 0' }}>
    {grid.map((line, r) => <div key={r} role="row" style={{ display: 'flex', gap: 3 }}>
      {line.map((cell, c) => {
        const isMeet = meet && meet[0] === r && meet[1] === c
        const isPointer = pointer && pointer[0] === r && pointer[1] === c
        const style = {
          ...CELL,
          background: isMeet ? 'var(--primary)' : cell === 1 ? 'var(--surface-muted, #e0f2fe)' : 'var(--surface)',
          color: isMeet ? 'var(--on-primary, #fff)' : 'var(--text)',
          fontWeight: cell === 1 || isMeet ? 700 : 400,
          outline: isPointer ? '2px solid var(--primary)' : 'none',
        }
        return <span key={c} role="cell" style={style}>{isMeet ? '★' : cell === 1 ? '●' : '·'}</span>
      })}
    </div>)}
  </div>
}

// A list of numbers. The median entry, when there is one, is highlighted.
function ValueStrip({ label, values, median = false }) {
  if (!values.length) return <p><em>{label}: empty</em></p>
  const middle = Math.floor(values.length / 2)
  return <div aria-label={label} style={{ display: 'flex', gap: 4, flexWrap: 'wrap', alignItems: 'flex-start', margin: '8px 0' }}>
    <span>{label}:</span>
    {values.map((value, index) => {
      const hot = median && index === middle
      return <span key={index} style={{ ...CHIP, background: hot ? 'var(--primary)' : 'var(--surface)', color: hot ? 'var(--on-primary, #fff)' : 'var(--text)', fontWeight: hot ? 700 : 400 }}>
        <span>{value}</span>
        {hot && <small style={{ fontSize: '0.7em' }}>median</small>}
      </span>
    })}
  </div>
}

// One frame of the implementation: the grid at that moment, the lists and the running total.
function FrameCard({ frame }) {
  return <li>
    <p>{frame.message}</p>
    <GridView grid={frame.grid} pointer={frame.pointer} meet={frame.meet} label="Grid for this step" />
    {frame.rows.length > 0 && <ValueStrip label="Row list" values={frame.rows} median={frame.phase !== 'scan'} />}
    {frame.cols.length > 0 && <ValueStrip label="Column list" values={frame.cols} median={frame.phase !== 'scan'} />}
    {frame.compare && <p>{frame.compare.verdict}</p>}
    <p>Running total: <output>{frame.total}</output></p>
  </li>
}

// The real run, shown in the same overview the normal view uses, at its final frame.
function Overview({ run }) {
  const last = run.frames[run.frames.length - 1]
  return <>
    <BestMeetingPointScene run={run} step={last} />
    <p>Result for the current input: <output>{run.result}</output></p>
  </>
}

// Homes of the sample grid, split into their row and column coordinates.
function homeCoords(grid) {
  const rows = []
  const cols = []
  grid.forEach((line, r) => line.forEach((cell, c) => {
    if (cell === 1) {
      rows.push(r)
      cols.push(c)
    }
  }))
  return { rows, cols }
}

function Separable() {
  const { rows, cols } = homeCoords(SAMPLE)
  return <>
    <GridView grid={SAMPLE} label="Sample grid" />
    <ValueStrip label="Row of each home" values={rows} />
    <ValueStrip label="Column of each home" values={cols} />
    <p>The row list only affects the row gaps, and the column list only affects the column gaps.</p>
  </>
}

// Candidate values for one coordinate, with the total gap to every value. The cheapest candidates are the medians.
function MedianTable() {
  const values = [0, 1, 2, 8]
  const candidates = Array.from({ length: 9 }, (_, m) => m)
  const costs = candidates.map(m => values.reduce((sum, v) => sum + Math.abs(v - m), 0))
  const best = Math.min(...costs)
  return <>
    <p>Values: <output>{values.join(', ')}</output></p>
    <div role="table" aria-label="Total gap for each candidate" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0' }}>
      {candidates.map((m, i) => <span key={m} role="cell" style={{ ...CHIP, background: costs[i] === best ? 'var(--primary)' : 'var(--surface)', color: costs[i] === best ? 'var(--on-primary, #fff)' : 'var(--text)', fontWeight: costs[i] === best ? 700 : 400 }}>
        <span>{m}</span><small style={{ fontSize: '0.7em' }}>sum {costs[i]}</small>
      </span>)}
    </div>
    <p>The smallest sum is <output>{best}</output>, reached at the middle candidates.</p>
  </>
}

// Every cell as a candidate meeting point, with its full distance. The minimum is the answer.
function BruteForce() {
  const { rows, cols } = homeCoords(SAMPLE)
  const totals = SAMPLE.map((line, r) => line.map((_, c) => rows.reduce((sum, hr, k) => sum + Math.abs(hr - r) + Math.abs(cols[k] - c), 0)))
  const best = Math.min(...totals.flat())
  return <>
    <table aria-label="Total distance from every cell">
      <tbody>
        {totals.map((line, r) => <tr key={r}>
          {line.map((total, c) => <td key={c} style={{ ...CELL, fontWeight: total === best ? 700 : 400, background: total === best ? 'var(--primary)' : 'var(--surface)', color: total === best ? 'var(--on-primary, #fff)' : 'var(--text)' }}>{total}</td>)}
        </tr>)}
      </tbody>
    </table>
    <p>Every cell gets a total, and the smallest is <output>{best}</output>. The median method reaches the same cell without filling in the whole table.</p>
  </>
}

// The sample grid at the moment the median cell is chosen.
function SampleMedian() {
  const trace = buildTrace(parseInput(JSON.stringify(SAMPLE)))
  const frame = trace.frames.find(f => f.phase === 'median')
  return <>
    <GridView grid={SAMPLE} meet={frame.meet} label="Sample grid with median cell" />
    <ValueStrip label="Sorted rows" values={frame.rows} median />
    <ValueStrip label="Sorted columns" values={frame.cols} median />
    <p>The star is the cell at the median row and median column: <output>{`(${frame.meet[0]}, ${frame.meet[1]})`}</output>.</p>
  </>
}

// A small run for an edge case. Its own grid is traced, so the picture matches its result.
function EdgeExample({ scene }) {
  const example = edgeExamples.find(item => item.sceneId === scene.id)
  if (!example) return null
  const sample = buildTrace(parseInput(example.input))
  const last = sample.frames[sample.frames.length - 1]
  return <section aria-label="Edge example">
    <p><strong>{example.label}</strong></p>
    <GridView grid={sample.input} meet={last.meet} label="Example grid" />
    <p>Result for this example: <output>{sample.result}</output></p>
  </section>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (IMPLEMENTATION_FILTERS[id]) {
    const frames = run.frames.filter(IMPLEMENTATION_FILTERS[id])
    if (!frames.length) return <p>This step does not run for the current input.</p>
    return <ol>{frames.map((frame, index) => <FrameCard key={index} frame={frame} />)}</ol>
  }

  if (id.startsWith('edge-')) return <>
    <p>{SCENE_TEXT[id]}</p>
    <EdgeExample scene={scene} />
  </>

  if (id === 'input-output' || id === 'expected-answer') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Overview run={run} />
  </>

  if (id === 'req-separable') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Separable />
  </>

  if (id === 'intuition-median') return <>
    <p>{SCENE_TEXT[id]}</p>
    <MedianTable />
  </>

  if (id === 'chosen-strategy') return <>
    <p>{SCENE_TEXT[id]}</p>
    <SampleMedian />
  </>

  if (id === 'alt-brute-force') return <>
    <p>{SCENE_TEXT[id]}</p>
    <BruteForce />
  </>

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}
