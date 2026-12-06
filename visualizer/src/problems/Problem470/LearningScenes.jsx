// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { buildTrace, parseInput, VISUAL_SAMPLES } from './algorithm.js'

const SCENE_TEXT = {
  'input-output': 'The input is one number n, the count of rand10 values to produce. The output is a list of n values, each an integer from 1 to 10. Every value must be equally likely.',
  'req-uniform': 'A correct rand10 gives each value 1 to 10 the same chance, so over many samples each bar should be about the same height. A method that favours some values is wrong even if every output is in range.',
  'req-only-rand7': 'The only randomness available is rand7, which returns 1 to 7 evenly. One call cannot give ten equal outcomes, because 7 does not split into 10 equal groups. Two calls give 49 equal pairs, which is a better starting point.',
  'idea-pairs': 'Two rand7 calls make a row and a column of a 7 by 7 grid. Each of the 49 cells is equally likely, and the cell index runs from 1 to 49 in reading order. This index is the single number the rest of the method uses.',
  'idea-forty-split': 'Keep indices 1 to 40. They split into 10 groups of 4, and group k is the indices whose value is k. Each value therefore has exactly four cells, so the kept outcomes are equally likely.',
  'idea-why-reject': 'Indices 41 to 49 do not fit the 10 equal groups, and keeping them would favour some values. Redrawing those 9 cells keeps the uniform split intact. The redraw only costs time, not accuracy.',
  'impl-draw': 'Each attempt calls rand7 twice, first for the row and then for the column. The two values come from the same source and are independent of earlier attempts.',
  'impl-combine': 'The row and column are joined into one index with (row - 1) × 7 + column. The index is compared with 40 to decide whether this attempt is kept.',
  'impl-accept': 'The index is at most 40, so the loop returns. The value is ((index - 1) mod 10) + 1, which lies between 1 and 10 and is one of the four cells for that value.',
  'impl-reject': 'The index is above 40, so this attempt is discarded and the loop draws again. Nothing from the rejected attempt is kept, which is what keeps the output uniform.',
  'impl-done': 'All n samples have been accepted, so the function has returned n values. Each one came from a complete accepted attempt.',
  'edge-single-sample': 'With n equal to 1 there is one sample and it may still need several attempts. The loop stops after the first accepted attempt, and the tally shows that single value.',
  'edge-visual-limit': 'Large n is still drawn in full, but only the first few samples have frames for the picture. The note at the end says how many samples are shown, so the story stays readable.',
  'chosen-strategy': 'Each attempt costs two rand7 calls and succeeds with probability 40 out of 49. The expected number of attempts is 49 divided by 40, so about 2.45 rand7 calls per sample. Space is constant per sample.',
}

const IMPLEMENTATION_TEXT = {
  'impl-draw': 'Draw the row and column from rand7.',
  'impl-combine': 'Combine them into one index and compare it with 40.',
  'impl-accept': 'Accept the index and return its value.',
  'impl-reject': 'Reject the index and draw again.',
  'impl-done': 'Return the n accepted samples.',
}

const PHASE_OF_IMPL = {
  'impl-draw': 'draw',
  'impl-combine': 'combine',
  'impl-accept': 'accept',
  'impl-reject': 'reject',
  'impl-done': 'done',
}

const CELL_COLORS = ['#fde68a', '#fcd34d', '#bbf7d0', '#86efac', '#a5f3fc', '#7dd3fc', '#c4b5fd', '#f0abfc', '#fda4af', '#fdba74']

const valueOf = idx => ((idx - 1) % 10) + 1

// The scene list is owned by this file, so it does not depend on a separate story guide.
export const SCENE_IDS = Object.keys(SCENE_TEXT).concat(Object.keys(IMPLEMENTATION_TEXT))

const trace = (n = 3) => buildTrace(parseInput(String(n)))

// 7 by 7 grid of the 49 rand7 pairs. Accepted cells are coloured by their value, rejected ones are marked x.
function PairGrid({ row, col, showValues }) {
  return <figure aria-label="Pair grid" style={{ margin: '8px 0' }}>
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, minmax(0, 1fr))', gap: 4 }}>
      {Array.from({ length: 49 }, (_, cell) => {
        const r = Math.floor(cell / 7) + 1
        const c = (cell % 7) + 1
        const idx = (r - 1) * 7 + c
        const accepted = idx <= 40
        const current = r === row && c === col
        return <span key={cell} style={{
          display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '4px 2px', borderRadius: 4,
          fontFamily: 'monospace', fontSize: 12, fontWeight: 700,
          border: current ? '3px solid #dc2626' : '1px solid var(--border)',
          background: accepted && showValues ? CELL_COLORS[valueOf(idx) - 1] : 'var(--surface)',
          color: accepted ? 'var(--text)' : 'var(--text-muted)',
        }}>
          <small style={{ fontSize: 9, fontWeight: 400 }}>{idx}</small>
          {accepted ? (showValues ? valueOf(idx) : 'ok') : 'x'}
        </span>
      })}
    </div>
    <figcaption style={{ fontSize: 12 }}>Index = (row - 1) × 7 + column. Indices 1 to 40 are kept; x marks the 9 redrawn cells.</figcaption>
  </figure>
}

