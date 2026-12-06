// Guided-story scenes for Sentence Similarity II. Every beat carries a real frame from buildTrace in algorithm.js,
// and the picture reuses the normal-view DisjointSetView and RecordStateTable so story and workspace show the same state.
import DisjointSetView from '../../components/shared/DisjointSetView'
import RecordStateTable from '../../components/shared/RecordStateTable'

// Scene ids may be trace phases, storyGuide phases (start, inspect, update, done) or descriptive aliases.
const ALL = ['length', 'start', 'union', 'match', 'mismatch', 'done']
const PHASES_BY_SCENE = {
  start: ['length', 'start'], setup: ['length', 'start'], init: ['length', 'start'], length: ['length'],
  update: ['union'], union: ['union'], merge: ['union'], pairs: ['union'],
  inspect: ['match', 'mismatch'], compare: ['match', 'mismatch'], check: ['match', 'mismatch'],
  match: ['match'], mismatch: ['mismatch'],
  done: ['done'], result: ['done'], answer: ['done'],
  walkthrough: ALL, trace: ALL,
}

const LEAD = {
  length: 'Words are compared slot by slot, so both sentences need the same number of slots before anything else matters.',
  start: 'No pair has been read yet, so each word is alone in its own group.',
  union: 'A pair says two words may stand in for each other. Joining their groups lets that link carry through other pairs too.',
  match: 'This slot passes: either the two words are identical, or the groups say a chain of pairs connects them.',
  mismatch: 'This slot fails: the words differ and no chain of pairs reaches from one to the other.',
  done: 'The scan is over and the verdict is ready.',
}

function rootOf(parent, i) { while (parent[i] !== i) i = parent[i]; return i }

// Groups (by representative word) with more than one member in this frame.
function groupsOf(frame, labels) {
  const groups = new Map()
  frame.parent.forEach((_, i) => {
    const r = rootOf(frame.parent, i)
    if (!groups.has(r)) groups.set(r, [])
    groups.get(r).push(labels[i])
  })
  return groups
}

function narrate(frame, run) {
  const lead = LEAD[frame.phase] ?? ''
  if (frame.phase === 'union' && frame.pair) {
    const idx = run.labels.indexOf(frame.pair[0])
    const members = idx >= 0 ? groupsOf(frame, run.labels).get(rootOf(frame.parent, idx)) ?? [] : []
    return `${lead} ${frame.why} The joined group is now {${members.join(', ')}}.`
  }
  return `${lead} ${frame.why}`.trim()
}

export function getLearningSteps({ scene, run }) {
  if (!run?.frames?.length) return []
  const phases = PHASES_BY_SCENE[scene?.id]
  if (!phases) return []
  return run.frames
    .filter(frame => phases.includes(frame.phase))
    .map(frame => ({ title: scene.title, narration: narrate(frame, run), frame }))
}

function GroupChips({ frame, labels }) {
  const touched = new Set((frame.pair ?? []).map(w => labels.indexOf(w)).filter(i => i >= 0).map(i => rootOf(frame.parent, i)))
  return <div aria-label="Word groups" style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
    {[...groupsOf(frame, labels).entries()].map(([root, members]) => <span key={root} style={{
      fontFamily: 'monospace', fontSize: 12, padding: '4px 8px', borderRadius: 6,
      border: touched.has(root) ? '2px solid #0891b2' : '1px solid var(--border)',
      background: 'var(--surface)', color: 'var(--text)',
    }}>{'{'}{members.join(', ')}{'}'}</span>)}
  </div>
}

function CompareCard({ compare }) {
  if (!compare) return null
  return <p aria-label="Comparison" style={{ margin: 0, fontFamily: 'monospace' }}>
    {compare.left.label}: <strong>{String(compare.left.value)}</strong> {compare.op} {compare.right.label}: <strong>{String(compare.right.value)}</strong> — {compare.verdict}
  </p>
}

export default function LearningScenes({ scene, beat, run }) {
  if (!run?.frames?.length) return <p>Run an input to see this scene.</p>
  const phases = PHASES_BY_SCENE[scene?.id]
  const frame = beat?.frame ?? (phases ? run.frames.find(f => phases.includes(f.phase)) : null)
  if (!frame) return <p>{scene?.description || scene?.title || 'This step does not occur for the current input.'}</p>
  const { sentence1, sentence2 } = run.input
  return <div style={{ display: 'grid', gap: 10 }}>
    <p style={{ margin: 0 }}><strong>{frame.message}</strong></p>
    <CompareCard compare={frame.compare} />
    <GroupChips frame={frame} labels={run.labels} />
    <DisjointSetView parent={frame.parent} size={frame.size} labels={run.labels} />
    {sentence1.length === sentence2.length && <RecordStateTable label="Sentence positions" columns={['position', 'word 1', 'word 2']}
      rows={sentence1.map((a, i) => ({ position: i, 'word 1': a, 'word 2': sentence2[i] }))} activeRow={frame.i} />}
    {frame.phase === 'done' && <p style={{ margin: 0 }}>Answer for this input: <output>{JSON.stringify(run.result)}</output></p>}
  </div>
}
