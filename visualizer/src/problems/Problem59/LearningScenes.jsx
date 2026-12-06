// Scenes for the guided story. Every picture is drawn from frames of the same trace the walkthrough uses.
// Each scene shows the grid state for the frame it narrates: the unfilled rectangle is dashed, the cell
// being written is highlighted, and check frames show the comparison that decides whether a side is filled.
import { buildTrace } from './algorithm.js'

// Scene order and titles for the guided journey. The shared story wiring reads these ids.
export const SCENE_TITLES = {
  'problem-input-output': 'Input and output',
  'problem-spiral-goal': 'Fill in spiral order',
  'intuition-rectangle': 'Track an unfilled rectangle',
  'impl-start': 'Start with a grid of zeros',
  'impl-check': 'Check the rectangle',
  'impl-fill-top': 'Fill the top row',
  'impl-fill-right': 'Fill the right column',
  'impl-check-bottom': 'Fill the bottom row when it exists',
  'impl-check-left': 'Fill the left column when it exists',
  'impl-done': 'Return the matrix',
  'edge-one-cell': 'One cell',
  'edge-even-size': 'Even size',
  'edge-center-cell': 'Odd size and the centre',
  'chosen-strategy': 'Chosen strategy',
}

// Own authored sizes for the edge scenes. They are not copied from any statement.
const EDGE_SIZES = { 'edge-one-cell': 1, 'edge-even-size': 2, 'edge-center-cell': 3 }
const SAMPLE_SIZE = 4

// Which trace phases each implementation scene narrates.
const SCENE_PHASES = {
  'impl-start': ['init'],
  'impl-check': ['check'],
  'impl-fill-top': ['fill_top', 'shrink_top'],
  'impl-fill-right': ['fill_right', 'shrink_right'],
  'impl-check-bottom': ['check_bottom', 'fill_bottom', 'shrink_bottom'],
  'impl-check-left': ['check_left', 'fill_left', 'shrink_left'],
  'impl-done': ['done'],
}

// Narration for each scene. Each beat is these sentences plus the frame's own message, two to four sentences in total.
const SCENE_TEXT = {
  'problem-input-output': 'The input is one integer n from 1 to 20. The output is an n by n matrix holding the numbers 1 to n squared in clockwise spiral order from the top-left corner.',
  'problem-spiral-goal': 'Picture writing 1, 2, 3 and so on while walking the outer edge clockwise. Each time the walk reaches a border or a filled cell, it turns.',
  'intuition-rectangle': 'Only the outer ring is filled at each stage, so the unfilled part is always a rectangle with four boundaries. Each finished side moves one boundary inward.',
  'impl-start': 'Start with an n by n grid of zeros, where zero means not written yet. The boundaries cover the whole grid and the next value is 1.',
  'impl-check': 'The loop runs only while the unfilled rectangle has rows and columns.',
  'impl-fill-top': 'Write values left to right along the top row, then move the top boundary down.',
  'impl-fill-right': 'Write values top to bottom down the right column, then move the right boundary left.',
  'impl-check-bottom': 'A bottom row exists only when the top boundary is still at or above the bottom one.',
  'impl-check-left': 'A left column exists only when the left boundary is still at or left of the right one.',
  'impl-done': 'Every cell is written once and the rectangle is empty, so the loop ends and the matrix is returned.',
  'edge-one-cell': 'With n equal to 1, the single cell gets the value 1 on the first side. The later checks fail, so nothing else is written.',
  'edge-even-size': 'With n equal to 2, the top row and right column take 1, 2 and 3, and the bottom row takes 4. The left column is skipped because no rows are left.',
  'edge-center-cell': 'With n equal to 3, the outer ring takes 1 to 8 and the centre is the only cell left. The top-row step writes it once, and the next checks stop the loop.',
  'chosen-strategy': 'Four boundaries track the unfilled rectangle, so each cell is written exactly once with no search. The work is O(n squared) time and the output takes O(n squared) space.',
}

// Frames for an implementation scene. Falls back to an authored sample when the run never reaches those phases.
function framesFor(scene, run) {
  const phases = SCENE_PHASES[scene.id]
  const own = run?.frames?.filter(frame => phases.includes(frame.phase)) ?? []
  if (own.length) return own
  return buildTrace(SAMPLE_SIZE).frames.filter(frame => phases.includes(frame.phase))
}

