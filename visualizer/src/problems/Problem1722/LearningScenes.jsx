// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { getLearningSteps } from './learningSteps.js'

export { getLearningSteps }

const Chip = ({ label, tone }) => <span className="guided-learning__piece" data-tone={tone}>{label}</span>

function PairTable({ run }) {
  const { source, target } = run.input
  return <table className="guided-table">
    <thead><tr><th>Position</th><th>Source</th><th>Target</th><th>Match</th></tr></thead>
    <tbody>{source.map((value, i) => <tr key={i}>
      <td>{i}</td><td>{value}</td><td>{target[i]}</td><td>{value === target[i] ? 'yes' : 'no'}</td>
    </tr>)}</tbody>
  </table>
}

function SwapChips({ run }) {
  const swaps = run.input.allowedSwaps
  return <div className="guided-learning__pieces">
    {swaps.length ? swaps.map(([a, b], k) => <Chip key={k} label={`[${a}, ${b}]`} />) : <Chip label="no allowed swaps" />}
  </div>
}

function GroupChips({ run }) {
  return <div className="guided-learning__pieces">{run.groups.map((members, g) => <div className="guided-learning__piece" key={g}>
    <small>Group {g + 1}</small>
    {members.map(i => <Chip key={i} label={`${i}: ${run.input.source[i]}→${run.input.target[i]}`} tone={`g${g}`} />)}
  </div>)}</div>
}


// One group drawn as cells: each position shows its target, the active position is highlighted,
// and the pool shows how many copies of each source value the group still holds (from the trace frame).
function PoolBoard({ run, frame }) {
  const members = frame.members ?? []
  const pool = frame.pool ?? []
  return <div aria-label="Group pool" style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'flex-start', margin: '6px 0' }}>
    <div style={{ display: 'flex', gap: 4 }}>
      {members.map(i => <span key={i} className="guided-learning__piece" data-tone={i === frame.position ? 'active' : undefined}
        style={{ fontWeight: i === frame.position ? 700 : 400, outline: i === frame.position ? '2px solid var(--primary)' : 'none' }}>
        <small>{i}</small><br />{run.input.source[i]}&rarr;{run.input.target[i]}
      </span>)}
    </div>
    <div aria-label="Pool counts" style={{ display: 'flex', gap: 4, alignItems: 'center', flexWrap: 'wrap' }}>
      <span>Pool:</span>
      {pool.length ? pool.map(([value, count]) => <span key={value} className="guided-learning__piece" style={{ fontFamily: 'monospace' }}>{value} x{count}</span>)
        : <small>empty</small>}
    </div>
  </div>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id
  const frames = run.frames

  if (id === 'problem-statement') return <p>Two arrays of the same length and a list of allowed index pairs. Each allowed pair can trade its two values.</p>
  if (id === 'input-output') return <><PairTable run={run} /><p>The output is the smallest number of mismatched positions reachable, here {run.result}.</p></>
  if (id === 'req-positions') return <PairTable run={run} />
  if (id === 'req-undirected' || id === 'req-repeatable') return <SwapChips run={run} />
  if (id === 'req-chains' || id === 'req-independent') return <GroupChips run={run} />
  if (id === 'req-output') return <output aria-label="Result">Smallest distance for this input: {run.result}</output>
  if (id.startsWith('edge-')) return <><SwapChips run={run} /><GroupChips run={run} /></>
  if (id === 'intuition-components' || id === 'chosen-components') return <GroupChips run={run} />
  if (id === 'intuition-pool' || id === 'alt-global-pool') return <GroupChips run={run} />
  if (id === 'intuition-unavoidable') return <p role="status">{run.result} position{run.result === 1 ? '' : 's'} must stay mismatched for this input.</p>
  if (id === 'alt-brute-force' || id === 'alt-pairwise-greedy') return <p>This approach is compared in the text; the traced method is the one that follows.</p>
  if (id.startsWith('impl-')) {
    const phase = { 'impl-join': 'join', 'impl-group': 'group', 'impl-match': 'match', 'impl-done': 'done' }[id]
    const steps = frames.filter(f => f.phase === phase)
    if (!steps.length) return <p>Nothing to show for this step.</p>
    if (phase === 'join') return <><p role="status">{steps.at(-1).message}</p><GroupChips run={run} /></>
    if (phase === 'done') return <><p role="status">{steps.at(-1).message}</p><GroupChips run={run} /></>
    return <ol>{steps.map((frame, k) => <li key={k}>
      <p role={k === steps.length - 1 ? 'status' : undefined}>{frame.message}</p>
      <PoolBoard run={run} frame={frame} />
    </li>)}</ol>
  }
  return <p>{scene.title}</p>
}
