// Scenes for the guided story. Edge scenes show their own authored example; implementation scenes show the trace beat.
import { buildTrace } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'
export { getLearningSteps } from './learningSteps.js'

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' }
const row = { display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }

// The candy types in eating order, with the candy numbers each type covers.
function TypeRow({ candies }) {
  let total = 0
  return <div style={row} aria-label="Candy types in eating order">
    {candies.map((count, t) => {
      const start = total + 1
      total += count
      return <span key={t} style={chip}>type {t}: candies {start} to {total}</span>
    })}
  </div>
}

// Candy numbers 1 to total as one strip. Each type is a segment, the favourite type is highlighted,
// and for the pace frame the day range [d+1, (d+1)*cap] is drawn over it; the overlap is the answer.
function CandyTrack({ prefix, type, day, cap, verdict }) {
  const total = prefix[prefix.length - 1] ?? 0
  if (!total) return null
  const pct = n => `${(n / total) * 100}%`
  const types = prefix.slice(1).map((end, t) => ({ t, start: prefix[t] + 1, end }))
  const hasQuery = type !== undefined
  const fav = hasQuery ? types[type] : null
  const dayLow = hasQuery ? day + 1 : 0
  const dayHigh = hasQuery ? Math.min((day + 1) * cap, total) : 0
  const hasBand = hasQuery && dayLow <= dayHigh
  const overlapLow = hasBand && fav ? Math.max(dayLow, fav.start) : 0
  const overlapHigh = hasBand && fav ? Math.min(dayHigh, fav.end) : 0
  const overlaps = overlapLow <= overlapHigh && overlapLow > 0
  return <figure aria-label="Candy number track" style={{ width: '100%', margin: '8px 0' }}>
    <div style={{ position: 'relative', height: 44, border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface)' }}>
      {types.map(({ t, start, end }) => {
        const isFav = t === type
        return <div key={t} title={`type ${t}: candies ${start} to ${end}`} style={{
          position: 'absolute', top: 0, bottom: 0, left: pct(start - 1), width: pct(end - start + 1),
          borderRight: '1px solid var(--border)', background: isFav ? 'var(--surface2)' : 'transparent',
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'monospace', fontSize: 12, fontWeight: isFav ? 700 : 400,
        }}>{`t${t}`}</div>
      })}
      {hasBand && <div aria-label="Day range" style={{
        position: 'absolute', top: 6, height: 12, left: pct(dayLow - 1), width: pct(dayHigh - dayLow + 1),
        background: 'var(--primary)', opacity: 0.6, borderRadius: 4,
      }} />}
      {overlaps && <div aria-label="Overlap" style={{
        position: 'absolute', bottom: 6, height: 12, left: pct(overlapLow - 1), width: pct(overlapHigh - overlapLow + 1),
        background: 'var(--text)', opacity: 0.85, borderRadius: 4,
      }} />}
    </div>
    <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'monospace', fontSize: 12 }}>
      <span>1</span><span>{total}</span>
    </div>
    {hasQuery && <figcaption>
      {hasBand
        ? `Day ${day} covers candy numbers ${dayLow} to ${dayHigh} (top bar). Type ${type} covers ${fav.start} to ${fav.end} (bottom bar).`
        : `Day ${day} is past every candy, so no range is left to check.`}
      {' '}{verdict === undefined ? '' : overlaps ? 'The bars overlap: true.' : 'The bars do not overlap: false.'}
    </figcaption>}
  </figure>
}

function QueryAnswers({ trace }) {
  return <output aria-label="Answers">{`Answers: ${trace.result.map(String).join(', ')}`}</output>
}

// Trace beat for the implementation scenes: the prefix totals and the answers so far.
function TraceState({ step }) {
  const prefix = step.prefix ?? step.snapshot?.prefix ?? []
  const answers = step.snapshot?.answers ?? []
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <CandyTrack prefix={prefix} type={step.phase === 'prefix' ? undefined : step.type} day={step.day} cap={step.cap} verdict={step.verdict} />
    <div style={row} aria-label="Running totals">
      {prefix.map((total, i) => <span key={i} style={chip}>prefix[{i}] = {total}</span>)}
    </div>
    <small>{answers.length ? `Answers so far: ${answers.map(String).join(', ')}` : 'No answers yet'}</small>
  </div>
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id
  if (id === 'input-output') return <>
    <p>Input: candy counts per type, then queries of [type, day, cap]. Output: one true or false per query.</p>
    {run && <TypeRow candies={run.input.candies} />}
  </>
  if (id === 'expected-answer') return <>
    <p>For the current input, the answers are:</p>
    {run && <output aria-label="Expected answers">{run.result.map(String).join(', ')}</output>}
  </>
  if (edgeExamples[id]) {
    const example = edgeExamples[id]
    const trace = buildTrace(example)
    return <>
      <p>{beat?.narration}</p>
      <TypeRow candies={example.candies} />
      <small aria-label="Example query">{`query [type ${example.queries[0][0]}, day ${example.queries[0][1]}, cap ${example.queries[0][2]}]`}</small>
      <QueryAnswers trace={trace} />
    </>
  }
  if (beat?.step) return <TraceState step={beat.step} />
  return <p>{beat?.narration}</p>
}
