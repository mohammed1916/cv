// Scenes for the guided story. Every picture is drawn from the trace frames the walkthrough uses.
// Teaching examples use this folder's own inputs, not statement examples.
import { buildTrace, parseInput } from './algorithm.js'

const SAMPLE = '[3,[7,[2,[9]]],6]'
const EMPTY_SAMPLE = '[[],[[]]]'
const SINGLE_DEPTH_SAMPLE = '[4,5]'
const DEEP_SAMPLE = '[[[6]]]'

export function traceFor(text) {
  return buildTrace(parseInput(text))
}

const sample = traceFor(SAMPLE)
const sampleDepthDone = sample.frames.find(frame => frame.phase === 'depth-done')

// Sums the integers at each depth. Index 1 is the outermost depth.
function levelSums(list, depth = 1, sums = []) {
  list.forEach(item => {
    if (Array.isArray(item)) levelSums(item, depth + 1, sums)
    else sums[depth] = (sums[depth] ?? 0) + item
  })
  return sums
}

const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'init',
  'impl-find-depth': frame => frame.phase === 'depth',
  'impl-depth-done': frame => frame.phase === 'depth-done',
  'impl-weigh': frame => frame.phase === 'weigh',
  'impl-done': frame => frame.phase === 'done',
}

const IMPLEMENTATION_TEXT = {
  'impl-start': 'Code line 2: set maxDepth to 0 before any walk. The first pass will raise it.',
  'impl-find-depth': 'Code lines 4 to 6: walk each item. An integer may raise maxDepth. A list goes one level deeper and is walked in turn.',
  'impl-depth-done': 'Code line 7: the first pass is over, so maxDepth is fixed for every weight.',
  'impl-weigh': 'Code lines 10 to 12: walk the list again. Each integer adds value × (maxDepth - depth + 1). A list goes one level deeper.',
  'impl-done': 'Code line 14: both passes are over, so the total is the answer.',
}

// Narration for every non-implementation scene. Each beat is two to four sentences.
const SCENE_TEXT = {
  'input-output': 'The input is a JSON array whose items are integers or further arrays. The output is one number: each integer times its weight, summed over every integer. An integer at the deepest level has weight 1, and each level shallower adds 1 to the weight.',
  'req-depth-counts': 'The outermost list is depth 1. Every list nested inside it is one level deeper. An integer depth is the number of lists that contain it, counting its own outer list.',
  'req-weight-rule': 'After maxDepth is known, an integer at depth d has weight maxDepth - d + 1. The deepest integers get weight 1, and shallower ones get larger weights. Each integer contributes its value times its weight.',
  'intuition-two-passes': 'Every weight depends on maxDepth, and maxDepth is known only after the whole list has been read. So the method reads the list once to find maxDepth, then reads it again to add the weighted values. Two passes over N elements still cost O(N).',
  'edge-empty-lists': 'Empty lists hold no integers, so they never set a depth. With no integers at all, maxDepth stays 0 and the sum is 0. This checks that the code returns 0 rather than failing on an empty answer.',
  'edge-single-depth': 'When every integer sits at the same depth, the deepest depth is that depth, so every weight is 1 and the sum is the plain total. This checks that the weight formula does not subtract too much.',
  'edge-deep-single': 'A single integer buried inside three lists is the deepest integer, so its weight is 1. Its value is the whole answer.',
  'alt-level-sums': 'Another way is to total the integers at each depth first, then weight each total by maxDepth - depth + 1. It gives the same answer, grouped by depth, but it needs an array of per-depth totals.',
  'chosen-strategy': 'The chosen method reads the list twice: once to find maxDepth and once to add value times weight. Each element is visited once per pass, so the time is O(N), and the space is O(D) for the recursion depth.',
}

const EDGE_EXAMPLES = [
  { sceneId: 'edge-empty-lists', label: 'Only empty lists', input: EMPTY_SAMPLE },
  { sceneId: 'edge-single-depth', label: 'Two integers at one depth', input: SINGLE_DEPTH_SAMPLE },
  { sceneId: 'edge-deep-single', label: 'One integer three levels down', input: DEEP_SAMPLE },
]

