// Scenes for the guided story. Every picture is drawn from the trace frames the walkthrough uses.
import { buildTrace, parseInput } from './algorithm'

const range = (from, to) => Array.from({ length: Math.max(0, to - from) }, (_, k) => from + k)

// Scene text is authored for this problem. Each beat is two to four sentences.
export const SCENE_TEXT = {
  'input-output': 'The input is a whole number n from 1 to 19. The output is how many structurally different binary search trees store the keys 1 through n. Only the shape matters, not which key sits where in value.',
  'expected-answer': 'The answer is the last entry of the count table, dp[n]. Every size from 2 up to n is built from smaller sizes, so the final entry includes all of them. Trees with the same shape are counted once.',
  'base-cases': 'An empty tree and a tree with one node each have exactly one shape. Those two values seed the whole table. Every larger count is built from them.',
  'next-size': 'For each size i, the table starts that count at zero and adds one term per possible root. The sizes are handled in order, so every smaller count is final before it is used.',
  'root-split': 'Choosing root j among i keys leaves j-1 keys on the left and i-j keys on the right. Each side can be shaped independently, so the number of combined shapes is the product of the two counts.',
  'running-sum': 'Each root contributes its product to dp[i], and the contributions are added one after another. After the last root, the running total is the full count for that size.',
  'size-complete': 'When every root for size i has been added, dp[i] will not change again. Later sizes can rely on it as a finished value.',
  'table-state': 'The table grows one entry at a time. Final entries are shaded, the entry being built is outlined, and the two operands for the current root are highlighted.',
  'edge-one-key': 'With n = 1 there is one key and one possible tree, so the loop never runs. The answer is the base case dp[1] = 1. The code still reads dp[1] without looking for any other entry.',
  done: 'The loop has finished, so dp[n] holds the count for all n keys. That value is the answer returned by the function.',
  'chosen-strategy': 'The chosen method fills a table from small sizes to large ones. Each size tries every root once, so the work is O(n²) time and O(n) space.',
}

// Scene id -> the trace phase whose frames it draws.
const FRAME_PHASE = {
  'base-cases': 'init',
  'next-size': 'outer',
  'root-split': 'term',
  'running-sum': 'term',
  'size-complete': 'commit',
  'table-state': null,
  done: 'done',
}

const IMPLEMENTATION_TEXT = {
  'impl-init': 'Set dp[0] and dp[1] to 1 before any loop runs.',
  'impl-outer': 'For each size i from 2 to n, the outer loop starts a new count.',
  'impl-inner': 'The inner loop tries root j from 1 to i and adds dp[j-1] × dp[i-j] to dp[i].',
  'impl-commit': 'After the inner loop, dp[i] is complete and is never changed again.',
}

const IMPLEMENTATION_PHASE = {
  'impl-init': 'init',
  'impl-outer': 'outer',
  'impl-inner': 'term',
  'impl-commit': 'commit',
}

const frameMatches = (sceneId, frame) => {
  if (sceneId === 'table-state') return true
  if (sceneId in FRAME_PHASE) return frame.phase === FRAME_PHASE[sceneId]
  if (sceneId in IMPLEMENTATION_PHASE) return frame.phase === IMPLEMENTATION_PHASE[sceneId]
  return false
}

// Shows keys 1..i as a row. Root j is highlighted, keys left of it form the left group and the rest the right group.
function KeySplit({ frame }) {
  const { i, j, left, right, dp, term } = frame
  const keys = range(1, i + 1)
  const leftCount = dp[left]
  const rightCount = dp[right]
  return <>
    <div aria-label={`Keys 1 to ${i} with root ${j}`} style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0' }}>
      {keys.map(key => {
        const isRoot = key === j
        const isLeft = key < j
        const background = isRoot ? 'var(--primary)' : isLeft ? '#dbeafe' : '#dcfce7'
        const color = isRoot ? 'var(--on-primary, #fff)' : 'var(--text)'
        return <span key={key} style={{ minWidth: 34, textAlign: 'center', fontFamily: 'monospace', padding: '6px 4px', borderRadius: 6, border: '1px solid var(--border)', background, color, fontWeight: isRoot ? 700 : 400 }}>
          <span>{key}</span>
          <small style={{ display: 'block', fontSize: '0.7em' }}>{isRoot ? 'root' : isLeft ? 'left' : 'right'}</small>
        </span>
      })}
    </div>
    <p>Left group: {left} keys, {leftCount} shape{leftCount === 1 ? '' : 's'}. Right group: {right} keys, {rightCount} shape{rightCount === 1 ? '' : 's'}.</p>
    <p>Combined shapes for this root: <output>{leftCount} × {rightCount} = {term}</output>.</p>
  </>
}

// The inner loop's running total for size i. Each bar is one root's product, and the total grows by each one.
function RunningSum({ frame, run }) {
  const { i } = frame
  const rows = run.frames.filter(f => f.phase === 'term' && f.i === i)
  const upTo = rows.filter(f => f.j <= frame.j)
  const before = frame.dp[i] - frame.term
  return <>
    <ol>{upTo.map(f => <li key={f.j}>
      <span style={{ fontFamily: 'monospace' }}>root {f.j}: dp[{f.left}] × dp[{f.right}] = {f.term}</span>
    </li>)}</ol>
    <p>Start with {before}; after root {frame.j}, dp[{i}] = <output>{frame.dp[i]}</output>.</p>
  </>
}

