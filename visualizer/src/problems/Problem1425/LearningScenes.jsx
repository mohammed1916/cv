// Scenes for the guided story. Every picture is drawn from a real trace: the run for the current input, or an authored input.
import { TEXT, IMPLEMENTATION, EDGE_CASES, getLearningSteps } from './learningSteps.js'
import { buildTrace } from './algorithm.js'

export { getLearningSteps }

const tile = { minWidth: 46, padding: '4px 6px', boxSizing: 'border-box', textAlign: 'center', fontFamily: 'monospace', border: '1px solid var(--border)', borderRadius: 8, color: 'var(--text)' }

const sumOf = (nums, indices) => indices.reduce((total, i) => total + nums[i], 0)

// Authored inputs for the text scenes. Each one is a small case written for this guide, not a LeetCode example.
const SAMPLE = {
  inputOutput: { nums: [2, -1, 3, -4, 5], k: 2 },
  goal: { nums: [4, -9, 6, -1, 5], k: 2 },
  windowBest: { nums: [3, -2, 4, -5, 2, 1], k: 2, at: 4 },
  scanPrevious: { nums: [3, -2, 4, -5, 2, 1], k: 2, at: 5 },
  dominated: { nums: [6, 2, 5, -1, 4], k: 2 },
  brute: { nums: [2, -1, 3, -4], k: 2 },
  deque: { nums: [2, -1, 3, -4, 5], k: 2 },
}

// The chosen positions: walk back from the index with the largest dp through the source each extension recorded.
function chainOf(trace) {
  const dp = trace.frames.at(-1).snapshot.dp
  if (!dp.length) return []
  let end = 0
  dp.forEach((value, i) => { if (value > dp[end]) end = i })
  const source = {}
  trace.frames.forEach(frame => { if (frame.phase === 'extend') source[frame.snapshot.current] = frame.from })
  const chain = []
  let at = end
  while (at !== null && at !== undefined) { chain.unshift(at); at = source[at] }
  return chain
}

// One cell per input value: the value, its index, and its dp value when known. Chain cells are filled, window cells are tinted.
function Cells({ nums, dp = [], chain = [], window = [], range = null, current = null, label = 'Input values' }) {
  return <div aria-label={label} style={{ display: 'flex', gap: 6, flexWrap: 'wrap', margin: '8px 0' }}>
    {nums.map((value, i) => {
      const inChain = chain.includes(i)
      const inRange = window.includes(i) || (range !== null && i >= range[0] && i <= range[1])
      return <div key={i} style={{
        ...tile,
        borderWidth: i === current ? 2 : 1,
        borderColor: i === current ? 'var(--primary)' : 'var(--border)',
        background: inChain ? 'var(--primary)' : inRange ? 'var(--surface2)' : 'transparent',
        color: inChain ? '#fff' : value < 0 ? 'var(--danger, #b42318)' : 'var(--text)',
      }}>
        <div>{value}</div>
        <small>#{i}{dp[i] !== undefined ? ` dp ${dp[i]}` : ''}</small>
      </div>
    })}
  </div>
}

// Shows a pick of positions with the gap between consecutive picks, so the k limit can be checked by eye.
function Picks({ nums, picks, k }) {
  return <>
    <Cells nums={nums} chain={picks} label="Picked positions" />
    {picks.slice(1).map((pos, j) => {
      const gap = pos - picks[j]
      return <p key={j}>Gap from index {picks[j]} to {pos} is {gap}, which is {gap <= k ? 'at most' : 'more than'} k = {k}.</p>
    })}
  </>
}

// The subsets brute force tries: each nonempty mask, drawn as the list with unchosen positions dotted.
function SubsetGrid({ nums, k }) {
  const n = nums.length
  const subsets = []
  for (let mask = 1; mask < 1 << n; mask++) {
    const chosen = nums.map((_, i) => i).filter(i => mask & (1 << i))
    const valid = chosen.every((pos, j) => j === 0 || pos - chosen[j - 1] <= k)
    subsets.push({ chosen, valid, total: sumOf(nums, chosen) })
  }
  return <div aria-label="Subsets tried by brute force" style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
    {subsets.map((subset, s) => <div key={s} style={{ ...tile, minWidth: 0, opacity: subset.valid ? 1 : 0.45, background: subset.valid ? 'var(--surface2)' : 'transparent' }}>
      <div>{nums.map((value, i) => subset.chosen.includes(i) ? value : '.').join(' ')}</div>
      <small>{subset.valid ? `sum ${subset.total}` : 'gap too large'}</small>
    </div>)}
  </div>
}

// Segment tree over the dp values: leaves at the bottom, each parent holds the max of its children.
function TreeLevels({ values }) {
  const levels = [values]
  let row = values
  while (row.length > 1) {
    const next = []
    for (let i = 0; i < row.length; i += 2) next.push(i + 1 < row.length ? Math.max(row[i], row[i + 1]) : row[i])
    levels.push(next)
    row = next
  }
  return <div aria-label="Segment tree of dp values" style={{ display: 'flex', flexDirection: 'column', gap: 6, alignItems: 'center', margin: '8px 0' }}>
    {levels.slice().reverse().map((level, depth) => <div key={depth} style={{ display: 'flex', gap: 6 }}>
      {level.map((value, i) => <span key={i} style={{ ...tile, minWidth: 40 }}>{value}</span>)}
    </div>)}
  </div>
}

