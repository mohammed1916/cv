// Guided-learning scenes for Problem 473. Each scene shows the trace frames of one kind of decision,
// so every picture is drawn from the same run the walkthrough uses and follows the code line it belongs to.

// Scene id -> the trace phases it shows, and a short lead-in for the scene.
export const SCENES = {
  'total-check': { phases: ['setup'], text: 'Add the stick lengths. Four equal sides need a total that divides evenly by four, and each side then has the total divided by four.' },
  'reject-early': { phases: ['reject'], text: 'Two checks stop the search before any placement: a total that does not divide by four, and a stick longer than one side.' },
  'sort-longest-first': { phases: ['sorted'], text: 'The sticks are sorted longest first. A long stick that does not fit shows up early, so the search fails sooner.' },
  'place-stick': { phases: ['try'], text: 'Take the next stick and try each side in turn. A side accepts it only if the side stays within the target length.' },
  'undo-dead-end': { phases: ['undo'], text: 'If the rest of the sticks cannot be placed after this choice, the stick is taken back off that side and the next side is tried.' },
  'skip-empty-side': { phases: ['skip'], text: 'Two empty sides are interchangeable. If an empty side has already failed for this stick, the other empty sides would fail the same way, so the loop stops.' },
  'square-found': { phases: ['success'], text: 'Every stick has a side and each side has reached the target, so the sticks form a square.' },
  'finish': { phases: ['done'], text: 'The answer is true when a full placement was found, and false when every placement was tried.' },
}

const CHIP = {
  display: 'inline-block', minWidth: 28, textAlign: 'center', fontFamily: 'monospace', padding: '4px 8px',
  borderRadius: 6, border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)',
}
const CURRENT = { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 }
const PLACED = { background: 'var(--surface2, var(--surface))', color: 'var(--text)', opacity: 0.8 }

// The four sides as bars against the target length. The side changed by this frame is outlined.
function SideBars({ sides, target, active }) {
  const scale = Math.max(target, 1)
  return <div aria-label="Four sides" style={{ display: 'grid', gap: 6, margin: '8px 0' }}>
    {sides.map((length, index) => {
      const full = length === target && target > 0
      return <div key={index} style={{
        border: '1px solid var(--border)', borderRadius: 6, padding: 6,
        outline: index === active ? '2px solid var(--primary)' : 'none',
      }}>
        <div style={{ fontFamily: 'monospace', fontSize: 12 }}>
          Side {index + 1}: {length} of {target}{full ? ' (full)' : ''}
        </div>
        <div style={{ height: 12, marginTop: 4, borderRadius: 3, background: 'var(--surface)', overflow: 'hidden' }}>
          <div style={{
            width: `${Math.min(100, (length / scale) * 100)}%`, height: '100%',
            background: full ? '#22c55e' : 'var(--primary)',
          }} />
        </div>
      </div>
    })}
  </div>
}

// The sticks in longest-first order. Sticks before k are placed; the stick at k is the current one.
function StickRow({ ordered, k }) {
  const hasK = k !== null && k !== undefined
  return <div aria-label="Sticks, longest first" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0' }}>
    {ordered.map((value, index) => {
      const current = hasK && index === k
      const placed = hasK && index < k
      return <span key={index} style={{ ...CHIP, ...(current ? CURRENT : placed ? PLACED : null) }}>
        {value}
      </span>
    })}
  </div>
}

// The comparison the code line makes, written out with its values.
function Comparison({ compare }) {
  if (!compare) return null
  return <p aria-label="Comparison" style={{ fontFamily: 'monospace', margin: '6px 0' }}>
    {compare.left.label}: {compare.left.value} {compare.op} {compare.right.label}: {compare.right.value}. {compare.verdict}
  </p>
}

function FrameView({ frame }) {
  return <>
    <SideBars sides={frame.sides} target={frame.target} active={frame.side ?? -1} />
    <StickRow ordered={frame.ordered} k={frame.k} />
    <Comparison compare={frame.compare} />
    {frame.message && <p>{frame.message}</p>}
  </>
}

// Narration for each frame of the scene. The frame's own explanation is used, so the text matches the step.
export function getLearningSteps({ scene, run }) {
  const spec = SCENES[scene?.id]
  if (!spec || !run?.frames) return []
  return run.frames
    .filter(frame => spec.phases.includes(frame.phase))
    .map(frame => ({ title: scene.title, narration: frame.why, frame }))
}

export default function LearningScenes({ scene, run }) {
  const spec = SCENES[scene?.id]
  if (!spec) return <p>{scene?.description ?? scene?.title ?? ''}</p>
  const frames = run?.frames?.filter(frame => spec.phases.includes(frame.phase)) ?? []
  if (!frames.length) return <>
    <p>{spec.text}</p>
    <p>This step does not run for the current input.</p>
  </>
  return <>
    <p>{spec.text}</p>
    <ol style={{ paddingLeft: 0, listStyle: 'none', margin: 0 }}>
      {frames.map((frame, index) => <li key={index} style={{ marginBottom: 10 }}>
        <FrameView frame={frame} />
      </li>)}
    </ol>
  </>
}
