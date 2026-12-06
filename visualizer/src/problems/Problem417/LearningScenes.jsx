// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { buildTrace, parseInput } from './algorithm.js'

const PACIFIC = '#0ea5e9'
const ATLANTIC = '#f97316'
const BOTH = '#7c3aed'
const KEY = (r, c) => `${r},${c}`

// Authored sample grids for the edge scenes. They are our own inputs, not statement examples.
export const edgeExamples = [
  { sceneId: 'edge-single-cell', label: 'One cell borders both oceans', input: '[[5]]' },
  { sceneId: 'edge-flat-grid', label: 'Every height is equal', input: '[[2,2],[2,2]]' },
  { sceneId: 'edge-single-row', label: 'A single row', input: '[[1,3,2]]' },
]

export const SCENES = [
  { id: 'input-output', title: 'Input and output' },
  { id: 'req-two-oceans', title: 'Which cells touch each ocean' },
  { id: 'intuition-reverse-flow', title: 'Flood uphill instead' },
  { id: 'pacific-wave', title: 'Pacific wave' },
  { id: 'atlantic-wave', title: 'Atlantic wave' },
  { id: 'compare-intersect', title: 'Keep cells both waves reached' },
  { id: 'done-answer', title: 'Answer' },
  { id: 'chosen-strategy', title: 'Why two floods' },
  { id: 'alt-per-cell', title: 'Search from every cell' },
  { id: 'edge-single-cell', title: 'Edge: one cell' },
  { id: 'edge-flat-grid', title: 'Edge: equal heights' },
  { id: 'edge-single-row', title: 'Edge: one row' },
]

// The last frame in the run that matches the test, or null.
function lastFrame(run, test) {
  for (let i = run.frames.length - 1; i >= 0; i -= 1) {
    if (test(run.frames[i])) return run.frames[i]
  }
  return null
}

const waveEnd = (run, phase) => lastFrame(run, f => f.phase === phase && f.activeLine === 13)
const firstDecision = (run, phase) => run.frames.find(f => f.phase === phase && f.compare)
const answerOf = run => lastFrame(run, f => f.phase === 'done')?.reach.answer ?? run.answer

// Edge scenes draw their own authored grid. Every other scene draws the current run.
function resolveRun(sceneId, run) {
  const example = edgeExamples.find(item => item.sceneId === sceneId)
  return example ? buildTrace(parseInput(example.input)) : run
}