// Ten bars: how many accepted outputs so far have each value.
function Tally({ tally }) {
  const counts = tally ?? new Array(10).fill(0)
  const max = Math.max(1, ...counts)
  return <div aria-label="Tally of outputs" style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
    {counts.map((count, i) => <div key={i} style={{ display: 'grid', gridTemplateColumns: '24px 1fr 28px', gap: 6, alignItems: 'center', fontSize: 12 }}>
      <span>{i + 1}</span>
      <div style={{ height: 10, borderRadius: 4, background: 'var(--surface2)', overflow: 'hidden' }}>
        <div style={{ height: '100%', width: `${(count / max) * 100}%`, background: 'var(--primary)' }} />
      </div>
      <b>{count}</b>
    </div>)}
  </div>
}

function Outputs({ outputs }) {
  if (!outputs?.length) return <p><em>no samples yet</em></p>
  return <p aria-label="Outputs">Outputs: <output>{outputs.join(', ')}</output></p>
}

// Frames of one phase, used by the implementation scenes.
const framesFor = (run, phase) => run.frames.filter(frame => frame.phase === phase)

// Picks the first frame of a phase from the run, or a fallback from a small authored run.
function pickFrame(run, phase) {
  const own = framesFor(run, phase)[0]
  if (own) return own
  return trace(3).frames.find(frame => frame.phase === phase)
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const id = scene?.id
  const phase = PHASE_OF_IMPL[id]
  if (phase) {
    return framesFor(run, phase).map(frame => ({
      title: scene.title,
      narration: `${IMPLEMENTATION_TEXT[id]} ${frame.message}`,
      frame,
    }))
  }
  const text = SCENE_TEXT[id]
  return text ? [{ title: scene.title, narration: text }] : []
}

export default function LearningScenes({ scene, run }) {
  const id = scene?.id
  const text = SCENE_TEXT[id]

  if (PHASE_OF_IMPL[id]) {
    const frames = framesFor(run, PHASE_OF_IMPL[id])
    if (!frames.length) return <p>This step does not run for the current input.</p>
    return <ol>{frames.map((frame, index) => <li key={index}>
      <p>{frame.message}</p>
      {frame.row !== null && <PairGrid row={frame.row} col={frame.col} showValues={frame.value !== null} />}
      {frame.compare && <p>{frame.compare.left.label} {frame.compare.left.value} {frame.compare.op} {frame.compare.right.label.toLowerCase()} {frame.compare.right.value}: {frame.compare.verdict}</p>}
      <Tally tally={frame.tally} />
    </li>)}</ol>
  }

  if (id === 'input-output') {
    return <>
      <p>{text}</p>
      <Outputs outputs={run.result} />
      <Tally tally={run.frames.at(-1)?.tally} />
    </>
  }

  if (id === 'req-uniform') {
    return <>
      <p>{text}</p>
      <Tally tally={run.frames.at(-1)?.tally} />
    </>
  }

  if (id === 'req-only-rand7') {
    const draws = (run.draws ?? []).slice(0, 8)
    return <>
      <p>{text}</p>
      <p aria-label="rand7 draws">First rand7 values in this run: <output>{draws.join(', ')}</output></p>
    </>
  }

  if (id === 'idea-pairs') {
    return <>
      <p>{text}</p>
      <PairGrid row={null} col={null} showValues={false} />
    </>
  }

  if (id === 'idea-forty-split' || id === 'chosen-strategy') {
    return <>
      <p>{text}</p>
      <PairGrid row={null} col={null} showValues />
    </>
  }

  if (id === 'idea-why-reject') {
    const frame = pickFrame(run, 'reject')
    return <>
      <p>{text}</p>
      <PairGrid row={frame?.row ?? null} col={frame?.col ?? null} showValues />
      <p>The cells marked x are indices 41 to 49. They are the 9 redrawn outcomes.</p>
    </>
  }

  if (id === 'edge-single-sample') {
    const single = buildTrace(parseInput('1'))
    return <>
      <p>{text}</p>
      <Outputs outputs={single.result} />
      <Tally tally={single.frames.at(-1)?.tally} />
    </>
  }

  if (id === 'edge-visual-limit') {
    const big = buildTrace(parseInput(String(VISUAL_SAMPLES + 1)))
    return <>
      <p>{text}</p>
      <p>{big.frames.at(-1).message}</p>
    </>
  }

  return <p>{text ?? scene?.title}</p>
}
