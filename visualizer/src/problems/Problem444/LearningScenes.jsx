// Guided-learning scenes for Sequence Reconstruction. Every picture is drawn from frames of the same run the walkthrough uses,
// except the two authored edge samples, which are traced with the same buildTrace.
import { buildTrace, parseInput } from './algorithm'

const SAMPLE_UNIQUE = '{"org":[2,1,3],"seqs":[[2,1,3]]}'
const SAMPLE_AMBIGUOUS = '{"org":[1,2,3],"seqs":[[1,2],[1,3]]}'

const SCENE_TEXT = {
  'input-output': 'The input is an object with org, a permutation of 1 to n, and seqs, a list of sequences. The question is whether org is the only shortest sequence that contains every seqs entry as a subsequence.',
  'expected-answer': 'The answer is true only when exactly one order fits all the sequences and that order is org. Two different orders that both fit make the answer false.',
  'chosen-strategy': 'Build the precedence edges from adjacent pairs, then remove available nodes one at a time. At every step there must be exactly one available node, and it must equal the next value of org. This takes O(n + total length) time.',
  'edge-unique': 'With the single sequence 2, 1, 3, the constraints fix the whole order. Each step has exactly one available node, so org = [2, 1, 3] is the only reconstruction.',
  'edge-ambiguous': 'With sequences [1, 2] and [1, 3], both 2 and 3 become available after 1. Either could come next, so org = [1, 2, 3] is not the only reconstruction.',
}

// Phase groups for the implementation scenes.
const IMPLEMENTATION_FILTERS = {
  'impl-check-values': frame => frame.phase === 'check_nodes',
  'impl-edges': frame => frame.phase === 'add_edge',
  'impl-available': frame => frame.phase === 'start_queue' || frame.phase === 'check_unique',
  'impl-place': frame => frame.phase === 'take' || frame.phase === 'match',
  'impl-reject': frame => frame.phase === 'reject',
  'impl-done': frame => frame.phase === 'done',
}

const IMPLEMENTATION_TEXT = {
  'impl-check-values': 'First the values are counted. The sequences must use exactly as many distinct values as org has, and every org value must appear in them.',
  'impl-edges': 'Each adjacent pair a, b in a sequence adds the edge a before b. The same edge is recorded only once, and b gains one unmet predecessor.',
  'impl-available': 'A node with no unmet predecessor is available. If more than one is available, the order is not forced, so the loop stops with a rejection.',
  'impl-place': 'The single available node is placed next. Its position must match org at the same index, and then its successors lose one predecessor each.',
  'impl-reject': 'The check fails here, so org is not the unique reconstruction.',
  'impl-done': 'Every value was placed in org order with exactly one choice at each step, so org is the unique reconstruction.',
}

