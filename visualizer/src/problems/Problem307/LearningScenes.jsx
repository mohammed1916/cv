// Scenes for the guided story. Every picture is drawn from frames of the same run the walkthrough uses.
// The Fenwick tree is shown as cells, each labelled with the original indices it covers, so the
// climb (add) and the prefix walk (sum) can be followed by eye.

export const SCENE_TEXT = {
  'input-output': 'The input is a list of integers plus a list of operations. An update replaces one value. A sumRange asks for the total of a contiguous slice. Answers are returned in the order the operations appear.',
  'expected-answer': 'Each sumRange operation produces one number: the total of the current values from left to right, inclusive. Updates produce no answer of their own, but they change what later queries see.',
  'tree-cover': 'Cell p of the Fenwick tree stores the sum of a block of original values that ends at position p. The block length is the lowest set bit of p, so cell 4 covers four values and cell 6 covers two.',
  'build-insert': 'Building the tree inserts one value at a time. Each insert adds the value to every cell whose block contains that position. This takes O(log n) cells per value.',
  'update-delta': 'An update does not add the new value. It computes the difference between the new value and the old one, then sends only that difference into the tree.',
  'update-climb': 'The delta climbs the tree: from position p we add the delta to cell p, then move to p + lowest set bit of p. Every cell whose block contains the changed position is touched exactly once.',
  'query-prefix': 'A prefix sum walks down the tree: add cell p, then drop p by its lowest set bit. Each step covers a disjoint block, so the blocks together make up the prefix.',
  'query-answer': 'A range sum is the prefix through right minus the prefix through left minus one. Subtracting removes everything before left, and the difference is the answer for the range.',
  done: 'Every operation has been answered. The tree was never rebuilt, so each update and each query cost O(log n) cells.',
}

const CELL = {
  base: { minWidth: 46, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6, border: '1px solid var(--border)', display: 'inline-flex', flexDirection: 'column', alignItems: 'center', gap: 2 },
  plain: { background: 'var(--surface)', color: 'var(--text)' },
  tree: { background: 'var(--surface)', color: 'var(--text)' },
  active: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
  visited: { background: 'var(--surface)', color: 'var(--text)', outline: '2px solid var(--primary)' },
  covered: { background: 'var(--surface)', color: 'var(--text)', opacity: 0.55 },
}

const lowbit = p => p & -p

// Original indices covered by tree cell p (0-based, inclusive).
export function coverage(p) {
  const low = p - lowbit(p) + 1
  return low === p ? [p - 1, p - 1] : [low - 1, p - 1]
}

const coverText = p => {
  const [from, to] = coverage(p)
  return from === to ? `[${from}]` : `[${from}..${to}]`
}

// Shows the current values with the active index highlighted.
function ValueRow({ label, values, activeIndex, changedIndex }) {
  return <div aria-label={label} style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0' }}>
    {values.map((value, index) => {
      const hot = index === activeIndex || index === changedIndex
      return <span key={index} style={{ ...CELL.base, ...(hot ? CELL.active : CELL.plain) }}>
        <small style={{ fontSize: '0.7em' }}>{index}</small>
        <b>{value}</b>
      </span>
    })}
  </div>
}

// Shows every tree cell with the original indices it covers. The active cell is solid,
// cells touched earlier in the same walk are outlined, and cells that do not cover the active position are dimmed.
function TreeRow({ frame, visited = [], dimOutside = null }) {
  const cells = frame.tree.slice(1)
  return <div aria-label="Fenwick tree" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0' }}>
    {cells.map((value, index) => {
      const p = index + 1
      const active = frame.activeTree === p
      const seen = visited.includes(p)
      const outside = dimOutside !== null && dimOutside !== undefined
        && (dimOutside < coverage(p)[0] || dimOutside > coverage(p)[1])
      const style = active ? CELL.active : seen ? CELL.visited : outside ? CELL.covered : CELL.tree
      return <span key={p} style={{ ...CELL.base, ...style }}>
        <small style={{ fontSize: '0.7em' }}>p={p}</small>
        <b>{value}</b>
        <em style={{ fontStyle: 'normal', fontSize: '0.7em' }}>{coverText(p)}</em>
      </span>
    })}
  </div>
}

