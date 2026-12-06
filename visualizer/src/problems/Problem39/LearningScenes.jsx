// Scenes for the guided story. Every picture is drawn from frames of the same run the walkthrough uses.
// Each scene shows one kind of decision from algorithm.js, so the picture matches the code line it names.

const SCENES = [
  { id: 'impl-enter', title: 'Enter a call', phase: 'enter', line: 4, text: 'Each dfs call starts by reading its index and running total. The call is one node in the recursion tree, and the path is the list of values chosen so far.' },
  { id: 'impl-target-check', title: 'Compare total with target', phase: 'enter', line: 5, text: 'The first decision compares the running total with the target. Equal means a combination has been found, and anything else means the search keeps going.' },
  { id: 'impl-record', title: 'Record a combination', phase: 'found', line: 6, text: 'When the total equals the target, a copy of the path is added to the result. The copy matters because the path keeps changing as the search backtracks.' },
  { id: 'impl-bound', title: 'Stop when out of range', phase: 'bound', line: 8, text: 'If the index has run past the candidates or the total is above the target, this branch cannot succeed, so the call returns.' },
  { id: 'impl-reuse', title: 'Reuse the candidate', phase: 'include', line: 9, text: 'The candidate at index i is appended to the path, and the recursive call stays at index i so the same value can be chosen again.' },
  { id: 'impl-move-on', title: 'Move past the candidate', phase: 'exclude', line: 11, text: 'After the deeper search returns, the last value is removed from the path, and the search moves to index i + 1 so that candidate is not used again on this branch.' },
  { id: 'impl-done', title: 'Return the results', phase: 'done', line: 14, text: 'Every branch has been explored, so the recorded combinations are the answer.' },
]

const SCENE_BY_ID = Object.fromEntries(SCENES.map(scene => [scene.id, scene]))

const matchesScene = (frame, scene) => frame.phase === scene.phase && frame.activeLine === scene.line

// Each scene's beats are the frames that match its code line, in run order.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const meta = SCENE_BY_ID[scene.id]
  if (!meta) return []
  return run.frames
    .filter(frame => matchesScene(frame, meta))
    .map(frame => ({ title: meta.title, narration: `${meta.text} ${frame.why}`, frame }))
}

const chip = { padding: '6px 10px', border: '1px solid var(--border)', borderRadius: 6, fontFamily: 'monospace', fontWeight: 700 }
const current = { background: 'var(--primary)', color: 'var(--on-primary, #fff)', borderColor: 'var(--primary)' }

// Candidates in sorted order. The index being explored is highlighted.
function CandidateStrip({ frame }) {
  return <div aria-label="Sorted candidates" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', margin: '8px 0' }}>
    {frame.sorted.map((value, index) => <span key={index} style={{ ...chip, ...(frame.i === index ? current : {}) }}>
      {value}{frame.i === index ? <small> i</small> : null}
    </span>)}
  </div>
}

// Running total against the target, drawn as a bar.
function TotalMeter({ frame }) {
  const percent = Math.min(100, (frame.total / frame.target) * 100)
  return <div>
    <p>Running total {frame.total} of target {frame.target}</p>
    <div role="img" aria-label={`total ${frame.total} of target ${frame.target}`} style={{ height: 10, borderRadius: 5, background: 'var(--surface)', overflow: 'hidden', border: '1px solid var(--border)' }}>
      <div style={{ height: '100%', width: `${percent}%`, background: '#14b8a6' }} />
    </div>
  </div>
}

// The compare fields come straight from the frame, so the two numbers shown are the ones the code compares.
function Comparison({ frame }) {
  if (!frame.compare) return null
  const { left, right, op, verdict } = frame.compare
  return <p aria-label="Comparison">{left.label} {left.value} {op} {right.label.toLowerCase()} {right.value}. <em>{verdict}</em></p>
}

// Recursion tree so far, indented by depth. The active call is marked.
function CallTree({ frame }) {
  const nodes = frame.nodes ?? []
  return <ul aria-label="Recursion tree" style={{ listStyle: 'none', margin: 0, padding: 0, maxHeight: 200, overflow: 'auto', fontFamily: 'monospace', fontSize: 12 }}>
    {nodes.map(node => <li key={node.id} style={{ paddingLeft: node.depth * 14, fontWeight: node.id === frame.activeNode ? 700 : 400 }}>
      dfs(i={node.i}, total={node.total}) [{node.path.join(', ')}]
    </li>)}
  </ul>
}

// Recorded combinations. The newest one is outlined when this frame records it.
function Results({ frame }) {
  if (!frame.res.length) return <p><em>none recorded yet</em></p>
  return <div aria-label="Recorded combinations" style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
    {frame.res.map((combo, index) => <span key={index} style={{ ...chip, fontWeight: 700, color: '#15803d', background: '#f0fdf4', border: index === frame.res.length - 1 && frame.phase === 'found' ? '2px solid #22c55e' : '1px solid #86efac' }}>[{combo.join(', ')}]</span>)}
  </div>
}

// One scene: the picture that matches its code line. Every panel reads the same frame.
export default function LearningScenes({ scene, run, beat }) {
  const frame = beat?.frame ?? run?.frames?.find(item => matchesScene(item, SCENE_BY_ID[scene.id] ?? {}))
  if (!frame) return <p><em>This step is not reached for the current input.</em></p>
  const focusPath = scene.id === 'impl-reuse' || scene.id === 'impl-move-on'
  return <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
    <CandidateStrip frame={frame} />
    <p>Path [{frame.path.join(', ') || 'empty'}]{focusPath ? ' changes at this step.' : ''}</p>
    <TotalMeter frame={frame} />
    <Comparison frame={frame} />
    <CallTree frame={frame} />
    <Results frame={frame} />
  </div>
}
