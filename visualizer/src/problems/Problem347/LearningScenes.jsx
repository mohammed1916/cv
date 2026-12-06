// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
// Each scene shows the frames of one phase of the bucket method: count, bucket, collect, stop.

const PHASE_FOR_SCENE = {
  count: 'count',
  buckets: 'buckets',
  collect: 'collect',
  found: 'found',
  done: 'done',
}

const SCENE_TEXT = {
  count: 'Count how often each value appears. Each distinct value gets one count.',
  buckets: 'Each distinct value goes into the bucket whose index equals its count.',
  collect: 'Read buckets from the highest index down and append each value to the result.',
  found: 'Once the result holds k values, the scan stops.',
  done: 'The function returns the collected values.',
}

// Returns the frames a scene should show. Scenes that have no phase of their own show the whole run.
function framesFor(scene, run) {
  const phase = PHASE_FOR_SCENE[scene.id]
  return phase ? run.frames.filter(frame => frame.phase === phase) : run.frames
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const text = SCENE_TEXT[scene.id]
  const frames = framesFor(scene, run)
  if (!frames.length) return text ? [{ title: scene.title, narration: text }] : []
  return frames.map(frame => ({ title: scene.title, narration: `${text ? `${text} ` : ''}${frame.why}`, frame }))
}

// Counts as value x times. The value being bucketed in this frame is highlighted.
function CountCards({ frame }) {
  if (!frame.counts.length) return <small>no values counted yet</small>
  return <div aria-label="Counts" style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
    {frame.counts.map(({ value, count }) => {
      const hot = frame.activeValue === value
      return <span key={value} style={{
        display: 'inline-flex', flexDirection: 'column', alignItems: 'center', padding: '4px 8px', borderRadius: 6,
        border: '1px solid var(--border)', fontFamily: 'monospace', fontWeight: 700,
        background: hot ? 'var(--primary)' : 'var(--surface)', color: hot ? 'var(--on-primary, #fff)' : 'var(--text)',
      }}>{value}<small style={{ fontSize: '0.75em' }}>x{count}</small></span>
    })}
  </div>
}

// Bucket rows from the highest index down, like the code's read order. Empty rows are shown so the index is visible.
function BucketRows({ frame, maxIndex }) {
  const rows = []
  for (let f = maxIndex; f >= 1; f--) rows.push(f)
  return <div aria-label="Buckets" style={{ display: 'grid', gap: 4 }}>
    {rows.map(f => {
      const values = frame.buckets[f] ?? []
      const current = frame.activeFreq === f
      return <div key={f} style={{
        display: 'grid', gridTemplateColumns: '90px 1fr', gap: 8, alignItems: 'center', padding: 4, borderRadius: 6,
        border: '1px solid var(--border)', background: current ? 'var(--surface)' : 'transparent',
      }}>
        <b>bucket {f}</b>
        <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
          {values.length === 0 ? <small>empty</small> : values.map(value => <span key={value} style={{
            padding: '2px 6px', borderRadius: 4, fontFamily: 'monospace', fontWeight: 700,
            background: current && frame.activeValue === value ? 'var(--primary)' : 'var(--surface)',
            color: current && frame.activeValue === value ? 'var(--on-primary, #fff)' : 'var(--text)',
          }}>{value}</span>)}
        </div>
      </div>
    })}
  </div>
}

// The result so far, with the k target shown next to it.
function ResultStrip({ frame, k }) {
  return <div aria-label="Result" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', alignItems: 'center' }}>
    <span>Result ({frame.result.length} of k = {k}):</span>
    {frame.result.length === 0 ? <small>nothing collected yet</small>
      : frame.result.map((value, index) => <span key={index} style={{ padding: '2px 6px', borderRadius: 4, border: '1px solid var(--border)', fontFamily: 'monospace' }}>{value}</span>)}
  </div>
}

export default function LearningScenes({ scene, run }) {
  const frames = framesFor(scene, run)
  const maxIndex = Math.max(1, run.input.nums.length)
  const k = run.input.k
  const text = SCENE_TEXT[scene.id] ?? scene.title

  if (!frames.length) return <p>{text}</p>

  // Show the frame that matches the current step: the first one in this phase, or each frame when the phase has several.
  return <>
    <p>{text}</p>
    <ol>{frames.map((frame, index) => <li key={index}>
      <p>{frame.why}</p>
      <CountCards frame={frame} />
      {(scene.id === 'buckets' || scene.id === 'collect' || scene.id === 'found' || scene.id === 'done') && <BucketRows frame={frame} maxIndex={maxIndex} />}
      {frame.compare && <p><output>{frame.compare.left.label}: {frame.compare.left.value}</output> {frame.compare.op} <output>{frame.compare.right.label}: {frame.compare.right.value}</output>. {frame.compare.verdict}</p>}
      <ResultStrip frame={frame} k={k} />
    </li>)}</ol>
  </>
}
