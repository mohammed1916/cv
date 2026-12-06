// Scenes for the guided story. Every picture is drawn from the frame of the same run the walkthrough uses.
import { buildTrace, parseInput } from './algorithm.js'

const SCENES = [
  { id: 'init', phase: 'init', title: 'Start at the root', text: 'The search starts with the empty path and index 0. Nothing has been recorded yet.' },
  { id: 'record', phase: 'record', title: 'Record the current path', text: 'Every node of the search is a valid subset, so a copy of the current path is stored in the result.' },
  { id: 'choose', phase: 'choose', title: 'Include the value at i', text: 'Inside the loop, the value at index i is appended to the path.' },
  { id: 'recurse', phase: 'recurse', title: 'Search from i + 1', text: 'The next call starts one index later, so later calls only add later values and no subset repeats.' },
  { id: 'unchoose', phase: 'unchoose', title: 'Undo the choice', text: 'The last value is removed, which restores the path so the loop can try the next index from the same prefix.' },
  { id: 'done', phase: 'done', title: 'Return every subset', text: 'When the root loop finishes, the result holds one entry for every subset.' },
]

const PHASE_LINE = { init: 9, record: 4, choose: 6, recurse: 7, unchoose: 8, done: 10 }

// Used only when the current input never reaches a phase (for example, the empty array has no loop).
const SAMPLE_INPUT = [1, 2]

const CELL = {
  base: { minWidth: 32, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6, border: '1px solid var(--border)', display: 'inline-flex', flexDirection: 'column', alignItems: 'center' },
  open: { background: 'var(--surface)', color: 'var(--text)' },
  current: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
  closed: { background: 'var(--surface)', color: 'var(--text)', opacity: 0.45 },
  node: { display: 'inline-block', padding: '3px 8px', borderRadius: 6, border: '1px solid var(--border)', fontFamily: 'monospace', fontSize: 12, background: 'var(--surface)', color: 'var(--text)' },
  nodeActive: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700, border: '2px solid var(--primary)' },
}

const ROW = { display: 'flex', gap: 4, flexWrap: 'wrap', alignItems: 'center', margin: '8px 0' }

// The frames of one phase. When the input never reaches the phase, the sample run is used instead.
function framesForScene(run, phase) {
  const own = run?.frames?.filter(frame => frame.phase === phase) ?? []
  if (own.length) return { frames: own, input: run.input }
  const sample = buildTrace(parseInput(JSON.stringify(SAMPLE_INPUT)))
  return { frames: sample.frames.filter(frame => frame.phase === phase), input: sample.input, sample: true }
}

// Input values with their indices. The value at i is highlighted; indices before start are not looped over by this call.
function ValueRow({ nums, start, current }) {
  const from = start ?? 0
  return <div aria-label="Input values" style={ROW}>
    {nums.map((value, index) => {
      const state = index === current ? 'current' : index >= from ? 'open' : 'closed'
      return <span key={index} style={{ ...CELL.base, ...CELL[state] }}>
        <span>{value}</span>
        <small style={{ fontSize: '0.7em' }}>i = {index}</small>
      </span>
    })}
  </div>
}

// The current path as chips, in the order the values were added.
function PathChips({ path }) {
  if (!path.length) return <p><em>The path is empty.</em></p>
  return <div aria-label="Current path" style={ROW}>
    <span>Path:</span>
    {path.map((value, index) => <span key={index} style={{ ...CELL.base, ...CELL.current }}>{value}</span>)}
  </div>
}

// The search tree so far. Each node is one subset; the active node is the one whose loop is running.
function SearchTree({ nodes, activeNode }) {
  if (!nodes.length) return <p><em>The root appears when the search starts.</em></p>
  const children = new Map()
  nodes.forEach(node => children.set(node.parent, [...(children.get(node.parent) ?? []), node]))
  const branch = parent => (children.get(parent) ?? []).map(node => {
    const label = node.subset.length === 0 ? '{ }' : `{ ${node.subset.join(', ')} }`
    const active = node.id === activeNode
    return <li key={node.id} style={{ margin: '4px 0' }}>
      <span style={{ ...CELL.node, ...(active ? CELL.nodeActive : null) }} aria-current={active ? 'step' : undefined}>{label}</span>
      {active ? <span style={{ fontSize: 11, marginLeft: 6, fontWeight: 700 }}>(active)</span> : null}
      {children.get(node.id) ? <ul style={{ listStyle: 'none', margin: 0, padding: '0 0 0 18px', borderLeft: '1px dashed var(--border)' }}>{branch(node.id)}</ul> : null}
    </li>
  })
  return <ul aria-label="Search tree" style={{ listStyle: 'none', margin: 0, padding: 0 }}>{branch(null)}</ul>
}

// Subsets recorded up to this frame.
function Recorded({ res }) {
  return <div aria-label="Recorded subsets" style={ROW}>
    <span>Recorded ({res.length}):</span>
    {res.map((subset, index) => <span key={index} style={{ ...CELL.base, ...CELL.open, borderColor: 'var(--primary)' }}>[{subset.join(', ')}]</span>)}
  </div>
}

// The include/skip comparison for the value at i, when the frame has one.
function Comparison({ compare }) {
  if (!compare) return null
  return <p>
    Check: {compare.left.label} = {compare.left.value} {compare.op} {compare.right.label.toLowerCase()} {compare.right.value}. {compare.verdict}
  </p>
}

function Figure({ frame, nums }) {
  return <>
    {nums.length > 0 && <ValueRow nums={nums} start={frame.start} current={frame.current ?? -1} />}
    <PathChips path={frame.path} />
    <SearchTree nodes={frame.nodes} activeNode={frame.activeNode} />
    <Recorded res={frame.res} />
    <Comparison compare={frame.compare} />
  </>
}

export function getLearningSteps({ scene, run }) {
  const info = SCENES.find(item => item.id === scene.id)
  if (!info) return []
  if (!run) return []
  const { frames, input, sample } = framesForScene(run, info.phase)
  if (!frames.length) return [{ title: info.title, narration: info.text }]
  return frames.map(frame => ({
    title: info.title,
    narration: `${info.text} ${frame.why}${sample ? ' (Sample run for [1, 2], because the current input does not reach this step.)' : ''}`,
    frame,
    input,
    line: frame.activeLine,
  }))
}

export default function LearningScenes({ scene, beat, run }) {
  const info = SCENES.find(item => item.id === scene.id)
  if (!info) return <p>This step is not part of the story.</p>
  const frame = beat?.frame
  const nums = beat?.input ?? run?.input ?? []
  return <>
    <p>{info.text}</p>
    {frame
      ? <Figure frame={frame} nums={nums} />
      : <p><em>This step does not run for the current input.</em></p>}
    <small>Pseudocode line {PHASE_LINE[scene.id]}</small>
  </>
}
