// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { buildTrace, parseInput } from './algorithm.js'

const SCENE_TEXT = {
  'input-output': 'The input is a JSON object with a matrix of finite numbers and a number K. The output is the largest sum of any rectangle of whole cells whose sum is at most K. If no rectangle qualifies, the answer is none.',
  'expected-answer': 'A rectangle is chosen by its top and bottom rows and its left and right columns. Its sum counts every cell inside it. The answer is the largest such sum that does not go above K, or none when every rectangle is above K.',
  'req-rectangle': 'Only solid rectangles count. The cells must be next to each other in rows and columns, with no gaps. Each rectangle is named by its top, bottom, left and right edges, so the search has to cover every choice of those four edges.',
  'req-no-larger-than-k': 'The largest rectangle sum overall may be above K, and then it cannot be used. The chosen rectangle must stay at or below K, even if a smaller sum is the best allowed one. Being close to K is not enough, and being above K gives no credit.',
  'req-no-valid-rectangle': 'If every single cell is above K, no rectangle can qualify, so the answer is none. This is a real outcome of the rule, not a sign that the input is wrong.',
  'idea-collapse-columns': 'Fix a left column and a right column. Add the values of those columns row by row, and the strip becomes one number per row. A rectangle in that strip is then a run of consecutive rows, so the problem shrinks to one dimension.',
  'idea-prefix-difference': 'Let the running total be the sum of the rows from the top down to the current row. The sum of rows between an earlier prefix and the running total is running minus that earlier prefix. Maximising that gap under the limit is the job of the search.',
  'idea-sorted-search': 'For the current running total, the best earlier prefix is the smallest one that is at least running minus K. Keeping the earlier prefixes sorted lets binary search find that prefix quickly, instead of checking every one.',
  'impl-start': 'Start with no best rectangle. Nothing has been checked, so the best value is none.',
  'impl-columns': 'Each step fixes the left column, and then extends the right column one at a time. Extending the right column adds its values to every row sum, so the strip always covers the columns from left to right.',
  'impl-rows': 'For each row of the strip, add its sum to the running total and search the sorted prefixes for the smallest one at least running minus K. If one is found, the rectangle between it and the current row is a candidate. The running total is then inserted so later rows can use it.',
  'impl-done': 'Every left and right column pair has been tried, so the best value found is the answer. If it was never set, no rectangle is at most K.',
  'edge-single-cell': 'With one cell, the only rectangle is that cell. If the cell is at most K, it is the answer. The code still runs the same steps, so this case checks the loops at their smallest size.',
  'edge-none-allowed': 'Here the one cell is 9 and K is 4. The only rectangle is above K, so nothing is recorded and the answer is none. The code must return none rather than a number.',
  'edge-invalid-unconstrained': 'In this matrix the best unconstrained sum is 10, but 10 is above K = 4. The search finds 4 instead, which is the largest sum that is allowed.',
  'edge-negative-k': 'When K is negative, every allowed rectangle must have a sum at or below that negative value. The search still uses the same prefix rule, with a negative target.',
  'chosen-strategy': 'The chosen method fixes two columns, collapses the rows, and uses sorted prefixes with binary search. It runs in O(n squared times m log m) time, where the matrix is m by n, and uses O(m) extra space for each column pair.',
  'alt-brute-force': 'The direct method checks every rectangle by summing its cells. That is correct but far too slow for larger matrices. The chosen method reuses the row sums and turns the inner choice into a binary search.',
}

const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'init',
  'impl-columns': frame => frame.phase === 'left' || (frame.phase === 'extend' && frame.activeLine === 7),
  'impl-rows': frame => ['row', 'search', 'update', 'insert'].includes(frame.phase),
  'impl-done': frame => frame.phase === 'done',
}

const IMPLEMENTATION_TEXT = {
  'impl-start': 'Start with the best rectangle set to none.',
  'impl-columns': 'Fix the left column, then add the right column to every row sum.',
  'impl-rows': 'Add a row sum to the running total, search the sorted prefixes, then keep the best and insert the running total.',
  'impl-done': 'Return the best rectangle sum, or none.',
}