function TreeCover({ run }) {
  const frame = run.frames.find(f => f.phase === 'init') ?? run.frames[0]
  const n = frame.values.length
  return <>
    <ValueRow label="Example values" values={frame.values} />
    <TreeRow frame={{ ...frame, tree: Array(n + 1).fill(0), activeTree: null }} />
    <p>Each tree cell shows the original indices it covers. Cell p covers lowbit(p) values, ending at position p.</p>
  </>
}

function DeltaView({ frame }) {
  const c = frame.compare
  if (!c) return null
  return <p>New value <output>{c.left.value}</output>, old value <output>{c.right.value}</output>, so the tree receives the change <output>{c.left.value - c.right.value}</output>.</p>
}

// The scene the walkthrough shows. Each beat from getLearningSteps carries the frame it draws.
export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id
  const frame = beat?.frame ?? null

  if (id === 'tree-cover') return <>
    <p>{SCENE_TEXT[id]}</p>
    <TreeCover run={run} />
  </>

  if (id === 'input-output' || id === 'expected-answer' || id === 'done') return <>
    <p>{SCENE_TEXT[id]}</p>
    {frame && <>
      <ValueRow label="Values" values={frame.values} />
      <TreeRow frame={frame} />
    </>}
    <p>Answers so far: <output>{JSON.stringify(run.result)}</output></p>
  </>

  if (id === 'build-insert') return <>
    <p>{SCENE_TEXT[id]}</p>
    {frame ? <>
      <p>{frame.message}</p>
      <ValueRow label="Values" values={frame.values} activeIndex={frame.activeIndex} />
      <TreeRow frame={frame} dimOutside={frame.activeIndex} />
    </> : <p>No insert happens here.</p>}
  </>

  if (id === 'update-delta') return <>
    <p>{SCENE_TEXT[id]}</p>
    {frame && <>
      <p>{frame.message}</p>
      <DeltaView frame={frame} />
      <ValueRow label="Values" values={frame.values} activeIndex={frame.activeIndex} />
    </>}
  </>

  if (id === 'update-climb') return <>
    <p>{SCENE_TEXT[id]}</p>
    {frame ? <>
      <p>{frame.message}</p>
      <TreeRow frame={frame} dimOutside={frame.activeIndex} />
    </> : <p>No update happens for the current input.</p>}
  </>

  if (id === 'query-prefix') return <>
    <p>{SCENE_TEXT[id]}</p>
    {frame ? <>
      <p>{frame.message}</p>
      <TreeRow frame={frame} />
      <p>Running total: <output>{frame.total}</output></p>
    </> : <p>No prefix walk happens for the current input.</p>}
  </>

  if (id === 'query-answer') return <>
    <p>{SCENE_TEXT[id]}</p>
    {frame ? <>
      <p>{frame.message}</p>
      <p>Answer: <output>{frame.result}</output></p>
    </> : <p>No query happens for the current input.</p>}
  </>

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}

// Each beat carries its frame, so the scene draws exactly the state the code line produced.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const pick = test => run.frames.filter(test).map(frame => ({ title: scene.title, narration: frame.why ?? frame.message, frame }))
  const text = SCENE_TEXT[scene.id]
  switch (scene.id) {
    case 'tree-cover':
      return [{ title: scene.title, narration: text }]
    case 'input-output':
    case 'expected-answer': {
      const last = run.frames.at(-1)
      return [{ title: scene.title, narration: text, frame: last }]
    }
    case 'build-insert':
      return pick(f => f.opIndex === null && f.phase === 'build')
    case 'update-delta':
      return pick(f => f.phase === 'update')
    case 'update-climb':
      return pick(f => f.phase === 'climb' && f.opIndex !== null)
    case 'query-prefix':
      return pick(f => f.phase === 'prefix')
    case 'query-answer':
      return pick(f => f.phase === 'query')
    case 'done': {
      const last = run.frames.at(-1)
      return [{ title: scene.title, narration: text, frame: last }]
    }
    default:
      return text ? [{ title: scene.title, narration: text }] : []
  }
}
