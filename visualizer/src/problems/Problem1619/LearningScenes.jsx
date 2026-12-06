// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { getLearningSteps } from './learningSteps.js'

export { getLearningSteps }

const MAX_HEIGHT = 96

// One bar per sorted slot. Height is the value (0 to 1000). Dropped ends are dashed, the slot being handled is outlined, kept slots are filled.
function Bars({ values, frame, run }) {
  const snap = frame.snapshot
  const sorted = snap.sorted
  const n = (sorted ?? values).length
  const k = snap.k ?? 0
  const lowCount = snap.removedLow?.length ?? 0
  const highCount = snap.removedHigh?.length ?? 0
  const kept = snap.kept && sorted
  const toneOf = index => {
    if (!sorted) return 'input'
    if (index < lowCount || index >= n - highCount) return 'dropped'
    if (frame.position === index) return 'active'
    if (kept && index >= k && index < n - k) return 'kept'
    return 'sorted'
  }
  return <figure aria-label={`${sorted ? 'Sorted' : 'Input'} values, k is ${k}`} style={{ margin: '8px 0' }}>
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 3, height: MAX_HEIGHT + 22 }}>
      {(sorted ?? values).map((value, index) => {
        const tone = toneOf(index)
        return <div key={index} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: 18 }}>
          <span title={`${value}`} data-tone={tone} style={{
            display: 'block', width: 16, height: Math.max(4, Math.round((value / 1000) * MAX_HEIGHT)),
            borderRadius: 4,
            border: tone === 'dropped' ? '1px dashed var(--border)' : tone === 'active' ? '2px solid var(--primary)' : '1px solid var(--border)',
            background: tone === 'kept' ? 'var(--primary)' : tone === 'dropped' ? 'transparent' : tone === 'active' ? 'var(--surface)' : 'var(--surface)',
            opacity: tone === 'dropped' ? 0.4 : 1,
          }} />
          <small style={{ fontFamily: 'monospace', fontSize: 9 }}>{value}</small>
        </div>
      })}
    </div>
    <figcaption>
      {!sorted && <>Input order, {run.input.arr.length} values. k = {run.input.arr.length / 20}.</>}
      {sorted && frame.phase === 'sort' && <>Sorted from smallest (left) to largest (right). Both ends are now known positions.</>}
      {sorted && frame.phase === 'trim' && <>Trimming slot {frame.position}: bottom dropped {lowCount} of {k}, top dropped {highCount} of {k}.</>}
      {sorted && frame.phase === 'sum' && <>Summing slot {frame.position}. Running total {snap.total} over {frame.position - k + 1} kept values.</>}
      {sorted && frame.phase === 'done' && <>Total {snap.total} divided by {snap.kept.length} kept values = {snap.mean.toFixed(5)}.</>}
      {sorted && frame.phase === 'start' && <>k = {k}.</>}
    </figcaption>
  </figure>
}

export default function LearningScenes({ scene, run }) {
  const beats = getLearningSteps({ scene, run })
  const values = run?.input?.arr ?? []
  // Implementation scenes show one picture per matching frame. Concept scenes show the finished run.
  const frames = beats.some(beat => beat.step) ? beats.map(beat => beat.step) : (run ? [run.frames.at(-1)] : [])
  return <>
    {beats.map((beat, index) => <p key={index}>{beat.narration}</p>)}
    {values.length > 0 && frames.map((frame, index) => <Bars key={index} values={values} frame={frame} run={run} />)}
  </>
}