const EDGE_INPUTS = {
  'edge-single-cell': '{"matrix":[[3]],"K":3}',
  'edge-none-allowed': '{"matrix":[[9]],"K":4}',
  'edge-invalid-unconstrained': '{"matrix":[[5,-1],[5,-1]],"K":4}',
  'edge-negative-k': '{"matrix":[[-2,-7]],"K":-3}',
}

const EXAMPLE_INPUT = '{"matrix":[[2,-1],[-3,4]],"K":1}'

const traceFor = input => buildTrace(parseInput(input))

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

// Uses the current run when it has the frame, otherwise an authored sample run.
function runWith(run, test, sampleInput) {
  if (run?.frames?.some(test)) return run
  return traceFor(sampleInput)
}

const CELL = {
  base: { minWidth: 34, textAlign: 'center', fontFamily: 'monospace', padding: '6px 4px', borderRadius: 6, border: '1px solid var(--border)' },
  plain: { background: 'var(--surface)', color: 'var(--text)' },
  range: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
  best: { outline: '3px solid #22c55e', fontWeight: 700 },
  row: { background: '#fbbf24', color: '#0f172a', fontWeight: 700 },
}

// A matrix drawn as a grid. Highlights the column range, the current row, and the best rectangle.
function MatrixGrid({ matrix, left = null, right = null, row = null, best = null }) {
  const inRange = c => left !== null && right !== null && c >= left && c <= right
  const inBest = (r, c) => best && r >= best.top && r <= best.bottom && c >= best.left && c <= best.right
  return <div aria-label="Matrix" style={{ display: 'grid', gap: 4, gridTemplateColumns: `repeat(${matrix[0].length}, minmax(0, 1fr))`, maxWidth: 360 }}>
    {matrix.map((cells, r) => cells.map((value, c) => {
      const style = { ...CELL.base, ...CELL.plain }
      if (inRange(c)) Object.assign(style, CELL.range)
      if (row === r && inRange(c)) Object.assign(style, CELL.row)
      if (inBest(r, c)) Object.assign(style, CELL.best)
      return <span key={`${r}-${c}`} style={style}>{value}</span>
    }))}
  </div>
}

function Chips({ label, items, highlight = () => '' }) {
  if (!items?.length) return <small>{label}: none yet</small>
  return <div aria-label={label} style={{ display: 'flex', gap: 4, flexWrap: 'wrap', alignItems: 'center' }}>
    <span>{label}:</span>
    {items.map((item, index) => <span key={index} style={{ fontFamily: 'monospace', padding: '3px 7px', borderRadius: 4, border: '1px solid var(--border)', ...highlight(item, index) }}>{item}</span>)}
  </div>
}

function ResultLine({ run }) {
  return <p>Result for the current input: <output>{run.result === null ? 'none' : run.result}</output></p>
}

function Outcome({ run }) {
  const last = run.frames.at(-1)
  return <>
    <MatrixGrid matrix={run.input.matrix} best={last?.bestRect} />
    <p>K = {run.input.K}.</p>
    <ResultLine run={run} />
  </>
}

// The rectangle the solver found, with its cells highlighted.
function BestRectangle({ run }) {
  const last = run.frames.at(-1)
  return <>
    <MatrixGrid matrix={run.input.matrix} best={last?.bestRect ?? null} />
    <p>{last?.bestRect ? `Highlighted rectangle sum: ${last.bestRect.sum}, which is at most K = ${run.input.K}.` : `No rectangle is at most K = ${run.input.K}.`}</p>
  </>
}

// A fixed column pair, with the row sums for that strip.
function CollapseStrip({ run }) {
  const frame = run.frames.find(f => f.phase === 'extend' && f.activeLine === 7 && f.right > f.left) ?? run.frames.find(f => f.phase === 'extend' && f.activeLine === 7)
  if (!frame) return null
  return <>
    <MatrixGrid matrix={run.input.matrix} left={frame.left} right={frame.right} />
    <Chips label={`Row sums for columns ${frame.left}..${frame.right}`} items={frame.colSums} />
  </>
}

