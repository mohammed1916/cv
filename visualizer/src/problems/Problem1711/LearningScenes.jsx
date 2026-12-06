// Scene pictures for the guided story. Each picture is drawn from the same run the walkthrough uses,
// or from the scene's own edge input when the scene is an edge case.
import { getLearningSteps, edgeExamples, edgeRun } from './learningSteps.js'

export { getLearningSteps }

const POWERS = Array.from({ length: 22 }, (_, p) => p)

// The meal list as cells. The current meal is highlighted and earlier meals are marked as recorded.
function MealRow({ values, current = -1, recordedUpTo = -1 }) {
  return <div aria-label="Meal list" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0' }}>
    {values.map((value, index) => {
      const hot = index === current
      const recorded = index <= recordedUpTo
      return <span key={index} style={{
        minWidth: 44, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6,
        border: '1px solid var(--border)', fontWeight: hot ? 700 : 400,
        background: hot ? 'var(--primary)' : recorded ? 'var(--surface-2, var(--surface))' : 'var(--surface)',
        color: hot ? 'var(--on-primary, #fff)' : 'var(--text)',
        opacity: !hot && !recorded && current >= 0 ? 0.55 : 1,
      }} title={`Position ${index}`}>
        {value}
        <small style={{ display: 'block', fontSize: 10 }}>{hot ? 'current' : recorded ? 'counted' : `#${index}`}</small>
      </span>
    })}
  </div>
}

// The count table: each earlier value and how many copies are stored.
function CountTable({ seen, highlight = null }) {
  const keys = Object.keys(seen ?? {}).map(Number).sort((a, b) => a - b)
  if (!keys.length) return <p>The count table is empty, so no earlier meal can pair yet.</p>
  return <table className="guided-table">
    <thead><tr><th>Earlier value</th><th>Count</th></tr></thead>
    <tbody>{keys.map(k => <tr key={k} style={highlight === k ? { fontWeight: 700 } : undefined}>
      <td>{k}</td><td>{seen[k]}</td>
    </tr>)}</tbody>
  </table>
}

// For the current meal v, each power 2^p gives one partner 2^p - v. The partner is looked up in the count table.
function PowerGrid({ v, seen, matches }) {
  const matchedPowers = new Set((matches ?? []).map(m => m.power))
  return <div aria-label="Power lookups" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(96px, 1fr))', gap: 4, margin: '8px 0' }}>
    {POWERS.map(p => {
      const power = 2 ** p
      const need = power - v
      const count = seen?.[need] ?? 0
      const hit = count > 0
      return <div key={p} style={{
        padding: '4px 6px', borderRadius: 6, fontFamily: 'monospace', fontSize: 12,
        border: '1px solid var(--border)',
        background: hit ? 'var(--primary)' : 'var(--surface)',
        color: hit ? 'var(--on-primary, #fff)' : 'var(--text)',
        opacity: hit || matchedPowers.has(power) ? 1 : 0.6,
      }}>
        <div>2^{p} = {power}</div>
        <div>partner {need}</div>
        <div>{hit ? `+${count}` : 'no partner'}</div>
      </div>
    })}
  </div>
}

// The edge scenes run their own small input, so the picture shows that input and its own matches.
function EdgeScene({ id }) {
  const own = edgeRun(id)
  const values = own.input
  const matches = own.frames.filter(frame => frame.phase === 'powers' && frame.matches.length)
  return <>
    <p>Input: <code>{edgeExamples[id]}</code></p>
    <MealRow values={values} />
    {matches.length
      ? <ul aria-label="Matches found">{matches.map((frame, k) => <li key={k}>{frame.message}</li>)}</ul>
      : <p role="status">No pair in this input forms a positive power of two.</p>}
    <output aria-label="Answer">Answer: {own.result}</output>
  </>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (edgeExamples[id]) return <EdgeScene id={id} />

  if (['meal', 'powers', 'record', 'result'].includes(id)) {
    const phase = { meal: 'meal', powers: 'powers', record: 'record', result: 'done' }[id]
    const frames = run?.frames.filter(frame => frame.phase === phase) ?? []
    const latest = frames.at(-1)
    if (!latest) return <p>Nothing to show for this step.</p>
    const values = run.input
    // One frame per meal in each phase, so the frame's index is the meal's position.
    const position = frames.length - 1
    const message = <p role="status">{latest.message}</p>

    if (id === 'meal') return <>
      {message}
      <MealRow values={values} current={position} recordedUpTo={position - 1} />
      <CountTable seen={latest.snapshot.seen} />
    </>

    if (id === 'powers') return <>
      {message}
      <MealRow values={values} current={position} recordedUpTo={position - 1} />
      <PowerGrid v={latest.value} seen={latest.snapshot.seen} matches={latest.matches} />
      <p>Pairs so far: {latest.snapshot.pairs}</p>
    </>

    if (id === 'record') return <>
      {message}
      <MealRow values={values} current={position} recordedUpTo={position - 1} />
      <CountTable seen={latest.snapshot.seen} highlight={latest.value} />
      <p>Pairs so far: {latest.snapshot.pairs}</p>
    </>

    return <>
      {message}
      <MealRow values={values} recordedUpTo={values.length - 1} />
      <output aria-label="Answer">Answer: {latest.result}</output>
    </>
  }

  const [beat] = getLearningSteps({ scene, run })
  return <p>{beat?.narration ?? scene.title}</p>
}
