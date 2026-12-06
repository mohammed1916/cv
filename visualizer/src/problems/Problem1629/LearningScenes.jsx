import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

export { getLearningSteps }

// Timeline: each press is a bar from the previous release (or 0) to its own release.
// The bar width is the press duration, so the comparison the scan makes is visible.
function PressTimeline({ run, activeIndex, bestIndex }) {
  const { releaseTimes, keysPressed } = run.input
  const span = Math.max(...releaseTimes, 1)
  return <div aria-label="Press timeline" style={{ margin: '8px 0' }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontFamily: 'monospace', fontSize: 12 }}>
      <span style={{ width: 28 }}>0</span>
      <span style={{ flex: 1 }} />
      <span>{releaseTimes[releaseTimes.length - 1]}</span>
    </div>
    {releaseTimes.map((release, i) => {
      const start = i === 0 ? 0 : releaseTimes[i - 1]
      const left = (start / span) * 100
      const width = Math.max(((release - start) / span) * 100, 1.5)
      const active = i === activeIndex
      const best = i === bestIndex
      return <div key={i} style={{ position: 'relative', height: 22, margin: '3px 0', background: 'var(--surface)', borderRadius: 4 }}>
        <span style={{
          position: 'absolute', left: `${left}%`, width: `${width}%`, top: 0, bottom: 0, borderRadius: 4,
          border: '1px solid var(--border)',
          background: best ? 'var(--primary)' : active ? 'var(--accent, #f5b942)' : 'var(--surface-2, #e5e7eb)',
          color: best ? 'var(--on-primary, #fff)' : 'var(--text)',
          fontFamily: 'monospace', fontSize: 12, lineHeight: '22px', paddingLeft: 4, overflow: 'hidden', whiteSpace: 'nowrap',
        }}>{keysPressed[i]} {run.durations[i]}</span>
      </div>
    })}
  </div>
}

// Press table: one row per press, with the duration that the scan compares.
function PressTable({ run, activeIndex }) {
  const { releaseTimes, keysPressed } = run.input
  return <table className="guided-table">
    <thead><tr><th>Press</th><th>Key</th><th>Released at</th><th>Lasted</th></tr></thead>
    <tbody>{releaseTimes.map((release, i) => <tr key={i} aria-current={i === activeIndex ? 'step' : undefined}>
      <td>{i + 1}</td><td>{keysPressed[i]}</td><td>{release}</td><td>{run.durations[i]}</td>
    </tr>)}</tbody>
  </table>
}

// Index of the press currently holding the stored best, as of the given trace index.
function bestIndexAt(run, index) {
  let best = 0
  for (const frame of run.frames) {
    if ((frame.phase === 'start' || frame.phase === 'update') && frame.index <= index) best = frame.index
  }
  return best
}

export default function LearningScenes({ scene, beat, run }) {
  // Edge scenes show their own example, so the edge is visible even on a different input.
  if (edgeExamples[scene.id]) {
    const edgeRun = buildTrace(parseInput(edgeExamples[scene.id]))
    const edgeBest = edgeRun.frames.filter(f => f.phase === 'update' || f.phase === 'start').at(-1)?.index ?? 0
    return <>
      <p>Example input: release times {edgeRun.input.releaseTimes.join(', ')}; keys {edgeRun.input.keysPressed}.</p>
      <PressTimeline run={edgeRun} activeIndex={-1} bestIndex={edgeBest} />
      <PressTable run={edgeRun} activeIndex={-1} />
      <p role="status">Answer: {edgeRun.result}</p>
    </>
  }
  if (beat?.step) {
    const { step } = beat
    const bestIndex = bestIndexAt(run, step.index)
    return <>
      <PressTimeline run={run} activeIndex={step.index} bestIndex={bestIndex} />
      <PressTable run={run} activeIndex={step.index} />
      <p role="status">Slowest so far: {step.snapshot.best} ({step.snapshot.bestDuration}).</p>
    </>
  }
  return <>
    <PressTimeline run={run} activeIndex={-1} bestIndex={-1} />
    <PressTable run={run} activeIndex={-1} />
  </>
}
