// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
// Scene ids are used by getLearningSteps; each implementation scene shows the trace frames of one phase.

const VISUAL_STONE_LIMIT = 60

const IMPLEMENTATION_PHASES = {
  'impl-start': 'init',
  'impl-pop': 'explore',
  'impl-skip': 'skip',
  'impl-reach': 'reach',
  'impl-found': 'found',
  'impl-not-found': 'not_found',
}

const IMPLEMENTATION_TEXT = {
  'impl-start': 'Start the stack with the state (stone 0, last jump 0).',
  'impl-pop': 'Pop the newest state from the stack and read its stone and its last jump.',
  'impl-skip': 'Check a candidate jump. It is skipped when it is not forward, when it lands off every stone, or when its state was already recorded.',
  'impl-reach': 'The candidate lands on a stone in a state that is new, so record the state and push it.',
  'impl-found': 'The popped stone is the last stone, so the answer is true.',
  'impl-not-found': 'The stack is empty and the last stone was never popped, so the answer is false.',
}

// Narration for every non-implementation scene. Each beat is two to three sentences.
export const SCENE_TEXT = {
  'input-stones': 'The input is a list of stone positions in strictly increasing order. The first stone is at position 0, where the frog starts, and the last stone is the goal.',
  'req-jump-window': 'If the previous jump had length k, the next jump may have length k-1, k or k+1. The first jump has no previous jump, so only length 1 can be tried from the start.',
  'req-landing': 'A jump only succeeds when it lands exactly on a listed stone. A landing spot with no stone is a dead end for that jump.',
  'chosen-strategy': 'Keep unexplored (stone, last jump) pairs on a stack and record each pair when it is first created. Each pair is explored at most once, so the search never repeats work.',
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const phase = IMPLEMENTATION_PHASES[scene.id]
  if (phase) {
    const frames = run.frames.filter(frame => frame.phase === phase)
    return frames.map(frame => ({ title: scene.title, narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.why}`, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

const chip = (extra = {}) => ({
  display: 'inline-flex', alignItems: 'center', justifyContent: 'center', minWidth: 30, padding: '4px 6px',
  borderRadius: 999, border: '1px solid var(--border)', fontFamily: 'monospace', fontSize: 12,
  background: 'var(--surface)', color: 'var(--text)', ...extra,
})

const HOT = { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 }
const TARGET = { border: '2px solid #f59e0b', background: '#fef3c7', color: '#0f172a', fontWeight: 700 }
const MISS = { border: '1px dashed var(--border)', opacity: 0.6 }

// The stones in order. The current stone is filled, the candidate landing is outlined, and a candidate
// that hits no stone is shown as a dashed note instead of a chip.
function StoneRow({ stones, current, target }) {
  const shown = stones.slice(0, VISUAL_STONE_LIMIT)
  const set = new Set(stones)
  return <div aria-label="Stones in order" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', alignItems: 'center', margin: '8px 0' }}>
    {shown.map((stone, index) => <span key={index} style={chip(stone === current ? HOT : stone === target ? TARGET : {})}>{stone}</span>)}
    {stones.length > VISUAL_STONE_LIMIT && <small>and {stones.length - VISUAL_STONE_LIMIT} more stones</small>}
    {target != null && !set.has(target) && <small style={{ color: 'var(--text-muted)' }}>position {target} has no stone</small>}
  </div>
}

function StateList({ label, items, emptyText, highlightLast }) {
  if (!items?.length) return <small>{emptyText}</small>
  return <div aria-label={label} style={{ display: 'flex', gap: 4, flexWrap: 'wrap', alignItems: 'center' }}>
    <span>{label}:</span>
    {items.map((state, index) => <span key={`${index}-${state.pos}:${state.k}`}
      style={chip(highlightLast && index === items.length - 1 ? HOT : {})}>({state.pos}, {state.k})</span>)}
  </div>
}

// Shows the frame's current state, the jump under test, and the stack and recorded states at that moment.
function FrameView({ frame, run }) {
  const candidateText = frame.candidate == null ? null
    : frame.next == null ? `Candidate jump ${frame.candidate} is not a forward move.`
      : `Candidate jump ${frame.candidate} from stone ${frame.pos} lands at ${frame.next}.`
  return <>
    <StoneRow stones={run.input} current={frame.pos} target={frame.next} />
    {frame.k != null && <p>Current state: stone <output>{frame.pos}</output>, last jump <output>k = {frame.k}</output>. Candidates {frame.k - 1}, {frame.k}, {frame.k + 1}.</p>}
    {candidateText && <p>{candidateText}</p>}
    <p>{frame.message}</p>
    <StateList label="Stack (top last)" items={frame.stack} emptyText="stack is empty" highlightLast />
    <div style={{ height: 6 }} />
    <StateList label="Recorded states" items={frame.seen} emptyText="none recorded yet" highlightLast={frame.phase === 'reach'} />
  </>
}

// Shows the jump window on a few frames that test a candidate, so the k-1, k, k+1 rule is visible.
function JumpWindow({ run }) {
  const frame = run.frames.find(item => item.phase === 'explore' && item.k > 0) ?? run.frames[0]
  return <>
    <p>{SCENE_TEXT['req-jump-window']}</p>
    {frame && frame.k != null && frame.k > 0 && <p>In this run, the frame at stone {frame.pos} has last jump {frame.k}, so the candidates are {frame.k - 1}, {frame.k} and {frame.k + 1}.</p>}
  </>
}

export default function LearningScenes({ scene, run, beat }) {
  const id = scene.id

  if (IMPLEMENTATION_PHASES[id]) {
    const frame = beat?.frame
    if (!frame) return <p>This step does not run for the current input.</p>
    return <FrameView frame={frame} run={run} />
  }

  if (id === 'req-jump-window') return <JumpWindow run={run} />

  if (id === 'input-stones') return <>
    <p>{SCENE_TEXT[id]}</p>
    <StoneRow stones={run.input} current={0} target={null} />
  </>

  const text = SCENE_TEXT[id]
  return text ? <p>{text}</p> : null
}
