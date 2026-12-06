// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { buildTrace, parseInput } from './algorithm.js'

const range = (from, to) => Array.from({ length: Math.max(0, to - from) }, (_, k) => from + k)

const CELL = {
  base: { minWidth: 34, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6, border: '1px solid var(--border)', display: 'inline-flex', flexDirection: 'column', alignItems: 'center' },
  outside: { background: 'var(--surface)', color: 'var(--text)', opacity: 0.4 },
  interval: { background: 'var(--surface)', color: 'var(--text)' },
  mid: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
  done: { background: 'var(--surface)', color: 'var(--text)', fontWeight: 700 },
}

// The sorted values as cells. Indices in [lo, hi) form the current interval; the midpoint is highlighted.
function IntervalStrip({ values, lo, hi, mid }) {
  return <div aria-label={`Interval from ${lo} to ${hi}`} style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0' }}>
    {values.map((value, i) => {
      const inside = i >= lo && i < hi
      const state = i === mid ? 'mid' : inside ? 'interval' : 'outside'
      return <span key={i} style={{ ...CELL.base, ...CELL[state] }}>
        <span>{value}</span>
        <small style={{ fontSize: '0.7em' }}>{i === mid ? 'mid' : `#${i}`}</small>
      </span>
    })}
  </div>
}

// The tree as far as it has been built at this frame. A node's left child has the smaller index.
function TreeSoFar({ story, upto }) {
  const built = story.nodes.filter(node => node.createdAt <= upto)
  const childrenOf = parent => built.filter(node => node.parent === parent)
  const render = node => {
    const kids = childrenOf(node.id)
    const left = kids.find(kid => kid.id < node.id)
    const right = kids.find(kid => kid.id > node.id)
    return <li key={node.id}>
      <span style={{ ...CELL.base, ...(node.parent === null ? CELL.mid : CELL.interval), flexDirection: 'row', gap: 4 }}>
        {node.val}
      </span>
      {(left || right) && <ul>
        {left && render(left)}
        {right && render(right)}
      </ul>}
    </li>
  }
  const roots = built.filter(node => node.parent === null)
  if (!roots.length) return <p><em>No node has been created yet.</em></p>
  return <ul aria-label="Tree so far">{roots.map(render)}</ul>
}

// Shows the rule in the code: the midpoint of [lo, hi) is lo + floor((hi - lo - 1) / 2).
function MidpointFormula({ lo, hi, mid }) {
  const size = hi - lo
  return <p>
    The interval [{lo}, {hi}) has {size} value{size === 1 ? '' : 's'}, so mid = {lo} + floor(({size} - 1) / 2) = <output>{mid}</output>.
  </p>
}

// Every created node with its value, in creation order. The root is created first.
function CreatedNodes({ story }) {
  return <ol>
    {story.nodes.map(node => <li key={node.id}>
      Index {node.id} holds {node.val}, created at step {node.createdAt + 1}
      {node.parent === null ? ' as the root' : `, as a child of index ${node.parent}`}.
    </li>)}
  </ol>
}

// The left and right counts at the midpoint, shown as a balance check.
function BalanceCheck({ run, frame }) {
  const lo = frame.lo
  const hi = frame.hi
  const mid = frame.mid
  const left = mid - lo
  const right = hi - mid - 1
  return <>
    <IntervalStrip values={run.input} lo={lo} hi={hi} mid={mid} />
    <p>Left side: {left} value{left === 1 ? '' : 's'}. Right side: {right} value{right === 1 ? '' : 's'}. The difference is {Math.abs(left - right)}, which is at most 1, so each subtree differs in height by at most one.</p>
  </>
}

// The first frame in the run that matches the test, or a fallback run if the input never reaches it.
function pickFrame(run, test, fallbackInput) {
  const own = run.frames.find(test)
  if (own) return { run, frame: own }
  const sample = traceFor(fallbackInput)
  return { run: sample, frame: sample.frames.find(test) }
}

export function traceFor(input) {
  return buildTrace(parseInput(input))
}

const FRAME_FILTERS = {
  'impl-setup': frame => frame.phase === 'init',
  'impl-midpoint': frame => frame.phase === 'compare',
  'impl-create': frame => frame.phase === 'update',
  'impl-left': frame => frame.phase === 'visit' && frame.side === 'left',
  'impl-right': frame => frame.phase === 'visit' && frame.side === 'right',
  'impl-empty': frame => frame.phase === 'return' && frame.lo === frame.hi,
  'impl-backtrack': frame => frame.phase === 'return' && frame.lo < frame.hi,
  'impl-done': frame => frame.phase === 'done',
}

const IMPLEMENTATION_TEXT = {
  'impl-setup': 'Start with the whole array as the interval [0, n), so no copy of the values is made.',
  'impl-midpoint': 'Compute mid = lo + floor((hi - lo - 1) / 2) for the current interval.',
  'impl-create': 'Create a node that holds the value at mid, and attach it to its parent when it has one.',
  'impl-left': 'Recurse on the left interval [lo, mid), which holds the values smaller than the node.',
  'impl-right': 'Recurse on the right interval [mid + 1, hi), which holds the values larger than the node.',
  'impl-empty': 'The check lo >= hi is true, so the function returns an empty subtree.',
  'impl-backtrack': 'Both children are attached, so the finished subtree goes back to its parent.',
  'impl-done': 'The top call has returned, so the root is the finished tree.',
}