const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`

const NARRATION = {
  'input-output': run => `The input is a grid of integer heights, here ${plural(run.rows, 'row')} by ${run.cols} columns. The output is every cell from which water can reach both the Pacific and the Atlantic ocean. The answer lists those cells as [row, column] pairs.`,
  'req-two-oceans': run => `The Pacific ocean touches the top row and the left column. The Atlantic ocean touches the bottom row and the right column. A cell only qualifies when it can reach both of these borders.`,
  'intuition-reverse-flow': () => `Water runs downhill, so asking where each cell drains means searching from every cell. Reversing the direction is simpler: start at an ocean border and climb to neighbours that are equal or higher. Every cell reached this way can send water back to that ocean.`,
  'pacific-wave': run => {
    const end = waveEnd(run, 'pacific')
    return `The Pacific wave starts on every top and left border cell. Each popped cell checks its neighbours, and a neighbour joins only when it is at least as high. When the queue empties, the wave has reached ${plural(end.reach.pacific.length, 'cell')}.`
  },
  'atlantic-wave': run => {
    const end = waveEnd(run, 'atlantic')
    return `The Atlantic wave starts on every bottom and right border cell and climbs the same way. It uses the same rule, so a lower neighbour is never added. When the queue empties, the wave has reached ${plural(end.reach.atlantic.length, 'cell')}.`
  },
  'compare-intersect': run => {
    const shared = answerOf(run)
    return `Now both floods are finished. A cell is in the answer only when the Pacific wave and the Atlantic wave both reached it. That leaves ${plural(shared.length, 'cell')}.`
  },
  'done-answer': run => {
    const shared = answerOf(run)
    return shared.length === 0
      ? 'No cell is reached by both waves, so the answer is an empty list.'
      : `The answer is the ${plural(shared.length, 'cell')} reached by both oceans. Each one can drain to the Pacific and to the Atlantic.`
  },
  'chosen-strategy': run => `Each flood visits every cell at most once, and there are two floods. That gives O(m * n) time and space for this ${run.rows} by ${run.cols} grid. Both floods run from borders, so no cell has to be searched on its own.`,
  'alt-per-cell': run => {
    const cells = run.rows * run.cols
    return `Searching from every cell would start ${cells} separate searches for this grid. Each one can revisit many cells that other searches already checked. The result is correct but much slower, which is why the two floods are used instead.`
  },
  'edge-single-cell': run => `With one cell, both oceans touch that same cell, so it is the whole answer. The floods still start and finish normally, and the answer here is ${JSON.stringify(answerOf(run))}.`,
  'edge-flat-grid': run => `When every height is equal, each neighbour is at least as high, so water climbs everywhere. Both floods reach every cell, and the answer lists all ${plural(run.rows * run.cols, 'cell')}.`,
  'edge-single-row': run => `In one row, the top and bottom border are the same row, so the Pacific wave starts on the left end and the Atlantic wave on the right end. The answer is ${JSON.stringify(answerOf(run))}.`,
}

// Grid of heights. Each cell is coloured by the waves that reached it, and the current cell is outlined.
function OceanGrid({ run, pacific = [], atlantic = [], current = null, neighbour = null, label }) {
  const p = new Set(pacific.map(([r, c]) => KEY(r, c)))
  const a = new Set(atlantic.map(([r, c]) => KEY(r, c)))
  return <div role="img" aria-label={label} style={{ display: 'inline-grid', gridTemplateColumns: `repeat(${run.cols}, auto)`, gap: 3, margin: '8px 0' }}>
    {run.heights.flatMap((row, r) => row.map((height, c) => {
      const k = KEY(r, c)
      const both = p.has(k) && a.has(k)
      const background = both ? BOTH : p.has(k) ? PACIFIC : a.has(k) ? ATLANTIC : 'var(--surface)'
      const outline = k === current ? '3px solid var(--text)' : k === neighbour ? '3px dashed var(--text)' : '1px solid var(--border)'
      return <span key={k} style={{
        width: 34, height: 34, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'monospace',
        borderRadius: 6, border: outline, background, color: background === 'var(--surface)' ? 'var(--text)' : '#fff',
        fontWeight: both ? 700 : 400,
      }}>{height}</span>
    }))}
  </div>
}

function Legend() {
  const items = [[PACIFIC, 'Pacific only'], [ATLANTIC, 'Atlantic only'], [BOTH, 'both oceans']]
  return <ul style={{ display: 'flex', gap: 12, listStyle: 'none', padding: 0, margin: '4px 0' }}>
    {items.map(([color, text]) => <li key={text}><span style={{ display: 'inline-block', width: 12, height: 12, borderRadius: 3, background: color, marginRight: 4 }} />{text}</li>)}
  </ul>
}

// Shows the two heights compared in one decision, so the uphill rule can be read off the numbers.
function Decision({ frame }) {
  if (!frame?.compare) return <p>No neighbour is compared in this run.</p>
  const { left, right, op, verdict } = frame.compare
  return <p>
    {left.label} {left.value} against {right.label.toLowerCase()} {right.value}: {left.value} {op} {right.value}. {verdict}
  </p>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id
  const drawn = resolveRun(id, run)
  if (!drawn) return <p>{scene.title}</p>

  const narrate = NARRATION[id]
  const text = narrate ? narrate(drawn) : scene.title
  const pacificEnd = waveEnd(drawn, 'pacific')
  const atlanticEnd = waveEnd(drawn, 'atlantic')
  const answer = answerOf(drawn)

  if (id === 'req-two-oceans') {
    const last = drawn.rows - 1
    const lastCol = drawn.cols - 1
    const pacificBorder = []
    const atlanticBorder = []
    for (let r = 0; r < drawn.rows; r += 1) { pacificBorder.push([r, 0]); atlanticBorder.push([r, lastCol]) }
    for (let c = 0; c < drawn.cols; c += 1) { pacificBorder.push([0, c]); atlanticBorder.push([last, c]) }
    return <>
      <p>{text}</p>
      <OceanGrid run={drawn} pacific={pacificBorder} atlantic={atlanticBorder} label="Border cells of each ocean" />
      <Legend />
    </>
  }

  if (id === 'intuition-reverse-flow') {
    return <>
      <p>{text}</p>
      <Decision frame={firstDecision(drawn, 'pacific')} />
    </>
  }

  if (id === 'pacific-wave') {
    return <>
      <p>{text}</p>
      <OceanGrid run={drawn} pacific={pacificEnd.reach.pacific} label="Cells reached by the Pacific wave" />
      <Decision frame={firstDecision(drawn, 'pacific')} />
    </>
  }

  if (id === 'atlantic-wave') {
    return <>
      <p>{text}</p>
      <OceanGrid run={drawn} atlantic={atlanticEnd.reach.atlantic} label="Cells reached by the Atlantic wave" />
      <Decision frame={firstDecision(drawn, 'atlantic')} />
    </>
  }

  if (id === 'compare-intersect' || id === 'done-answer' || id === 'chosen-strategy' || id === 'alt-per-cell' || id.startsWith('edge-')) {
    return <>
      <p>{text}</p>
      <OceanGrid run={drawn} pacific={pacificEnd.reach.pacific} atlantic={atlanticEnd.reach.atlantic} label="Cells reached by each ocean" />
      <Legend />
      <p>Answer: <output>{answer.length === 0 ? 'empty list' : answer.map(([r, c]) => `[${r}, ${c}]`).join(', ')}</output></p>
    </>
  }

  return <p>{text}</p>
}

// Frames for one scene. Edge scenes use their authored grid, so the narration matches the picture.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const drawn = resolveRun(scene.id, run)
  const narrate = NARRATION[scene.id]
  if (!drawn || !narrate) return []
  return [{ title: scene.title, narration: narrate(drawn) }]
}
