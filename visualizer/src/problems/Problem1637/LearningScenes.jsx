import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

export { getLearningSteps }

// A number line of the x values. Dots sit at their true x position, so the empty space between dots is visible.
// `gapFrom` and `gapTo` mark the neighbour pair being measured; `widest` is shown as a bar.
function XLine({ xs, gapFrom, gapTo, label = 'Sorted x values on a number line' }) {
  const lo = Math.min(...xs)
  const hi = Math.max(...xs)
  const span = hi - lo
  const at = x => (span === 0 ? 50 : ((x - lo) / span) * 100)
  const hasGap = gapFrom !== undefined && gapTo !== undefined
  return <figure aria-label={label} style={{ margin: '8px 0' }}>
    <div style={{ position: 'relative', height: 56, margin: '0 12px', borderBottom: '2px solid var(--border)' }}>
      {hasGap && <div aria-label="Measured gap" style={{
        position: 'absolute', top: 18, height: 20, left: `${at(gapFrom)}%`, width: `${at(gapTo) - at(gapFrom)}%`,
        background: 'var(--primary)', opacity: 0.35, borderRadius: 4,
      }} />}
      {xs.map((x, i) => {
        const hot = hasGap && (x === gapFrom || x === gapTo)
        return <span key={i} title={`x = ${x}`} style={{
          position: 'absolute', left: `${at(x)}%`, top: 14, transform: 'translateX(-50%)',
          width: 12, height: 12, borderRadius: '50%', background: hot ? 'var(--primary)' : 'var(--surface)',
          border: '2px solid var(--primary)',
        }} />
      })}
    </div>
    <div style={{ position: 'relative', height: 40, margin: '0 12px' }}>
      {xs.map((x, i) => <span key={i} style={{
        position: 'absolute', left: `${at(x)}%`, transform: 'translateX(-50%)', fontFamily: 'monospace', fontSize: 12,
        fontWeight: hasGap && (x === gapFrom || x === gapTo) ? 700 : 400,
      }}>{x}</span>)}
    </div>
  </figure>
}

// Drawn for one implementation beat: the sorted line with the current neighbour gap, and the widest so far.
function StepPicture({ beat, xs }) {
  const frame = beat.step
  if (frame.phase === 'gap') {
    const from = xs[frame.index - 1]
    const to = xs[frame.index]
    return <>
      <XLine xs={xs} gapFrom={from} gapTo={to} />
      <p>Gap {from} to {to} = <output>{frame.gap}</output>; widest so far <output>{frame.snapshot.widest}</output>.</p>
    </>
  }
  if (frame.phase === 'done') {
    return <>
      <XLine xs={xs} />
      <p>Widest vertical area: <output>{frame.result}</output></p>
    </>
  }
  return <XLine xs={xs} />
}

// Edge scenes show their authored input on the number line and its answer, so the edge is visible rather than only described.
function EdgeDetail({ sceneId }) {
  const text = edgeExamples[sceneId]
  if (!text) return null
  const edgeRun = buildTrace(parseInput(text))
  return <>
    <p>Example input: {edgeRun.input.points.map(([x, y]) => `(${x}, ${y})`).join(' ')}</p>
    <XLine xs={edgeRun.xs} />
    <p role="status">Answer: {edgeRun.result}</p>
  </>
}

export default function LearningScenes({ scene, run }) {
  const beats = getLearningSteps({ scene, run })
  const isImplementation = scene.id.startsWith('impl-')
  return <>
    {beats.map((beat, i) => <div key={i}>
      <p>{beat.narration}</p>
      {beat.step && run && isImplementation && <StepPicture beat={beat} xs={run.xs} />}
    </div>)}
    {isImplementation && run && beats.length === 0 && <XLine xs={run.xs} />}
    {scene.id.startsWith('edge-') && <EdgeDetail sceneId={scene.id} />}
  </>
}
