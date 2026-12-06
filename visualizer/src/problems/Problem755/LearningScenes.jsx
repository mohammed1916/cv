// Scenes for the guided story. Each scene is one phase of the trace (start, drop, done);
// every picture is drawn from the real frames that buildTrace in algorithm.js produces.
import IndexedSequence from '../../components/shared/IndexedSequence'

// One beat per frame of the phase. The scene id is the phase id from algorithm.js.
export function getLearningSteps({ scene, run }) {
  if (!run || !scene) return []
  return run.frames
    .filter(frame => frame.phase === scene.id)
    .map(frame => ({
      title: frame.phase === 'drop' ? `${scene.title ?? 'Drop a unit'}: unit ${frame.drop}` : (scene.title ?? frame.phase),
      narration: `${frame.message} ${frame.why}`,
      frame,
    }))
}

// Ground column with the water stacked on top, so the settled units are visible as a separate layer.
function Terrain({ ground, heights, k, landed }) {
  const top = Math.max(1, ...heights)
  const unit = 120 / top
  return <div role="img" aria-label="Ground with water stacked on top" style={{ display: 'flex', alignItems: 'flex-end', gap: 4, height: 150, margin: '8px 0' }}>
    {heights.map((h, i) => {
      const water = h - ground[i]
      return <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: 24 }}>
        <div style={{ width: '100%', height: water * unit, background: i === landed ? '#2563eb' : '#93c5fd', outline: i === landed ? '2px solid #1e3a8a' : 'none' }} title={`water ${water}`} />
        <div style={{ width: '100%', height: ground[i] * unit, background: '#a8a29e' }} title={`ground ${ground[i]}`} />
        <small style={{ fontWeight: i === k ? 700 : 400 }}>{i === k ? `k=${i}` : i}</small>
      </div>
    })}
  </div>
}

function CompareLine({ compare }) {
  if (!compare) return null
  return <p aria-label="Comparison">
    {compare.left.label} <output>{compare.left.value}</output> {compare.op} {compare.right.label} <output>{compare.right.value}</output>.
    {' '}{compare.verdict}
  </p>
}

function FrameView({ run, frame }) {
  const k = run.input.k
  return <div>
    <Terrain ground={run.input.heights} heights={frame.heights} k={k} landed={frame.index} />
    <IndexedSequence label="Surface height after this step" length={frame.heights.length} active={frame.index ?? k}
      valueAt={i => frame.heights[i]} roleAt={i => (i === frame.index ? `landed (${frame.side})` : i === k ? 'drop k' : '')} />
    <output aria-label="Units placed">{frame.drop ? `Unit ${frame.drop} of ${run.input.volume}` : 'No units placed yet'}</output>
    <p role="status">{frame.message}</p>
    <CompareLine compare={frame.compare} />
  </div>
}

export default function LearningScenes({ scene, run, beat }) {
  if (!run) return null
  if (beat?.frame) return <FrameView run={run} frame={beat.frame} />
  const frames = run.frames.filter(frame => frame.phase === scene?.id)
  if (!frames.length) return <p>This step does not run for the current input.</p>
  return <div>
    {frames.map((frame, index) => <FrameView key={index} run={run} frame={frame} />)}
  </div>
}