function EdgeExample({ scene }) {
  const edge = EDGE_CASES[scene.id]
  if (!edge) return null
  const trace = buildTrace(edge.input)
  const chain = chainOf(trace)
  return <section aria-label="Edge example">
    <Cells nums={edge.input.nums} dp={trace.frames.at(-1).snapshot.dp} chain={chain} label="Edge example values" />
    <p>k = {edge.input.k}. Chosen positions {chain.join(', ')} sum to {sumOf(edge.input.nums, chain)}.</p>
    <p>Result for this example: <output>{trace.result}</output></p>
  </section>
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (EDGE_CASES[id]) {
    return <>
      <Text id={id} />
      <EdgeExample scene={scene} />
    </>;
  }
  if (IMPLEMENTATION[id]) {
    const step = beat?.step;
    if (!step) return <p role="status" style={{ color: 'var(--text)' }}>{beat?.narration ?? 'Nothing to show for this step.'}</p>;
    const { nums } = run.input;
    const { dp = [], window: inWindow = [], answer, current = null } = step.snapshot;
    return <>
      <Cells nums={nums} dp={dp} window={inWindow} current={current} label="Implementation state" />
      {typeof step.from === 'number' && <p style={{ color: 'var(--text)' }}>The best earlier sum comes from index {step.from}.</p>}
      <p role="status" style={{ color: 'var(--text)' }}>{step.message}</p>
      <p style={{ color: 'var(--text)' }}>{answer === null ? 'Answer: not yet set.' : `Best answer so far: ${answer}`}</p>
    </>;
  }
  return <>
    <Text id={id} />
    <SceneVisual id={id} />
  </>;
}

function Text({ id }) {
  return <>{TEXT[id].map((sentence, i) => <p key={i} style={{ color: 'var(--text)' }}>{sentence}</p>)}</>
}

// Picture for each text scene, drawn from the authored sample or from a real trace of it.
function SceneVisual({ id }) {
  if (id === 'input-output') {
    const { nums, k } = SAMPLE.inputOutput
    return <section aria-label="Input and output">
      <Cells nums={nums} label="Input list" />
      <p>k = {k}. Output: <output>one number</output></p>
    </section>
  }
  if (id === 'goal') {
    const { nums, k } = SAMPLE.goal
    return <>
      <Picks nums={nums} picks={[0, 2, 4]} k={k} />
      <Picks nums={nums} picks={[0, 3]} k={k} />
    </>
  }
  if (id === 'chain-sums') {
    const { nums, k } = SAMPLE.inputOutput
    const trace = buildTrace({ nums, k })
    return <>
      <Cells nums={nums} dp={trace.frames.at(-1).snapshot.dp} chain={chainOf(trace)} label="Best chain sums" />
      <p>The filled cells are the best chain: its positions are {chainOf(trace).join(', ')}.</p>
    </>
  }
  if (id === 'window-best' || id === 'scan-previous-k') {
    const sample = id === 'window-best' ? SAMPLE.windowBest : SAMPLE.scanPrevious
    const { nums, k, at } = sample
    const trace = buildTrace({ nums, k })
    const frame = trace.frames.find(f => f.phase === 'extend' && f.snapshot.current === at)
    if (!frame) return null
    const range = [at - k, at - 1]
    return <>
      <Cells nums={nums} dp={frame.snapshot.dp} range={range} current={at} label="Previous k positions" />
      <p>For index {at} the earlier positions in reach are {range[0]} to {range[1]}, with dp values {range.map(i => frame.snapshot.dp[i]).join(' and ')}.</p>
      <p>Their largest value, not below 0, is {frame.snapshot.best}, so dp[{at}] = {nums[at]} + {frame.snapshot.best} = {frame.snapshot.dp[at]}.</p>
    </>
  }
  if (id === 'dominated-candidates') {
    const { nums, k } = SAMPLE.dominated
    const trace = buildTrace({ nums, k })
    const frame = trace.frames.find(f => f.phase === 'store' && f.snapshot.popped?.length)
    if (!frame) return null
    const { current, dp, window: kept, popped } = frame.snapshot
    return <>
      <Cells nums={nums} dp={dp} window={kept} current={current} label="Window after the new index" />
      <p>Removed as dominated: {popped.map(i => `index ${i} with dp ${dp[i]}`).join(', ')}. The window now holds {kept.join(', ')}.</p>
    </>
  }
  if (id === 'brute-force') {
    const { nums, k } = SAMPLE.brute
    return <>
      <p>There are {(1 << nums.length) - 1} nonempty subsets of {nums.length} positions. Dotted positions are not chosen.</p>
      <SubsetGrid nums={nums} k={k} />
    </>
  }
  if (id === 'segment-tree') {
    const { nums, k } = SAMPLE.inputOutput
    const trace = buildTrace({ nums, k })
    return <TreeLevels values={trace.frames.at(-1).snapshot.dp} />
  }
  if (id === 'chosen-deque') {
    const { nums, k } = SAMPLE.deque
    const trace = buildTrace({ nums, k })
    const stores = trace.frames.filter(f => f.phase === 'store').slice(0, 5)
    return <ol aria-label="Deque after each index">
      {stores.map((frame, n) => <li key={n} style={{ color: 'var(--text)' }}>
        Index {frame.snapshot.current}: window {frame.snapshot.window.map(i => `${i}:${frame.snapshot.dp[i]}`).join(', ')}
      </li>)}
    </ol>
  }
  return null
}