// Draws the nested lists as brackets. Depth tags always show. When a frame is given, the current item,
// the items already visited and the weights are highlighted from that frame.
function NestedView({ list, frame = null, depth = 1, path = [] }) {
  const weights = new Map((frame?.contributions ?? []).map(item => [item.path, item]))
  const seen = new Set(frame?.seen ?? [])
  const current = frame?.current?.path
  return <div aria-label={`Depth ${depth} list`} style={{ border: '2px solid #a78bfa', borderRadius: 8, padding: '12px 8px 8px', margin: '8px 0 4px', position: 'relative', display: 'flex', flexWrap: 'wrap', gap: 6, alignItems: 'center' }}>
    <span style={{ position: 'absolute', top: -9, left: 8, background: 'var(--surface)', padding: '0 4px', fontSize: 10, color: '#6d28d9', fontWeight: 700 }}>depth {depth}</span>
    {list.length === 0 && <em style={{ fontSize: 12 }}>empty</em>}
    {list.map((item, index) => {
      const here = [...path, index].join('.')
      if (Array.isArray(item)) return <NestedView key={here} list={item} frame={frame} depth={depth + 1} path={[...path, index]} />
      const hot = current === here
      const weight = weights.get(here)
      return <span key={here} style={{
        padding: '4px 8px', borderRadius: 4, border: '1px solid var(--border)', fontFamily: 'monospace', fontWeight: 700,
        background: hot ? '#fbbf24' : seen.has(here) ? '#ede9fe' : 'var(--surface)',
        color: hot ? '#8a3c0d' : 'var(--text)',
      }}>
        {item}{weight && <small style={{ fontWeight: 400, color: '#6d28d9' }}> ×{weight.weight}</small>}
      </span>
    })}
  </div>
}

function Compare({ frame }) {
  if (!frame?.compare) return null
  const { left, right, verdict } = frame.compare
  return <p>{left.label} is {left.value}; {right.label.toLowerCase()} is {right.value}. {verdict}</p>
}

function Outcome({ run }) {
  const last = run.frames[run.frames.length - 1]
  return <>
    <NestedView list={run.input} frame={last} />
    <p>Result for the current input: <output>{run.result}</output></p>
  </>
}

function WeightRule() {
  const last = sample.frames[sample.frames.length - 1]
  return <>
    <NestedView list={sample.input} frame={last} />
    <p>maxDepth is {sampleDepthDone.maxDepth}. Each chip shows the weight of one integer.</p>
    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
      {last.contributions.map(item => <span key={item.path} style={{ padding: '4px 8px', border: '1px solid #c4b5fd', borderRadius: 4, background: '#f5f3ff', fontSize: 12, color: '#5b21b6' }}>
        {item.value} at depth {item.depth}: {sampleDepthDone.maxDepth} - {item.depth} + 1 = {item.weight}, so {item.value} × {item.weight} = {item.subtotal}
      </span>)}
    </div>
    <p>Total: <output>{sample.result}</output></p>
  </>
}

function LevelSums() {
  const sums = levelSums(sample.input)
  const maxDepth = sampleDepthDone.maxDepth
  const rows = []
  for (let depth = 1; depth <= maxDepth; depth++) rows.push({ depth, total: sums[depth] ?? 0, weight: maxDepth - depth + 1 })
  const combined = rows.reduce((sum, row) => sum + row.total * row.weight, 0)
  return <>
    <ul>{rows.map(row => <li key={row.depth}>Depth {row.depth}: total {row.total}, weight {row.weight}, contributes {row.total * row.weight}</li>)}</ul>
    <p>Sum of the contributions: <output>{combined}</output>, the same as the two-pass answer <output>{sample.result}</output>.</p>
  </>
}

function EdgeExample({ sceneId }) {
  const example = EDGE_EXAMPLES.find(item => item.sceneId === sceneId)
  if (!example) return null
  const trace = traceFor(example.input)
  return <section aria-label="Edge example">
    <p><strong>{example.label}</strong>: <code>{example.input}</code></p>
    <NestedView list={trace.input} frame={trace.frames[trace.frames.length - 1]} />
    <p>Result for this example: <output>{trace.result}</output></p>
  </section>
}

export function getLearningSteps({ scene, run }) {
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) {
    if (!run) return []
    return run.frames.filter(filter).map(frame => ({ title: scene.title, narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.message}`, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (IMPLEMENTATION_FILTERS[id]) {
    const frames = (run?.frames ?? []).filter(IMPLEMENTATION_FILTERS[id])
    if (!frames.length) return <p>This step does not run for the current input.</p>
    return <ol>{frames.map((frame, index) => <li key={index}>
      <p>{IMPLEMENTATION_TEXT[id]} {frame.message}</p>
      <NestedView list={run.input} frame={frame} />
      <Compare frame={frame} />
    </li>)}</ol>
  }

  if (id.startsWith('edge-')) return <>
    <p>{SCENE_TEXT[id]}</p>
    <EdgeExample sceneId={id} />
  </>

  if (id === 'input-output' && run) return <>
    <p>{SCENE_TEXT[id]}</p>
    <Outcome run={run} />
  </>

  if (id === 'req-depth-counts') return <>
    <p>{SCENE_TEXT[id]}</p>
    <NestedView list={sample.input} />
  </>

  if (id === 'req-weight-rule') return <>
    <p>{SCENE_TEXT[id]}</p>
    <WeightRule />
  </>

  if (id === 'intuition-two-passes') return <>
    <p>{SCENE_TEXT[id]}</p>
    <p>In the sample, the first pass finds maxDepth = {sampleDepthDone.maxDepth} before any weight is computed.</p>
  </>

  if (id === 'alt-level-sums') return <>
    <p>{SCENE_TEXT[id]}</p>
    <LevelSums />
  </>

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}
