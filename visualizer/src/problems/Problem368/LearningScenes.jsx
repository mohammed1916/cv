// Guided-learning scenes for Problem 368. Every picture is drawn from one frame of the same run.
// Scene ids are local to this file; a story stage that lists these ids gets these steps.

const SCENE_TEXT = {
  'input-output': 'The input is a list of distinct positive integers. The output is the largest group of them in which each number divides the next one in ascending order. Any single number is already a valid group.',
  'sort-first': 'Sorting puts every number after the numbers that could divide it. After this, a chain can only grow to the right, so the search only has to look backwards.',
  'start-dp': 'Every number starts as a chain of length 1 with no parent. The dp row records the best chain length ending at each position, and the parent row records where that chain came from.',
  'choose-end': 'Now each number, in turn, is treated as the last number of a chain. Its chain is built from the best chain among the smaller numbers that divide it.',
  'test-divisor': 'For the chosen end, every smaller number is tested. The earlier number can be the step before the chosen end only if the chosen end is divisible by it, and the chain through it must be longer than the current one.',
  'extend-chain': 'The test passed and the chain is longer, so the chosen end takes the longer chain. Its dp value and parent are updated together, so the parent link always points at a valid chain.',
  'best-end': 'After every end has been checked, the longest chain is the one with the largest dp value. Its end is the place where the walk back starts.',
  'walk-parents': 'Following parent links from that end collects the chain from the largest value down to the smallest. Each step back is another number in the chain, until a parent of -1 is reached.',
  'result': 'The collected values are reversed into ascending order. Every consecutive pair in the answer divides, and no other group of distinct numbers from the input is longer.',
}

// Scene id -> trace phase whose frames the scene shows, one beat per frame.
const PHASE_FOR_SCENE = {
  'sort-first': 'sort',
  'start-dp': 'setup',
  'choose-end': 'outer',
  'test-divisor': 'compare',
  'extend-chain': 'update',
  'best-end': 'best',
  'walk-parents': 'collect',
  result: 'done',
}

const CELL = {
  base: { minWidth: 48, padding: '6px 8px', borderRadius: 8, border: '1px solid var(--border)', textAlign: 'center', fontFamily: 'monospace', display: 'inline-flex', flexDirection: 'column', alignItems: 'center', gap: 2 },
  plain: { background: 'var(--surface)', color: 'var(--text)' },
  end: { background: '#fbbf24', color: '#111827', fontWeight: 700 },
  partner: { background: '#38bdf8', color: '#111827', fontWeight: 700 },
  chain: { background: '#10b981', color: '#111827', fontWeight: 700 },
}

// The sorted row, with dp and parent under each value. Only the frame decides the colours.
function SortedRow({ frame }) {
  const sorted = frame.sorted ?? []
  const hasDp = sorted.length > 0 && frame.dp?.length === sorted.length
  const hasParent = sorted.length > 0 && frame.parent?.length === sorted.length
  const chain = new Set(frame.chain ?? [])
  if (!sorted.length) return <p><em>There are no numbers, so there is nothing to arrange.</em></p>
  return <div aria-label="Sorted numbers with dp and parent" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'flex-end', margin: '8px 0' }}>
    {sorted.map((value, index) => {
      let state = 'plain'
      if (chain.has(index)) state = 'chain'
      if (frame.j === index) state = 'partner'
      if (frame.i === index) state = 'end'
      return <div key={index} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
        <span style={{ ...CELL.base, ...CELL[state] }}>{value}</span>
        <small>index {index}</small>
        {hasDp && <small>dp {frame.dp[index]}</small>}
        {hasParent && <small>parent {frame.parent[index] >= 0 ? frame.parent[index] : '-1'}</small>}
      </div>
    })}
  </div>
}

// The one comparison of this frame, shown as a divisibility sum.
function PairCheck({ frame }) {
  const sorted = frame.sorted ?? []
  if (frame.i === null || frame.j === null || frame.i === undefined || frame.j === undefined) return null
  const big = sorted[frame.i]
  const small = sorted[frame.j]
  const remainder = big % small
  return <p aria-label="Divisibility check">
    {big} mod {small} = <output>{remainder}</output>
    {frame.divisible ? ', so the chain can step from ' + small + ' to ' + big + '.' : ', so this pair cannot be linked.'}
  </p>
}

function ChainLine({ frame }) {
  const sorted = frame.sorted ?? []
  const values = (frame.chain ?? []).map(index => sorted[index])
  if (!values.length) return null
  return <p><strong>Chain so far:</strong> <output>{values.join(' → ')}</output></p>
}

// Shows the whole input for the first scene so the reader can compare it with the sorted version later.
function InputOutput({ run }) {
  const input = run?.input ?? []
  const result = run?.result ?? []
  return <>
    <p>Input: <output>[{input.join(', ')}]</output></p>
    <p>Largest divisible subset: <output>[{result.join(', ')}]</output></p>
  </>
}

// Returns one beat per frame of the phase this scene shows. Each beat carries its frame for the picture.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const text = SCENE_TEXT[scene.id]
  const phase = PHASE_FOR_SCENE[scene.id]
  if (!phase) return text ? [{ title: scene.title, narration: text }] : []
  const frames = run.frames.filter(frame => frame.phase === phase || (phase === 'done' && frame.phase === 'empty'))
  return frames.map(frame => ({ title: scene.title, narration: `${text} ${frame.message}`, frame }))
}

export default function LearningScenes({ scene, run, beat }) {
  const id = scene.id
  const frame = beat?.frame

  if (id === 'input-output') return <>
    <p>{SCENE_TEXT[id]}</p>
    <InputOutput run={run} />
  </>

  if (!frame) return <p>{SCENE_TEXT[id] ?? scene.title}</p>

  if (id === 'test-divisor' || id === 'extend-chain') return <>
    <SortedRow frame={frame} />
    <PairCheck frame={frame} />
    <p>{frame.message}</p>
  </>

  if (id === 'walk-parents' || id === 'result') return <>
    <SortedRow frame={frame} />
    <ChainLine frame={frame} />
    <p>{frame.message}</p>
  </>

  return <>
    <SortedRow frame={frame} />
    <p>{frame.message}</p>
  </>
}
