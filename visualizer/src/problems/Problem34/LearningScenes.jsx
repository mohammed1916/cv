// Guided-learning scenes for Problem 34. Every picture is drawn from the same trace frames the solver emits,
// so each scene matches the pseudocode line it names. Narration is original wording.

const SCENE_PHASES = {
  setup: ['init'],
  'left-search': ['first_mid', 'first_move'],
  'left-found': ['first_found'],
  'right-search': ['last_start', 'last_mid', 'last_move'],
  result: ['done'],
}

const SCENE_TITLES = {
  setup: 'Set the search window',
  'left-search': 'Find the first position',
  'left-found': 'Fix the first position',
  'right-search': 'Find the last position',
  result: 'Return the range',
}

const SCENE_TEXT = {
  setup: 'Both searches start with a half-open window [lo, hi) that covers every index. Halving the window each time keeps the work logarithmic.',
  'left-search': 'Each step reads the middle value. A value below the target moves lo past it; any other value moves hi down to it, because it could be the first match.',
  'left-found': 'When lo meets hi, the window is empty. The index lo is the first position whose value is not below the target, and it holds the target only if the value there matches.',
  'right-search': 'The second search starts at the first position and asks where the run of the target ends. A value at most the target moves lo right; a larger value moves hi left.',
  result: 'After the right search, lo is one past the last matching index, so lo - 1 is the last position. The answer pairs the two positions, or returns [-1, -1] when the target is absent.',
}

const LEFT = 'left'
const RIGHT = 'right'

const inWindow = (frame, index) => frame.lo !== null && frame.hi !== null && index >= frame.lo && index < frame.hi

// Draws the sorted values with the current window, the midpoint, and the boundaries found so far.
export default function FindFirstLastLearningScene({ run, step, scene }) {
  const { nums, target } = run.input
  const frame = step ?? run.frames[0]
  const side = frame.phase.startsWith('first') ? LEFT : frame.phase.startsWith('last') ? RIGHT : null
  const verdict = frame.compare?.verdict
  return <div className="ffl-learn" aria-label={scene ? SCENE_TITLES[scene] : 'Search window'}>
    <p className="ffl-learn-summary">
      Target <strong>{target}</strong>
      {side ? `, ${side === LEFT ? 'left' : 'right'}-boundary search` : ''}.
      {frame.why ? ` ${frame.why}` : ''}
    </p>
    {nums.length === 0 ? <p>The list is empty, so the window is already closed.</p> : null}
    <div className="ffl-learn-track" role="list" aria-label="Sorted values">
      {nums.map((value, index) => {
        const marks = []
        if (index === frame.mid) marks.push('mid')
        if (index === frame.lo && frame.lo !== null) marks.push('lo')
        if (index === frame.hi && frame.hi !== null) marks.push('hi')
        const classes = ['ffl-learn-cell']
        if (inWindow(frame, index)) classes.push('ffl-learn-cell--window')
        if (index === frame.mid) classes.push('ffl-learn-cell--mid')
        if (index === frame.first) classes.push('ffl-learn-cell--first')
        if (index === frame.last) classes.push('ffl-learn-cell--last')
        return <div key={index} role="listitem" className={classes.join(' ')} aria-label={`index ${index}, value ${value}`}>
          <span className="ffl-learn-value">{value}</span>
          <span className="ffl-learn-index">{index}</span>
          <span className="ffl-learn-marks">{marks.join(' ')}</span>
        </div>
      })}
    </div>
    {verdict ? <p className="ffl-learn-verdict">{frame.compare.left.label} = {String(frame.compare.left.value)} {frame.compare.op} {frame.compare.right.label.toLowerCase()} {String(frame.compare.right.value)}. {verdict}</p> : null}
    <p className="ffl-learn-bounds">
      lo = {frame.lo ?? '-'}, hi = {frame.hi ?? '-'} (hi is exclusive)
      {' · '}first: {frame.first ?? 'not yet'}
      {' · '}last: {frame.last ?? 'not yet'}
    </p>
    <style>{`
      .ffl-learn{display:flex;flex-direction:column;gap:10px}
      .ffl-learn-summary,.ffl-learn-bounds,.ffl-learn-verdict{margin:0;font-size:12px;color:var(--text-muted,#4b5563)}
      .ffl-learn-track{display:flex;flex-wrap:wrap;gap:4px;padding:8px;border-radius:6px;background:var(--surface,#f9fafb)}
      .ffl-learn-cell{display:flex;flex-direction:column;align-items:center;min-width:34px;padding:4px 6px;border:1px solid var(--border,#d1d5db);border-radius:4px;background:#fff;color:#111827;font-size:12px}
      .ffl-learn-cell--window{background:#eff6ff;border-color:#93c5fd}
      .ffl-learn-cell--mid{border:2px solid #b45309}
      .ffl-learn-cell--first{border:2px solid #16a34a;background:#dcfce7}
      .ffl-learn-cell--last{border:2px solid #7c3aed;background:#ede9fe}
      .ffl-learn-value{font-weight:600}
      .ffl-learn-index{color:#6b7280;font-size:10px}
      .ffl-learn-marks{min-height:14px;font-size:10px;font-weight:700;color:#b45309}
    `}</style>
  </div>
}

// One step per trace frame that belongs to the scene. Frames carry their own narration (message and why).
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const phases = SCENE_PHASES[scene?.id]
  if (!phases) return []
  const frames = run.frames.filter(frame => phases.includes(frame.phase))
  return frames.map(frame => ({
    title: SCENE_TITLES[scene.id],
    narration: `${SCENE_TEXT[scene.id]} ${frame.message}`,
    frame,
  }))
}

export const LEARNING_SCENE_IDS = Object.keys(SCENE_PHASES)
