// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { getLearningSteps, EDGE_EXAMPLES, SCENE_TEXT } from './learningSteps.js'

export { getLearningSteps }

// The buildings as bars. The pointer marks the current building; the climb just taken is outlined.
function BuildingBars({ heights, index = 0, climbFrom = -1, passedTo = -1, paid = null }) {
  const max = Math.max(...heights, 1)
  return <figure aria-label="Building heights" style={{ margin: '8px 0' }}>
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 6, height: 120 }}>
      {heights.map((h, i) => {
        const current = i === index
        const climb = i === climbFrom || i === index && climbFrom >= 0
        return <div key={i} style={{ flex: 1, textAlign: 'center', fontFamily: 'monospace' }}>
          <div style={{
            height: `${Math.round((h / max) * 100)}%`, borderRadius: 4,
            background: current ? 'var(--primary)' : i <= passedTo ? 'var(--border)' : 'var(--surface)',
            border: climb ? '2px solid var(--primary)' : '1px solid var(--border)',
          }} />
          <small>{h}</small>
          <div aria-hidden="true">{current ? '^' : ''}</div>
          <small>{i}</small>
        </div>
      })}
    </div>
    <figcaption>
      Building {index}{climbFrom >= 0 ? `, climbed from building ${climbFrom}` : ''}.
      {paid !== null ? ` Paid ${paid} bricks.` : ''}
    </figcaption>
  </figure>
}

// The heap of climbs that hold ladders; the smallest sits on top (left).
function LadderHeap({ items }) {
  if (!items?.length) return <small>No climbs hold a ladder yet.</small>
  return <div aria-label="Ladder holders" style={{ display: 'flex', gap: 4, alignItems: 'center', flexWrap: 'wrap' }}>
    <span>Ladder holders (smallest first):</span>
    {items.map((d, i) => <span key={i} className="guided-learning__piece" style={{ fontFamily: 'monospace' }}>{d}</span>)}
  </div>
}

function Counters({ snapshot }) {
  return <dl style={{ display: 'flex', gap: 16 }}>
    <div><dt>Bricks left</dt><dd>{snapshot.bricks}</dd></div>
    <div><dt>Ladders</dt><dd>{snapshot.ladders}</dd></div>
  </dl>
}

// One frame of the walk: the bars, the heap and the counters, all from the frame's own fields.
function FrameVisual({ run, step }) {
  const { heights } = run.input
  const index = step.index ?? 0
  const climbed = step.phase === 'climb' || step.phase === 'ladder' || step.phase === 'stop'
  const from = climbed && index > 0 ? index - 1 : -1
  return <>
    <BuildingBars heights={heights} index={index} climbFrom={from} passedTo={index - 1}
      paid={step.diff !== undefined && step.phase === 'ladder' && step.snapshot.paid !== undefined ? step.snapshot.paid : null} />
    <LadderHeap items={step.snapshot.heap} />
    <Counters snapshot={step.snapshot} />
  </>
}

export default function LearningScenes({ scene, run }) {
  const beats = getLearningSteps({ scene, run })
  const isEdge = scene.id in EDGE_EXAMPLES
  return <>
    {!beats.length && <p>{SCENE_TEXT[scene.id]}</p>}
    {beats.map((beat, i) => <section key={i}>
      <p>{beat.narration}</p>
      {beat.step && run && <FrameVisual run={run} step={beat.step} />}
    </section>)}
    {!beats.length && run && run.frames?.[0] && <FrameVisual run={run} step={run.frames[0]} />}
    {isEdge && run && <p role="status">Example: heights {run.input.heights.join(', ')}, bricks {run.input.bricks}, ladders {run.input.ladders}. Furthest building: {run.result}.</p>}
  </>
}
