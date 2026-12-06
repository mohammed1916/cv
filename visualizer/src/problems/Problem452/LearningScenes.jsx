// Guided-story scenes for Problem 452. Each picture is drawn from frames of the same run the walkthrough uses.
// The balloons are drawn on one shared axis; the arrow is a line at its x position; covered balloons are green.

const PHASE_TEXT = {
  start: 'Each balloon is a horizontal interval [start,end]. An arrow shot at x pops every balloon whose interval contains x.',
  sorted: 'Sorting by right end puts the balloon that ends earliest first. Its right end is the tightest place an arrow can go.',
  first_arrow: 'The first arrow goes at the right end of the earliest-ending balloon.',
  checking: 'Each later balloon is compared with the current arrow. Its start decides whether the same arrow still reaches it.',
  overlap: 'The balloon starts at or before the arrow and ends at or after it, so the same arrow pops it too.',
  new_arrow: 'The balloon starts after the arrow, so no arrow in use reaches it. Shoot a new arrow at its right end.',
  done: 'Every balloon has been checked. The number of arrows shot is the answer.',
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const frames = run.frames.filter(frame => frame.phase === scene.id)
  if (frames.length) return frames.map(frame => ({ title: scene.title, narration: `${PHASE_TEXT[scene.id] ?? ''} ${frame.message}`.trim(), frame }))
  return PHASE_TEXT[scene.id] ? [{ title: scene.title, narration: PHASE_TEXT[scene.id] }] : []
}

// One frame drawn as a number line: every balloon as a bar, the arrow as a red line.
function BalloonLine({ frame }) {
  const balloons = frame.balloons
  const lo = Math.min(...balloons.map(([start]) => start), frame.arrow ?? Infinity)
  const hi = Math.max(...balloons.map(([, end]) => end), frame.arrow ?? -Infinity)
  const span = Math.max(1, hi - lo)
  const pct = x => `${((x - lo) / span) * 100}%`
  const covered = new Set(frame.sorted ? frame.group : [])
  return <div aria-label={`Balloons after ${frame.phase} step`} style={{ margin: '8px 0' }}>
    {balloons.map(([start, end], i) => {
      const current = i === frame.current
      const hit = covered.has(i)
      const background = current ? 'var(--warning, #fef08a)' : hit ? 'var(--success, #86efac)' : 'var(--primary)'
      return <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, height: 24 }}>
        <span style={{ width: 80, flex: 'none', textAlign: 'right', fontFamily: 'monospace', fontSize: '0.8em' }}>[{start},{end}]</span>
        <div style={{ position: 'relative', flex: 1, height: '100%', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 4 }}>
          <div style={{ position: 'absolute', top: 4, height: 14, left: pct(start), width: `${((end - start) / span) * 100}%`, borderRadius: 3, background, opacity: current || hit ? 1 : 0.7 }} />
          {frame.arrow !== null && <div style={{ position: 'absolute', top: 0, bottom: 0, left: pct(frame.arrow), width: 2, background: '#dc2626' }} />}
        </div>
      </div>
    })}
    <div style={{ display: 'flex', justifyContent: 'space-between', paddingLeft: 88, fontSize: '0.75em' }}>
      <span>{lo}</span><span>{hi}</span>
    </div>
    <p style={{ margin: '4px 0 0' }}>
      Arrows shot so far: <output>{frame.arrows}</output>
      {frame.arrow !== null ? <> , last arrow at x = <output>{frame.arrow}</output></> : null}
    </p>
  </div>
}

// The comparison the code makes: the balloon start against the arrow position.
function Compare({ compare }) {
  return <p style={{ margin: '4px 0' }}>
    {compare.left.label} <output>{compare.left.value}</output> {compare.op} {compare.right.label.toLowerCase()} <output>{compare.right.value}</output>. {compare.verdict}
  </p>
}

export default function LearningScenes({ scene, run }) {
  const frames = run ? run.frames.filter(frame => frame.phase === scene.id) : []
  const text = PHASE_TEXT[scene.id] ?? scene.title
  if (!frames.length) return <p>{text}{run ? ' This step does not run for the current input.' : ''}</p>
  return <>
    <p>{text}</p>
    <ol>{frames.map((frame, k) => <li key={k}>
      <BalloonLine frame={frame} />
      <p>{frame.message}</p>
      {frame.compare && <Compare compare={frame.compare} />}
    </li>)}</ol>
  </>
}