// The running total, the prefix it searches for, and the rectangle between them.
function PrefixGap({ run }) {
  const frame = run.frames.find(f => f.phase === 'update') ?? run.frames.find(f => f.phase === 'search' && f.found !== null)
  if (!frame) return <p>This search does not find a prefix for the current input.</p>
  const gap = frame.running - frame.found
  return <>
    <Chips label="Sorted prefixes" items={frame.prefixes.map(p => p.value)} highlight={(value) => value === frame.found ? { background: '#bbf7d0', borderColor: '#16a34a' } : {}} />
    <p>Running total {frame.running} minus earlier prefix {frame.found} gives the rectangle sum <output>{gap}</output>, which must be at most K = {run.input.K}.</p>
  </>
}

// One search: the target, then the smallest prefix at least that target.
function SortedSearch({ run }) {
  const frame = run.frames.find(f => f.phase === 'search' && f.found !== null && f.prefixes.length > 1) ?? run.frames.find(f => f.phase === 'search')
  if (!frame) return null
  return <>
    <Chips label="Sorted prefixes" items={frame.prefixes.map(p => p.value)} highlight={(value) => value === frame.found ? { background: '#bbf7d0', borderColor: '#16a34a' } : {}} />
    <p>Target = running {frame.running} minus K {run.input.K} = {frame.target}. {frame.found === null ? 'No prefix is at least the target.' : `Smallest prefix at least ${frame.target} is ${frame.found}.`}</p>
  </>
}

function EdgeExample({ sceneId }) {
  const sample = traceFor(EDGE_INPUTS[sceneId])
  return <section aria-label="Edge example">
    <MatrixGrid matrix={sample.input.matrix} best={sample.frames.at(-1)?.bestRect ?? null} />
    <p>K = {sample.input.K}.</p>
    <ResultLine run={sample} />
  </section>
}

// Walks through the frames that match one kind of decision.
function ImplementationSteps({ scene, run }) {
  const frames = run.frames.filter(IMPLEMENTATION_FILTERS[scene.id])
  if (!frames.length) return <p>This step does not run for the current input.</p>
  return <ol>{frames.map((frame, index) => <li key={index}>
    <p>{frame.message}</p>
    {frame.colSums && <Chips label="Row sums" items={frame.colSums} highlight={(_, i) => frame.row === i ? { background: '#fbbf24' } : {}} />}
    {frame.prefixes && <Chips label="Sorted prefixes" items={frame.prefixes.map(p => p.value)} />}
  </li>)}</ol>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (IMPLEMENTATION_FILTERS[id]) return <ImplementationSteps scene={scene} run={run} />

  if (id.startsWith('edge-')) return <>
    <p>{SCENE_TEXT[id]}</p>
    <EdgeExample sceneId={id} />
  </>

  if (id === 'input-output' || id === 'expected-answer') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Outcome run={run} />
  </>

  if (id === 'req-rectangle' || id === 'req-no-larger-than-k') return <>
    <p>{SCENE_TEXT[id]}</p>
    <BestRectangle run={run} />
  </>

  if (id === 'req-no-valid-rectangle') return <>
    <p>{SCENE_TEXT[id]}</p>
    <EdgeExample sceneId="edge-none-allowed" />
  </>

  if (id === 'idea-collapse-columns') {
    const sample = runWith(run, f => f.phase === 'extend' && f.activeLine === 7 && f.right > f.left, EXAMPLE_INPUT)
    return <>
      <p>{SCENE_TEXT[id]}</p>
      <CollapseStrip run={sample} />
    </>
  }

  if (id === 'idea-prefix-difference') {
    const sample = runWith(run, f => f.phase === 'update' || (f.phase === 'search' && f.found !== null), EXAMPLE_INPUT)
    return <>
      <p>{SCENE_TEXT[id]}</p>
      <PrefixGap run={sample} />
    </>
  }

  if (id === 'idea-sorted-search') {
    const sample = runWith(run, f => f.phase === 'search', EXAMPLE_INPUT)
    return <>
      <p>{SCENE_TEXT[id]}</p>
      <SortedSearch run={sample} />
    </>
  }

  if (id === 'chosen-strategy' || id === 'alt-brute-force') return <>
    <p>{SCENE_TEXT[id]}</p>
  </>

  return null
}
