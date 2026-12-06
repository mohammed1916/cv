// Scenes for the guided story. Each picture comes from the same trace the walkthrough uses.
import { edgeRun, EDGE_CASES, getLearningSteps } from './learningSteps.js'

export { getLearningSteps }

const Tile = ({ label, value }) => <div className="guided-learning__piece">
  <small>{label}</small><div style={{ fontFamily: 'monospace', fontSize: 18 }}>{value}</div>
</div>

// Draws empties as glyphs grouped by the exchange rate. Full groups are outlined, and the leftover empties are shown apart.
// Each full group is one trade, so the picture matches the division and the remainder in the code.
function EmptyGroups({ empty, numExchange, fresh }) {
  const groups = Math.floor(empty / numExchange)
  const leftover = empty % numExchange
  return <div aria-label={`${empty} empty bottles in groups of ${numExchange}`} style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
    {Array.from({ length: groups }, (_, g) => <span key={g} style={{ border: '2px solid currentColor', borderRadius: 6, padding: '2px 4px', fontFamily: 'monospace' }}>
      {'○'.repeat(numExchange)}
    </span>)}
    {leftover > 0 && <span style={{ opacity: 0.7, fontFamily: 'monospace' }} title="Leftover empties carried to the next round">{'○'.repeat(leftover)} left</span>}
    {groups === 0 && <span style={{ opacity: 0.7 }}>No full group, so no trade.</span>}
    {fresh > 0 && <span style={{ fontFamily: 'monospace' }}>+ {fresh} full {fresh === 1 ? 'bottle' : 'bottles'} received</span>}
  </div>
}

// Each exchange round, as rows: the empties at the start of the round, the full bottles they buy, and the total so far.
function RoundTable({ run }) {
  const exchanges = run.frames.filter(frame => frame.phase === 'exchange')
  return <table className="guided-table">
    <thead><tr><th>Round</th><th>Empties traded</th><th>Full bottles received</th></tr></thead>
    <tbody>
      {exchanges.length === 0 && <tr><td colSpan={3}>No trade: the empties are fewer than the rate.</td></tr>}
      {exchanges.map(frame => <tr key={frame.snapshot.round}>
        <td>{frame.snapshot.round}</td><td>{frame.snapshot.empty}</td><td>{frame.snapshot.fresh}</td>
      </tr>)}
    </tbody>
  </table>
}

function EdgeScene({ scene }) {
  const edge = EDGE_CASES.find(item => item.id === scene.id)
  const run = edgeRun(scene.id)
  const last = run.frames.at(-1)
  const firstExchange = run.frames.find(frame => frame.phase === 'exchange')
  return <>
    <p>Example: {edge.numBottles} bottles, exchange rate {edge.numExchange}.</p>
    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
      <Tile label="Bottles drunk" value={run.result} />
      <Tile label="Rounds of trading" value={run.frames.filter(frame => frame.phase === 'exchange').length} />
      <Tile label="Empties left" value={last.snapshot.empty} />
    </div>
    {firstExchange && <>
      <p>First round, the empties in groups:</p>
      <EmptyGroups empty={firstExchange.snapshot.empty} numExchange={edge.numExchange} fresh={firstExchange.snapshot.fresh} />
    </>}
    <RoundTable run={run} />
  </>
}

function ImplementationScene({ scene, beat, run }) {
  const frame = beat?.step ?? run?.frames.find(item => item.phase === 'start')
  if (!frame) return null
  const { round, drunk, empty, fresh, numExchange } = frame.snapshot
  return <>
    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
      <Tile label="Round" value={round} />
      <Tile label="Drunk so far" value={drunk} />
      <Tile label="Empty bottles" value={empty} />
      <Tile label={`Received (rate ${numExchange})`} value={fresh} />
    </div>
    <EmptyGroups empty={empty} numExchange={numExchange} fresh={fresh} />
    <p role="status">{frame.message}</p>
  </>
}

export default function LearningScenes({ scene, beat, run }) {
  if (EDGE_CASES.some(item => item.id === scene.id)) return <EdgeScene scene={scene} />
  if (scene.id.startsWith('impl-')) return <ImplementationScene scene={scene} beat={beat} run={run} />
  return <p>{beat?.narration}</p>
}
