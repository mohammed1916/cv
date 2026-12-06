// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.

// Narration for every non-implementation scene. Each beat is two to four sentences.
const SCENE_TEXT = {
  'input-output': 'The input is a list of non-negative whole numbers. Each number is the largest step allowed from that position. The output is the fewest jumps needed to get from the first position to the last one.',
  'expected-answer': 'The answer is a single count of jumps. The picture shows the same list for the current input, with the count the walkthrough reaches at the end.',
  'req-jump-range': 'A jump from position i can land on any position from i to i plus its value. So one value opens a whole range of places to land, not just one.',
  'req-last-reachable': 'The problem guarantees that the last position can be reached. Every jump is optional, so a value of zero simply means no progress from that position.',
  'intuition-layers': 'Think of the jumps as layers. The first layer is the start. Each layer covers every position reachable with one more jump from the layer before it, and it ends at the farthest reach of that layer.',
  'intuition-commit-at-end': 'The scan does not need to choose a landing spot. It only needs to know when the current layer is used up. At that point one jump is spent and the next layer ends at the farthest reach seen so far.',
  'chosen-strategy': 'Scan once. Keep the farthest reach seen so far. When the scan reaches the end of the current layer, spend one jump and move the layer end to that farthest reach. This is one pass, with no table of answers.',
}

// Implementation scenes show the trace frames that match one kind of decision.
const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'init',
  'impl-reach': frame => frame.phase === 'reach',
  'impl-check': frame => frame.phase === 'check',
  'impl-jump': frame => frame.phase === 'jump' || frame.phase === 'break',
  'impl-done': frame => frame.phase === 'done',
}

const IMPLEMENTATION_TEXT = {
  'impl-start': 'Start with zero jumps, a layer that ends at index 0, and a farthest reach of 0.',
  'impl-reach': 'Read the value at the current position and extend the farthest reach if this position goes further.',
  'impl-check': 'Compare the scan position with the end of the current layer. Only an exact match spends a jump.',
  'impl-jump': 'The scan is at the end of the layer, so one jump is spent and the next layer ends at the farthest reach.',
  'impl-done': 'The scan has finished, so the jump count is the answer.',
}

// Draws every value as a bar. Shaded bars lie inside the current layer, the highlighted bar is the scan position.
function JumpBars({ run, frame }) {
  const nums = run.input
  const max = Math.max(...nums, 1)
  const barMax = 84
  return <div aria-label="Jump array" style={{ display: 'flex', gap: 4, alignItems: 'flex-end', overflowX: 'auto', margin: '8px 0' }}>
    {nums.map((value, index) => {
      const current = frame && frame.i === index && frame.phase !== 'init' && frame.phase !== 'done'
      const inRange = frame && index <= frame.curEnd
      const far = frame && frame.farthest === index
      const tag = current ? 'i' : far ? 'far' : ''
      return <div key={index} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', minWidth: 28 }}>
        <small style={{ height: 14, color: '#b45309' }}>{tag}</small>
        <div style={{ height: barMax, width: 24, display: 'flex', alignItems: 'flex-end', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 4, padding: '0 2px' }}>
          <div style={{ width: '100%', height: Math.max(3, Math.round((value / max) * barMax)), borderRadius: '3px 3px 0 0', background: current ? '#f59e0b' : inRange ? '#7dd3fc' : '#94a3b8' }} />
        </div>
        <strong>{value}</strong>
        <span style={{ fontSize: '0.75em' }}>{index}</span>
      </div>
    })}
  </div>
}

function JumpStats({ frame, run }) {
  const items = [
    ['jumps', frame ? frame.jumps : 0],
    ['layer end', frame ? frame.curEnd : 0],
    ['farthest', frame ? frame.farthest : 0],
    ['last index', run.input.length - 1],
  ]
  return <dl style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: 6, margin: '8px 0' }}>
    {items.map(([label, value]) => <div key={label} style={{ border: '1px solid var(--border)', borderRadius: 6, padding: 6 }}>
      <dt style={{ fontSize: '0.8em', color: 'var(--text-muted)' }}>{label}</dt>
      <dd style={{ margin: 0, fontFamily: 'monospace', fontWeight: 700 }}>{value}</dd>
    </div>)}
  </dl>
}

// Shows the comparison that the frame records, when it has one.
function Comparison({ compare }) {
  if (!compare) return null
  return <p>
    {compare.left.label} = <output>{compare.left.value}</output> {compare.op} {compare.right.label} = <output>{compare.right.value}</output>. {compare.verdict}
  </p>
}

// The layers the run actually built: each jump ends one layer and starts the next.
function LayerList({ run }) {
  const layers = run.frames.filter(frame => frame.phase === 'jump')
  if (!layers.length) return <p>No jump is needed for the current input.</p>
  return <ol>{layers.map((frame, index) => <li key={index}>
    Jump {index + 1} covers the positions up to index {frame.curEnd}.
  </li>)}</ol>
}

// Replays one implementation step over every matching frame of the run.
function ImplementationSteps({ run, frames }) {
  if (!frames.length) return <p>This step does not run for the current input.</p>
  return <ol>{frames.map((frame, index) => <li key={index}>
    <p>{frame.message}</p>
    <JumpBars run={run} frame={frame} />
    <JumpStats frame={frame} run={run} />
    <Comparison compare={frame.compare} />
  </li>)}</ol>
}

// Finds the matching frames for one implementation scene.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) {
    return run.frames.filter(filter).map(frame => ({
      title: scene.title,
      narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.message}`,
      frame,
    }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (IMPLEMENTATION_FILTERS[id]) {
    const frames = run.frames.filter(IMPLEMENTATION_FILTERS[id])
    return <ImplementationSteps run={run} frames={frames} />
  }

  if (id === 'input-output' || id === 'expected-answer') return <>
    <p>{SCENE_TEXT[id]}</p>
    <JumpBars run={run} frame={run.frames[run.frames.length - 1]} />
    <p>Result for the current input: <output>{run.result}</output> jumps.</p>
  </>

  if (id === 'req-jump-range') {
    const first = run.frames.find(frame => frame.phase === 'reach')
    return <>
      <p>{SCENE_TEXT[id]}</p>
      <JumpBars run={run} frame={first} />
    </>
  }

  if (id === 'req-last-reachable') return <>
    <p>{SCENE_TEXT[id]}</p>
    <JumpStats frame={run.frames[run.frames.length - 1]} run={run} />
  </>

  if (id === 'intuition-layers') return <>
    <p>{SCENE_TEXT[id]}</p>
    <LayerList run={run} />
    <JumpBars run={run} frame={run.frames[run.frames.length - 1]} />
  </>

  if (id === 'intuition-commit-at-end') return <>
    <p>{SCENE_TEXT[id]}</p>
    <ImplementationSteps run={run} frames={run.frames.filter(IMPLEMENTATION_FILTERS['impl-jump'])} />
  </>

  if (id === 'chosen-strategy') return <>
    <p>{SCENE_TEXT[id]}</p>
    <LayerList run={run} />
  </>

  return <p>{SCENE_TEXT[id] ?? 'This step has no picture yet.'}</p>
}