const SCENE_TEXT = {
  'input-output': 'The input is a strictly increasing array of 1 to 15 integers. The output is a height-balanced binary search tree built from those values, written in level order with nulls for missing children.',
  'expected-answer': 'The answer is a tree where every value is larger than all values in its left subtree and smaller than all values in its right subtree. A balanced tree means no node has subtrees whose heights differ by more than one.',
  'req-interval': 'Each recursive call works on a half-open interval [lo, hi), where lo is included and hi is not. An interval with lo equal to hi holds no values, and that is the base case.',
  'req-balance': 'Choosing the middle value as the root splits the rest of the values almost evenly. Because the array is sorted, the left side and the right side are simply the values before and after the middle.',
  'intuition-midpoint': 'The midpoint is the root of the current interval. Taking the middle keeps the two sides close in size, and this is what keeps the tree balanced.',
  'intuition-recurse': 'Each side repeats the same split on a smaller interval. Once an interval is empty, the recursion has nothing left to attach.',
  'chosen-strategy': 'The solution uses one recursive split per value, with a depth of about log n. Each value becomes exactly one node, so the time is O(n) and the extra depth is O(log n).',
  'edge-single': 'With one value, the interval [0, 1) has a single midpoint. That value becomes the root and both children are empty.',
  'edge-even-count': 'With an even number of values, the midpoint uses the lower middle. For four values, index 1 becomes the root, which leaves one value on the left and two on the right.',
  'alt-by-value': 'Searching for the middle value by repeated insertion would also work, but inserting each value costs more time. The midpoint split builds the same tree directly from the sorted order.',
}

export const LEARNING_SCENE_IDS = [...Object.keys(SCENE_TEXT), ...Object.keys(FRAME_FILTERS)]

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = FRAME_FILTERS[scene.id]
  if (filter) {
    const frames = run.frames.filter(filter)
    return frames.map(frame => ({ title: scene.title, narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.message}`, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (FRAME_FILTERS[id]) {
    const frames = run.frames.filter(FRAME_FILTERS[id])
    if (!frames.length) return <p>This step does not run for the current input.</p>
    return <ol>{frames.map((frame, index) => <li key={index}>
      <p>{frame.message}</p>
      <IntervalStrip values={run.input} lo={frame.lo} hi={frame.hi} mid={frame.mid ?? -1} />
      <TreeSoFar story={run.story} upto={frame.index} />
    </li>)}</ol>
  }

  if (id === 'input-output' || id === 'expected-answer') return <>
    <p>{SCENE_TEXT[id]}</p>
    <IntervalStrip values={run.input} lo={0} hi={run.input.length} mid={-1} />
    <p>Level-order result: <output>{JSON.stringify(run.result)}</output></p>
  </>

  if (id === 'req-interval') {
    const { run: sample, frame } = pickFrame(run, f => f.phase === 'return' && f.lo === f.hi, '[2,5,7,11]')
    return <>
      <p>{SCENE_TEXT[id]}</p>
      <IntervalStrip values={sample.input} lo={frame.lo} hi={frame.hi} mid={-1} />
      <p>The interval [{frame.lo}, {frame.hi}) is empty, so the call returns without creating a node.</p>
    </>
  }

  if (id === 'req-balance' || id === 'intuition-midpoint') {
    const { run: sample, frame } = pickFrame(run, f => f.phase === 'compare', '[2,5,7,11,13,17]')
    return <>
      <p>{SCENE_TEXT[id]}</p>
      <MidpointFormula lo={frame.lo} hi={frame.hi} mid={frame.mid} />
      <BalanceCheck run={sample} frame={frame} />
    </>
  }

  if (id === 'intuition-recurse') {
    const { run: sample, frame } = pickFrame(run, f => f.phase === 'visit' && f.side === 'right', '[2,5,7,11,13,17]')
    return <>
      <p>{SCENE_TEXT[id]}</p>
      <IntervalStrip values={sample.input} lo={frame.lo} hi={frame.hi} mid={-1} />
      <TreeSoFar story={sample.story} upto={frame.index} />
    </>
  }

  if (id === 'chosen-strategy') return <>
    <p>{SCENE_TEXT[id]}</p>
    <CreatedNodes story={run.story} />
  </>

  if (id === 'edge-single' || id === 'edge-even-count') {
    const sample = id === 'edge-single' ? traceFor('[7]') : traceFor('[3,8,9,12]')
    const created = sample.frames.filter(f => f.phase === 'update')
    return <>
      <p>{SCENE_TEXT[id]}</p>
      <IntervalStrip values={sample.input} lo={0} hi={sample.input.length} mid={created[0].mid} />
      <CreatedNodes story={sample.story} />
    </>
  }

  if (id === 'alt-by-value') return <>
    <p>{SCENE_TEXT[id]}</p>
    <IntervalStrip values={run.input} lo={0} hi={run.input.length} mid={-1} />
  </>

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}
