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
    const latest = frames.filter(f => f.phase === phase).at(-1)
    return <><p role="status">{latest?.message ?? 'Nothing to show for this step.'}</p><GroupChips run={run} /></>
  }
  return <p>{scene.title}</p>
}
