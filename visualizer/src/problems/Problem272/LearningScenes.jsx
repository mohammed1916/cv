// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import HeapTreeView from '../../components/shared/HeapTreeView'

const SCENE_TEXT = {
  start: 'Read the tree, the target and k. The tree is stored as level-order slots, so the picture shows which node is which.',
  'in-order-walk': 'The in-order walk visits the left subtree, then the node, then the right subtree. The values are collected in sorted order.',
  'find-split': 'The sorted values are scanned for the last one not above the target. That value and the next one to its right bracket the target.',
  'pick-closer': 'Each pick compares the nearest value on the left with the nearest value on the right, and takes the closer one.',
  complete: 'The loop stops once k values are chosen. The chosen values are the answer, in any order.',
}

// Which frames belong to each scene. Each frame already states its own reason, so the narration reuses it.
const SCENE_PHASES = {
  start: ['init'],
  'in-order-walk': ['visit'],
  'find-split': ['locate'],
  'pick-closer': ['pick'],
  complete: ['done'],
}

// Walkthrough beats for one scene: one beat per matching frame, so each step shows a single operation.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const phases = SCENE_PHASES[scene.id]
  const text = SCENE_TEXT[scene.id]
  if (!phases) return []
  const frames = run.frames.filter(frame => phases.includes(frame.phase))
  if (!frames.length) return text ? [{ title: scene.title, narration: text }] : []
  return frames.map(frame => ({ title: scene.title, narration: frame.why || text, frame }))
}

// Sorted strip with the two pointers. Positions before lo are left of the target; hi is the first value above it.
function SortedStrip({ sorted, lo, hi, chosenIndex, collected }) {
  if (!sorted.length) return <p><em>no values</em></p>
  return <ol aria-label="Sorted values" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', padding: 0, listStyle: 'none', margin: '8px 0' }}>
    {sorted.map((value, position) => {
      const shown = collected === undefined || position < collected
      const isChosen = chosenIndex.includes(position)
      const tags = []
      if (position === lo) tags.push('L')
      if (position === hi) tags.push('R')
      return <li key={position} style={{
        minWidth: 34, textAlign: 'center', padding: '4px 6px', borderRadius: 6, fontFamily: 'monospace',
        border: '1px solid var(--border)',
        background: isChosen ? 'var(--primary)' : shown ? 'var(--surface)' : 'transparent',
        color: isChosen ? 'var(--on-primary, #fff)' : 'var(--text)',
        opacity: shown ? 1 : 0.35,
      }}>
        {shown ? value : '?'}
        {tags.length > 0 && <small style={{ display: 'block', fontSize: '0.7em' }}>{tags.join(' ')}</small>}
      </li>
    })}
  </ol>
}

// Start: the tree picture and the three inputs.
function StartScene({ run }) {
  const { values, target, k } = run.input
  return <>
    <p>Target <output>{target}</output>, k = <output>{k}</output>.</p>
    <HeapTreeView values={values} markFor={() => ''} />
  </>
}

// In-order walk: one row per visit, each with the tree marking the node just visited.
function WalkScene({ run }) {
  const visits = run.frames.filter(frame => frame.phase === 'visit')
  return <ol>{visits.map((frame, k) => {
    const visited = new Set(run.order.slice(0, frame.collected))
    const markFor = index => {
      if (index === frame.current) return 'htv-node--current'
      if (visited.has(index)) return 'htv-node--visited'
      return ''
    }
    return <li key={k}>
      <HeapTreeView values={run.input.values} markFor={markFor} />
      <SortedStrip sorted={run.sorted} collected={frame.collected} lo={-1} hi={-1} chosenIndex={[]} />
      <p>{frame.message}</p>
    </li>
  })}</ol>
}

// Split: the full sorted list, with L on the last value not above the target and R on the one after it.
function SplitScene({ run, frame }) {
  const { target } = run.input
  return <>
    <SortedStrip sorted={run.sorted} lo={frame.lo} hi={frame.hi} chosenIndex={[]} />
    <p>Target <output>{target}</output>. {frame.message}</p>
    {frame.compare && <p>{frame.compare.left.label}: <output>{frame.compare.left.value}</output>, {frame.compare.right.label}: <output>{frame.compare.right.value}</output>.</p>}
  </>
}

// Pick: one row per pick. Each row shows the candidates, the distances, and the index taken so far.
function PickScene({ run }) {
  const { target, k } = run.input
  const picks = run.frames.filter(frame => frame.phase === 'pick')
  const taken = []
  return <ol>{picks.map((frame, k2) => {
    // activeLine 8 is the left branch, which took index lo + 1 (lo was already decremented). Otherwise the right branch took hi - 1.
    taken.push(frame.activeLine === 8 ? frame.lo + 1 : frame.hi - 1)
    const value = run.sorted[taken[taken.length - 1]]
    return <li key={k2}>
      <SortedStrip sorted={run.sorted} lo={frame.lo} hi={frame.hi} chosenIndex={[...taken]} />
      <p>Target <output>{target}</output>. {frame.message}</p>
      {frame.compare && <p>{frame.compare.left.label}: <output>{frame.compare.left.value}</output>, {frame.compare.right.label}: <output>{frame.compare.right.value}</output>. {frame.compare.verdict}</p>}
      <p>This is pick {k2 + 1} of {k}: <output>{value}</output>.</p>
    </li>
  })}</ol>
}

// Complete: the answer in the order it was chosen.
function CompleteScene({ run }) {
  return <>
    <p>Chosen values: <output>{run.result.join(', ')}</output>. Order is free, so any order is accepted.</p>
    <p>{run.result.length} of {run.input.k} values chosen.</p>
  </>
}

export default function LearningScenes({ scene, run }) {
  if (!run) return <p>Enter valid input to begin.</p>
  const id = scene.id
  const phases = SCENE_PHASES[id]
  const frame = phases ? run.frames.find(item => phases.includes(item.phase)) : null

  if (id === 'start') return <>
    <p>{SCENE_TEXT[id]}</p>
    <StartScene run={run} />
  </>

  if (id === 'in-order-walk') return <>
    <p>{SCENE_TEXT[id]}</p>
    <WalkScene run={run} />
  </>

  if (id === 'find-split') return <>
    <p>{SCENE_TEXT[id]}</p>
    {frame && <SplitScene run={run} frame={frame} />}
  </>

  if (id === 'pick-closer') return <>
    <p>{SCENE_TEXT[id]}</p>
    <PickScene run={run} />
  </>

  if (id === 'complete') return <>
    <p>{SCENE_TEXT[id]}</p>
    <CompleteScene run={run} />
  </>

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}
