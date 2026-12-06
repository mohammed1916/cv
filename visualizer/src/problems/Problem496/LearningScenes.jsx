// Scenes for the guided story. Every picture is drawn from the frames of the same run the walkthrough uses:
// nums2 tiles with the current index, the monotonic stack (bottom to top), the resolved pairs and the nums1 answers.

// Scene ids in walkthrough order, each mapped to the trace phase(s) it shows.
export const SCENE_PHASES = {
  'start-empty': ['start'],
  'scan-read': ['scan'],
  'resolve-pop': ['pop'],
  'push-wait': ['push'],
  'answer-lookup': ['answer'],
  'done-result': ['done'],
}

const SCENE_TITLES = {
  'start-empty': 'Empty map and stack',
  'scan-read': 'Read the next value',
  'resolve-pop': 'Resolve smaller waiting values',
  'push-wait': 'Push the value to wait',
  'answer-lookup': 'Answer each nums1 value',
  'done-result': 'Return the answers',
}

const CELL = {
  base: { minWidth: 44, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6, border: '1px solid var(--border)', display: 'inline-flex', flexDirection: 'column', alignItems: 'center', background: 'var(--surface)', color: 'var(--text)' },
  current: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
  done: { opacity: 0.6 },
  waiting: { borderColor: 'var(--primary)', fontWeight: 700 },
}

// nums2 as tiles. Positions before the current index have been read; the current tile is highlighted.
function ValueRow({ label, values, frame }) {
  const resolved = new Map(frame.resolved ?? [])
  const stack = frame.stack ?? []
  return <div aria-label={label} style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '6px 0' }}>
    {values.map((value, index) => {
      const read = frame.index !== null && frame.index !== undefined && index < frame.index
      const current = frame.index === index
      const waiting = read && stack.includes(value)
      const style = { ...CELL.base, ...(current ? CELL.current : {}), ...(read && !current ? CELL.done : {}), ...(waiting ? CELL.waiting : {}) }
      const settled = read && !waiting && resolved.has(value) ? `→ ${resolved.get(value)}` : ''
      return <span key={index} style={style}>
        <small style={{ fontSize: '0.7em' }}>{index}</small>
        <strong>{value}</strong>
        <small style={{ fontSize: '0.7em', minHeight: 12 }}>{settled}</small>
      </span>
    })}
  </div>
}

// The stack drawn bottom to top, so the top value is the one on the right.
function StackChips({ stack }) {
  if (!stack?.length) return <p><small>The stack is empty.</small></p>
  return <div aria-label="Stack bottom to top" style={{ display: 'flex', gap: 4, alignItems: 'center', flexWrap: 'wrap' }}>
    <span>Stack (top on right):</span>
    {stack.map((value, index) => <span key={index} className="guided-learning__piece" style={{ fontFamily: 'monospace', fontWeight: index === stack.length - 1 ? 700 : 400 }}>{value}</span>)}
  </div>
}

// The comparison that decides whether the top value is popped.
function Comparison({ compare }) {
  if (!compare) return null
  return <p>
    <output>{compare.left.label}: {compare.left.value}</output> {compare.op} <output>{compare.right.label}: {compare.right.value}</output>. {compare.verdict}
  </p>
}

// Answers for nums1, filled in as the answer frames arrive.
function AnswerRow({ nums1, answers }) {
  return <div aria-label="Answers for nums1" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', margin: '6px 0' }}>
    {nums1.map((x, index) => {
      const known = answers && index < answers.length
      return <span key={index} style={{ ...CELL.base, minWidth: 56 }}>
        <small style={{ fontSize: '0.7em' }}>nums1 value</small>
        <strong>{x}</strong>
        <span>→ {known ? answers[index] : '?'}</span>
      </span>
    })}
  </div>
}

// One beat of a scene: the picture of that frame, its reason, and its message.
function Beat({ run, frame }) {
  const { nums1, nums2 } = run.input
  return <figure style={{ margin: '8px 0' }}>
    {frame.phase === 'answer' || frame.phase === 'done'
      ? <AnswerRow nums1={nums1} answers={frame.answers} />
      : <ValueRow label="nums2 values" values={nums2} frame={frame} />}
    <StackChips stack={frame.stack} />
    <Comparison compare={frame.compare} />
    <figcaption>{frame.why}</figcaption>
  </figure>
}

// Frames of one scene, drawn in order. A scene whose phase never runs for this input says so.
function framesFor(run, sceneId) {
  const phases = SCENE_PHASES[sceneId] ?? []
  return run.frames.filter(frame => phases.includes(frame.phase))
}

export function getLearningSteps({ scene, run }) {
  if (!run || !SCENE_PHASES[scene.id]) return []
  return framesFor(run, scene.id).map(frame => ({ title: scene.title, narration: frame.why, frame }))
}

export default function LearningScenes({ scene, run }) {
  const title = SCENE_TITLES[scene.id] ?? scene.title
  const frames = framesFor(run, scene.id)
  if (!frames.length) return <p>This step does not run for the current input.</p>
  return <section aria-label={title}>
    <h4 style={{ margin: '0 0 4px' }}>{title}</h4>
    <ol style={{ paddingLeft: 18, margin: 0 }}>{frames.map((frame, index) => <li key={index}>
      <Beat run={run} frame={frame} />
    </li>)}</ol>
  </section>
}