// The count table with final, building and operand cells, read from the frame's own snapshot.
function CountTable({ frame }) {
  const { dp, filled, i, left, right } = frame
  const role = idx => {
    if (idx === i) return 'building'
    if (idx === left) return 'left operand'
    if (idx === right) return 'right operand'
    return filled[idx] ? 'final' : 'pending'
  }
  const styleFor = r => ({
    building: { background: '#ede9fe', border: '3px solid #7c3aed' },
    'left operand': { background: '#dbeafe', border: '3px solid #2563eb' },
    'right operand': { background: '#dcfce7', border: '3px solid #16a34a' },
    final: { background: 'var(--surface)', border: '1px solid #c4b5fd' },
    pending: { background: 'var(--surface)', border: '1px dashed var(--border)', opacity: 0.6 },
  }[r])
  return <div aria-label="Count table" style={{ display: 'flex', flexWrap: 'wrap', gap: 6, margin: '8px 0' }}>
    {dp.map((value, idx) => {
      const r = role(idx)
      return <span key={idx} style={{ minWidth: 52, textAlign: 'center', fontFamily: 'monospace', padding: '6px 4px', borderRadius: 6, ...styleFor(r) }}>
        <strong>{filled[idx] || idx === i ? value : '·'}</strong>
        <small style={{ display: 'block', fontSize: '0.7em' }}>dp[{idx}]</small>
        <small style={{ display: 'block', fontSize: '0.7em' }}>{r}</small>
      </span>
    })}
  </div>
}

function SizeProgress({ frame, n }) {
  return <p>Size {frame.i ?? 1} of {n}. {frame.compare
    ? <>Check: <output>{frame.compare.verdict}</output></>
    : null}</p>
}

function FrameScene({ scene, frame, run }) {
  const n = run.input
  if (!frame) return <p>{SCENE_TEXT[scene.id] ?? scene.title}</p>
  if (scene.id === 'root-split') return <KeySplit frame={frame} />
  if (scene.id === 'running-sum') return <RunningSum frame={frame} run={run} />
  if (scene.id === 'table-state' || scene.id === 'size-complete' || scene.id === 'base-cases') return <>
    <CountTable frame={frame} />
    <p>{frame.message}</p>
  </>
  if (scene.id === 'next-size') return <>
    <SizeProgress frame={frame} n={n} />
    <CountTable frame={frame} />
  </>
  return <p>{frame.message}</p>
}

// The answer for the current run, shown with the full table.
function Outcome({ run }) {
  const last = run.frames[run.frames.length - 1]
  return <>
    <p>{SCENE_TEXT['input-output']}</p>
    <CountTable frame={{ ...last, i: run.input, left: null, right: null, filled: last.filled }} />
    <p>Result for n = {run.input}: <output>{run.result}</output>.</p>
  </>
}

// Beats for each scene. Frame scenes produce one beat per matching frame, and text scenes produce one beat.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  if (scene.id in FRAME_PHASE || scene.id === 'table-state') {
    return run.frames.filter(frame => frameMatches(scene.id, frame)).map(frame => ({
      title: scene.title,
      narration: `${frame.why} ${frame.message}`,
      frame,
    }))
  }
  if (scene.id in IMPLEMENTATION_PHASE) {
    return run.frames.filter(frame => frameMatches(scene.id, frame)).map(frame => ({
      title: scene.title,
      narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.message}`,
      frame,
    }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id
  const frame = beat?.frame ?? (run ? run.frames.find(f => frameMatches(id, f)) : null)

  if (id in IMPLEMENTATION_PHASE) {
    return <>
      <p>{IMPLEMENTATION_TEXT[id]}</p>
      {frame && <CountTable frame={frame} />}
      {frame && <p>{frame.expr}</p>}
    </>
  }

  if (id === 'input-output' || id === 'expected-answer') {
    if (!run) return <p>{SCENE_TEXT[id]}</p>
    return <>
      <p>{SCENE_TEXT[id]}</p>
      {id === 'input-output' ? <p>Input n = {run.input}.</p> : null}
      <Outcome run={run} />
    </>
  }

  if (id === 'edge-one-key') {
    const sample = buildTrace(parseInput('1'))
    const last = sample.frames[sample.frames.length - 1]
    return <>
      <p>{SCENE_TEXT[id]}</p>
      <CountTable frame={last} />
      <p>Result for n = 1: <output>{sample.result}</output>.</p>
    </>
  }

  if (id === 'chosen-strategy' || id === 'done') {
    return <>
      <p>{SCENE_TEXT[id]}</p>
      {frame && <p>{frame.message}</p>}
      {run && <p>Result: <output>{run.result}</output>.</p>}
    </>
  }

  if (FRAME_PHASE[id] !== undefined || id === 'table-state') {
    return <>
      <p>{SCENE_TEXT[id]}</p>
      <FrameScene scene={scene} frame={frame} run={run} />
    </>
  }

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}