// Returns the beats for one scene. Each beat carries the frame whose grid the scene draws.
export function getLearningSteps({ scene, run }) {
  const title = SCENE_TITLES[scene.id] ?? scene.title
  const text = SCENE_TEXT[scene.id]
  if (SCENE_PHASES[scene.id]) {
    return framesFor(scene, run).map(frame => ({ title, narration: `${text} ${frame.message}`, frame }))
  }
  if (!text) return []
  if (EDGE_SIZES[scene.id]) return [{ title, narration: text, frame: buildTrace(EDGE_SIZES[scene.id]).frames.at(-1) }]
  const frame = run?.frames?.at(-1) ?? buildTrace(SAMPLE_SIZE).frames.at(-1)
  return [{ title, narration: text, frame }]
}

const cellStyle = (ring, state) => {
  const base = { display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'monospace', fontSize: 12, borderRadius: 4, border: '1px solid var(--border)' }
  if (state === 'current') return { ...base, background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700, outline: '3px solid var(--primary)', outlineOffset: 1 }
  if (state === 'open') return { ...base, background: 'var(--surface)', color: 'transparent', border: '1px dashed var(--text-muted, #64748b)' }
  return { ...base, background: `color-mix(in srgb, var(--primary) ${10 + ring * 14}%, var(--surface))`, color: 'var(--text)' }
}

// The n by n grid for one frame. The unfilled rectangle is dashed, and the cell written in this frame is highlighted.
function SpiralGrid({ frame }) {
  const n = frame.matrix.length
  const size = n > 12 ? 26 : 34
  return <div className="scene-scroll" style={{ overflow: 'auto', maxWidth: '100%' }}>
    <div role="table" aria-label={`${n} by ${n} grid`} style={{ display: 'grid', gridTemplateColumns: `repeat(${n}, ${size}px)`, gap: 2, width: 'max-content' }}>
      {frame.matrix.map((row, r) => row.map((value, c) => {
        const ring = Math.min(r, c, n - 1 - r, n - 1 - c)
        const inside = r >= frame.top && r <= frame.bottom && c >= frame.left && c <= frame.right
        const current = frame.cell && frame.cell[0] === r && frame.cell[1] === c
        const state = current ? 'current' : (value === 0 && inside ? 'open' : 'written')
        return <div key={`${r}-${c}`} role="cell" style={{ ...cellStyle(ring, state), width: size, height: size }}>
          {value === 0 ? '' : value}
        </div>
      }))}
    </div>
  </div>
}

// The comparison behind a check frame, written out so the decision can be read directly.
function Comparison({ compare }) {
  if (!compare) return null
  return <p aria-label="Comparison">
    {compare.left.label} {compare.left.value} {compare.op} {compare.right.label.toLowerCase()} {compare.right.value}: <output>{compare.verdict}</output>
  </p>
}

// Scene renderer. The beat (when given) names the frame; text-only scenes show the final grid.
export default function LearningScenes({ scene, run, beat }) {
  const frame = beat?.frame ?? (run?.frames?.at(-1)) ?? buildTrace(SAMPLE_SIZE).frames.at(-1)
  const n = frame.matrix.length
  const finished = frame.phase === 'done'
  const rectangleEmpty = frame.top > frame.bottom || frame.left > frame.right
  return <section className="spiral-scene" style={{ display: 'flex', flexDirection: 'column', gap: 10 }} aria-label={SCENE_TITLES[scene.id] ?? scene.title}>
    <p style={{ margin: 0, fontSize: 13 }} aria-live="polite">
      {finished || rectangleEmpty
        ? `The grid is ${n} by ${n} and every cell is written.`
        : <>Unfilled rows {frame.top}–{frame.bottom}, columns {frame.left}–{frame.right} · next value <strong>{frame.num}</strong></>}
    </p>
    <SpiralGrid frame={frame} />
    <Comparison compare={frame.compare} />
    <p style={{ margin: 0, fontSize: 12, color: 'var(--text-muted)' }}>
      Dashed cells are still unfilled inside the rectangle. The highlighted cell is written in this step.
    </p>
  </section>
}
