// Guided-story scenes for Problem 754. Every beat wraps one real trace frame from buildTrace, so the picture,
// the narration and the highlighted code line all describe the same moment of the loop.

// Scene ids that map onto one trace phase. Unknown scenes fall back to scene.phase / scene.phases, then to every frame.
const SCENE_PHASES = {
  'problem-input-output': ['start'],
  'symmetry': ['start'],
  'start': ['start'],
  'check-sum': ['check'],
  'check': ['check'],
  'take-step': ['step'],
  'step': ['step'],
  'done-return': ['done'],
  'done': ['done'],
  'problem-expected-answer': ['done'],
}

function phasesFor(scene) {
  if (!scene) return null
  if (SCENE_PHASES[scene.id]) return SCENE_PHASES[scene.id]
  if (Array.isArray(scene.phases)) return scene.phases
  if (typeof scene.phase === 'string') return [scene.phase]
  return null
}

// Independently written narration, filled in from the frame's own values.
function narrate(frame) {
  const { phase, k, total, goal } = frame
  const over = total - goal
  if (phase === 'start') return {
    title: 'Fold the target onto the positive side',
    narration: `A walk to a negative spot is the mirror image of a walk to the matching positive spot, so we only aim for ${goal}. No steps are taken yet: k is 0 and the sum is 0.`,
  }
  if (phase === 'check') {
    if (!frame.reached) return {
      title: `Check after ${k} step${k === 1 ? '' : 's'}: too short`,
      narration: `${k === 0 ? 'With no steps taken the sum is 0' : `Going right every time gives at most ${total}`}, which is less than ${goal}. No choice of directions can reach the goal yet, so the loop takes another step.`,
    }
    if (!frame.parityOk) return {
      title: `Check after ${k} steps: odd overshoot`,
      narration: `The sum ${total} passes ${goal} by ${over}. Turning one step of size j around lowers the sum by 2j, an even amount, so an odd gap of ${over} can never be closed. Keep walking.`,
    }
    return {
      title: `Check after ${k} step${k === 1 ? '' : 's'}: even overshoot`,
      narration: over === 0
        ? `The sum ${total} lands exactly on ${goal}, so every step can go right and the loop ends.`
        : `The sum ${total} passes ${goal} by ${over}, an even gap. Turning the step of size ${over / 2} around removes exactly ${over}, so the loop ends.`,
    }
  }
  if (phase === 'step') return {
    title: `Take step ${k}`,
    narration: `Step ${k} adds ${k} to the sum, which becomes ${total}. Then the loop condition is tested again.`,
  }
  return {
    title: `Answer: ${k} moves`,
    narration: over === 0
      ? `All ${k} steps point right and land on ${goal}. Fewer steps cannot even reach ${goal}, or leave an odd gap, so ${k} is the minimum.`
      : `Walk all ${k} steps to the right except step ${over / 2}, which points left. The sum drops from ${total} to ${goal}, and ${k} is the minimum.`,
  }
}

export function getLearningSteps({ scene, run } = {}) {
  const frames = run?.frames
  if (!Array.isArray(frames) || frames.length === 0) return []
  const phases = phasesFor(scene)
  const picked = phases ? frames.filter(frame => phases.includes(frame.phase)) : frames
  return picked.map(frame => ({ ...narrate(frame), frame, step: frame }))
}

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' }

// Steps drawn as arrows on a number line. On the final frame the step of size overshoot/2 points left.
function WalkLine({ frame }) {
  const k = frame.k
  const goal = frame.goal
  const over = frame.total - goal
  const flip = frame.phase === 'done' && over > 0 ? over / 2 : 0
  const span = Math.max(frame.total, goal, 1)
  const width = 520
  const pad = 20
  const x = v => pad + (v / span) * (width - 2 * pad)
  const shown = Math.min(k, 40)
  const rowH = shown > 20 ? 6 : 12
  let pos = 0
  const arrows = []
  for (let j = 1; j <= k; j++) {
    const next = j === flip ? pos - j : pos + j
    if (j > k - shown) arrows.push({ j, from: pos, to: next })
    pos = next
  }
  const height = 50 + arrows.length * rowH
  return <svg role="img" aria-label="Walk on a number line" viewBox={`0 0 ${width} ${height}`} style={{ width: '100%', maxWidth: width }}>
    <line x1={pad} y1={30} x2={width - pad} y2={30} stroke="var(--text-muted)" />
    <line x1={x(0)} y1={22} x2={x(0)} y2={38} stroke="var(--text)" />
    <text x={x(0)} y={16} fontSize="11" textAnchor="middle" fill="var(--text)">0</text>
    <line x1={x(goal)} y1={20} x2={x(goal)} y2={40} stroke="var(--primary)" strokeWidth="3" />
    <text x={x(goal)} y={14} fontSize="11" textAnchor="middle" fill="var(--primary)">goal {goal}</text>
    {arrows.map((a, i) => {
      const y = 46 + i * rowH
      const left = a.j === flip
      return <g key={a.j}>
        <line x1={x(a.from)} y1={y} x2={x(a.to)} y2={y} stroke={left ? 'var(--danger, #c2410c)' : 'var(--text)'} strokeWidth={left ? 3 : 1.5} />
        <circle cx={x(a.to)} cy={y} r="2.5" fill={left ? 'var(--danger, #c2410c)' : 'var(--text)'} />
        {rowH >= 12 && <text x={Math.max(x(a.from), x(a.to)) + 4} y={y + 4} fontSize="10" fill="var(--text-muted)">{left ? `-${a.j}` : `+${a.j}`}</text>}
      </g>
    })}
  </svg>
}

export default function LearningScenes({ scene, beat, run, step }) {
  const frame = beat?.frame ?? step ?? getLearningSteps({ scene, run }).at(-1)?.frame
  if (!frame) return beat ? <p>{beat.narration}</p> : null
  const over = frame.total - frame.goal
  return <div style={{ display: 'grid', gap: 10 }}>
    {beat && <p style={{ margin: 0 }}>{beat.narration}</p>}
    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
      <span style={chip}>k = {frame.k}</span>
      <span style={chip}>sum = {frame.total}</span>
      <span style={chip}>goal = {frame.goal}</span>
      {over >= 0 && <span style={chip}>overshoot = {over} ({over % 2 === 0 ? 'even' : 'odd'})</span>}
    </div>
    <WalkLine frame={frame} />
    {frame.compare && <p aria-label="Comparison" style={{ margin: 0 }}>
      <strong>{frame.compare.left.label} {frame.compare.op} {frame.compare.right.label}</strong>: {frame.compare.left.value} {frame.compare.op} {frame.compare.right.value}. {!frame.reached ? 'Still short, so the loop continues.' : frame.parityOk ? 'The overshoot is even, so the loop stops.' : 'The overshoot is odd, so the loop continues.'}
    </p>}
  </div>
}