const STYLE = {
  row: { display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center', margin: '6px 0' },
  chip: { minWidth: 28, textAlign: 'center', padding: '4px 8px', border: '2px solid var(--border)', borderRadius: 6, fontFamily: 'monospace', fontWeight: 700, background: 'var(--surface)', color: 'var(--text)' },
  placed: { background: '#ecfdf5', borderColor: '#10b981' },
  next: { borderStyle: 'dashed', borderColor: '#f59e0b' },
  avail: { background: '#dbeafe', borderColor: '#60a5fa' },
  many: { background: '#fee2e2', borderColor: '#dc2626' },
  edge: { padding: '2px 8px', borderRadius: 4, border: '1px solid var(--border)', background: 'var(--surface2)', fontFamily: 'monospace' },
  muted: { color: 'var(--text-muted)' },
}

// The org order: matched positions are green, the position being compared is dashed.
function OrgRow({ frame }) {
  return <div aria-label="Org order" style={STYLE.row}>
    <span style={STYLE.muted}>org:</span>
    {frame.org.map((v, index) => <span key={index} style={{
      ...STYLE.chip,
      ...(index < frame.pos ? STYLE.placed : {}),
      ...(index === frame.pos ? STYLE.next : {}),
    }}>{v}</span>)}
  </div>
}

// Available nodes right now. More than one is drawn in red because the order is then not forced.
function QueueRow({ frame }) {
  const many = frame.queue.length > 1
  return <div aria-label="Available nodes" style={STYLE.row}>
    <span style={STYLE.muted}>available:</span>
    {frame.queue.length === 0 ? <span style={STYLE.muted}>none</span>
      : frame.queue.map(v => <span key={v} style={{ ...STYLE.chip, ...STYLE.avail, ...(many ? STYLE.many : {}) }}>{v}</span>)}
  </div>
}

// Constraint edges and the unmet predecessor count of each node.
function ConstraintRow({ frame }) {
  const nodes = Object.keys(frame.indegree).map(Number).sort((a, b) => a - b)
  return <div aria-label="Constraints" style={STYLE.row}>
    {frame.edges.length === 0 ? <span style={STYLE.muted}>no constraints yet</span>
      : frame.edges.map(([a, b], index) => <span key={index} style={STYLE.edge}>{a} before {b}</span>)}
    <span style={{ ...STYLE.muted, marginLeft: 8 }}>
      {nodes.map(v => `${v}: ${frame.indegree[v]} pred.`).join(' | ')}
    </span>
  </div>
}

// The comparison used by the check, when the frame has one.
function CompareBox({ compare }) {
  if (!compare) return null
  return <p aria-label="Comparison" style={{ margin: '4px 0' }}>
    {compare.left.label} = <output>{compare.left.value}</output> {compare.op} {compare.right.label} = <output>{compare.right.value}</output>. {compare.verdict}
  </p>
}

function FrameView({ frame }) {
  return <li style={{ marginBottom: 10 }}>
    <p style={{ margin: '0 0 4px' }}><strong>Line {frame.activeLine}:</strong> {frame.message}</p>
    <OrgRow frame={frame} />
    <QueueRow frame={frame} />
    <ConstraintRow frame={frame} />
    <CompareBox compare={frame.compare} />
  </li>
}

// Shows the org row, the queue and the edges for one run's frames. Only the frames for this scene are listed.
function SceneFrames({ frames, label }) {
  if (!frames.length) return <p>This step does not run for the current input.</p>
  return <div aria-label={label}>
    <ol style={{ paddingLeft: 18, margin: 0 }}>{frames.map((frame, index) => <FrameView key={index} frame={frame} />)}</ol>
  </div>
}

// Outcome of an authored sample: the verdict is taken from the same trace the sample walkthrough uses.
function SampleOutcome({ input, label }) {
  const sample = buildTrace(parseInput(input))
  return <section aria-label={label}>
    <p><strong>Sample:</strong> <code>{input}</code></p>
    <SceneFrames frames={sample.frames} label={`${label} frames`} />
    <p>Verdict for this sample: <output>{sample.result ? 'org is the only reconstruction' : 'org is not the only reconstruction'}</output></p>
  </section>
}

// Frames for the current run, filtered by the scene's phase group.
function filteredFrames(run, sceneId) {
  const filter = IMPLEMENTATION_FILTERS[sceneId]
  return filter ? (run?.frames ?? []).filter(filter) : []
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (IMPLEMENTATION_FILTERS[id]) {
    return <div>
      <p>{IMPLEMENTATION_TEXT[id]}</p>
      <SceneFrames frames={filteredFrames(run, id)} label={scene.title} />
    </div>
  }

  if (id === 'edge-unique') return <div><p>{SCENE_TEXT[id]}</p><SampleOutcome input={SAMPLE_UNIQUE} label="Unique sample" /></div>
  if (id === 'edge-ambiguous') return <div><p>{SCENE_TEXT[id]}</p><SampleOutcome input={SAMPLE_AMBIGUOUS} label="Ambiguous sample" /></div>

  const text = SCENE_TEXT[id]
  return text ? <p>{text}</p> : null
}

// Narration for each scene. Implementation scenes narrate every frame they show, using the trace's own message.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  if (IMPLEMENTATION_FILTERS[scene.id]) {
    const frames = filteredFrames(run, scene.id)
    return frames.map(frame => ({ title: scene.title, narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.why}`, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}
