// Scenes for the guided story. Pictures are drawn from the same trace the walkthrough uses.

const SIGN = n => (n < 0 ? '-' : '+')

// The running fraction as a stacked numerator over denominator, with a note under it.
function Fraction({ num, den, label }) {
  return <div role="img" aria-label={`${label}: ${num} over ${den}`} style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center', minWidth: 72, padding: '6px 10px', fontFamily: 'monospace', color: 'var(--text)', border: '1px solid var(--border)', background: 'var(--surface)' }}>
    <span>{num}</span>
    <span style={{ width: '100%', borderTop: '2px solid var(--text)' }} />
    <span>{den}</span>
  </div>
}

// The cross multiplication for one term: the old accumulator and the new term are scaled to a shared denominator.
function CrossStep({ frame }) {
  const { term } = frame
  return <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
    <Fraction num={frame.unreducedNum} den={frame.unreducedDen} label="Unreduced sum" />
    <span>from {term.n}/{term.d} added to the running total</span>
  </div>
}

function Reduction({ frame }) {
  return <p>
    The numerator and denominator share a divisor of <strong>{frame.gcd}</strong>, so dividing both gives <strong>{frame.num}/{frame.den}</strong>.
  </p>
}

export default function LearningScenes({ scene, beat, run: sceneRun }) {
  const run = beat?.run ?? sceneRun
  const frame = beat?.frame ?? beat?.step
  if (!run) return <p>Enter valid input to see this scene.</p>
  if (frame?.phase === 'start') {
    return <div>
      <Fraction num={frame.num} den={frame.den} label="Starting total" />
      <p>{beat?.narration}</p>
    </div>
  }
  if (frame?.phase === 'add' && frame.term) {
    return <div>
      <p>Term {SIGN(frame.term.n)}{Math.abs(frame.term.n)}/{frame.term.d}</p>
      {scene?.id === 'update'
        ? <><Reduction frame={frame} /><Fraction num={frame.num} den={frame.den} label="Reduced total" /></>
        : <CrossStep frame={frame} />}
      <p>{beat?.narration}</p>
    </div>
  }
  if (frame?.phase === 'done') {
    return <div>
      <Fraction num={frame.num} den={frame.den} label="Result" />
      <p role="status">Result: <strong>{frame.result}</strong></p>
    </div>
  }
  return <p role="status">{beat?.narration ?? 'Nothing to show for this step.'}</p>
}

// Beats come from the trace frames. "start" shows 0/1, "inspect" shows each term's cross multiplication,
// "update" shows the divide-by-gcd reduction of the same terms, and "done" shows the returned fraction.
export function getLearningSteps({ scene, run }) {
  if (!scene || !run) return []
  const frames = run.frames
  const byPhase = phase => frames.filter(frame => frame.phase === phase)
  const termFrames = byPhase('add')
  const describe = (frame) => {
    if (frame.phase === 'start') return 'Start with 0/1, the empty sum. Every later step starts from this total.'
    if (frame.phase === 'done') return `The fraction is fully reduced, so the answer is ${frame.result}, with a positive denominator.`
    return `Term ${frame.term.n}/${frame.term.d} is folded in by cross multiplication, which keeps every value an exact integer.`
  }
  switch (scene.id) {
    case 'start':
      return byPhase('start').map(frame => ({ title: scene.title, narration: describe(frame), frame }))
    case 'inspect':
      return termFrames.map(frame => ({
        title: scene.title,
        narration: `Cross multiply: ${frame.term.n}/${frame.term.d} gives numerator ${frame.unreducedNum} over denominator ${frame.unreducedDen} before any division.`,
        frame,
      }))
    case 'update':
      return termFrames.map(frame => ({
        title: scene.title,
        narration: `Divide both parts by their greatest common divisor ${frame.gcd}, giving ${frame.num}/${frame.den}.`,
        frame,
      }))
    case 'done':
      return byPhase('done').map(frame => ({ title: scene.title, narration: describe(frame), frame }))
    default:
      return frames.map(frame => ({ title: scene.title, narration: describe(frame), frame }))
  }
}
