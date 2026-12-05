import { buildTrace } from './algorithm'
import { EDGE_CASES, IMPL_KINDS } from './learningSteps'

export { getLearningSteps } from './learningSteps'

// Requirement scenes highlight the request indices the scene is about.
const FOCUS = {
  'req-first-repeat': [1],
  'req-repeat-run': [2],
  'req-independent-bases': [2, 3, 4],
  'req-one-letter': [1],
  'req-six-letters': [1],
  'req-no-parentheses': [2],
  'req-twenty-requests': [19],
}

function chipStyle(on, extra = {}) {
  return {
    display: 'inline-block', padding: '3px 7px', margin: 2, fontFamily: 'monospace', borderRadius: 6,
    border: '1px solid var(--border)', fontWeight: on ? 700 : 400,
    background: on ? 'var(--primary)' : 'var(--surface)', color: on ? 'var(--on-primary, #fff)' : 'var(--text)',
    ...extra,
  }
}

// A row of chips. isHot marks the items to highlight.
function Chips({ label, items, isHot = () => false, empty = 'none yet' }) {
  if (!items.length) return <div aria-label={label}><span>{label}: </span><small>{empty}</small></div>
  return <div aria-label={label} style={{ margin: '6px 0' }}>
    <span>{label}: </span>
    {items.map((item, i) => <span key={`${i}-${item}`} style={chipStyle(isHot(item, i))}>{item}</span>)}
  </div>
}

// Each request sits above the answer it receives. Changed answers are bold, and focus indices are highlighted.
function RequestFlow({ names, answers, focus = [] }) {
  return <div aria-label="Requests and answers" style={{ display: 'flex', flexWrap: 'wrap', gap: 6, margin: '8px 0' }}>
    {names.map((name, i) => {
      const answer = answers[i] ?? '?'
      const changed = answer !== name
      return <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', minWidth: 56 }}>
        <span style={chipStyle(focus.includes(i))}>{name}</span>
        <span aria-hidden="true">↓</span>
        <span style={chipStyle(false, changed ? { background: 'var(--surface2)', fontWeight: 700 } : {})}>{answer}</span>
      </div>
    })}
  </div>
}

// The next-suffix counter per base name, as a small table.
function Counters({ counters }) {
  if (!counters.length) return <p>No base name has needed a suffix yet, so no counter exists.</p>
  return <table aria-label="Counters">
    <thead><tr><th scope="col">base name</th><th scope="col">resume at</th></tr></thead>
    <tbody>{counters.map(([base, k]) => <tr key={base}><td style={{ fontFamily: 'monospace' }}>{base}</td><td>{k}</td></tr>)}</tbody>
  </table>
}

// Shows the reserved set, the requests with answers fixed so far, and the counters at one trace step.
function StateBoard({ run, snap }) {
  const names = run.input.names
  const { index, candidate, used, result, nextSuffix } = snap
  const shown = names.map((name, i) => (i < result.length ? result[i] : name))
  return <>
    <Chips label="Requests" items={shown} isHot={(_, i) => i === index} />
    <Chips label="Reserved names" items={used} isHot={item => item === candidate} />
    <Counters counters={nextSuffix} />
    {candidate && <p>Candidate: <span style={chipStyle(false)}>{candidate}</span></p>}
  </>
}

// For each request: the list length it was checked against, the counter-based probes, and the suffixes restarting from one would walk.
function requestStats(run) {
  const names = run.input.names
  const stats = names.map((name, index) => ({ name, index, answer: run.result[index], listLen: 0, counterTries: [] }))
  for (const frame of run.frames) {
    const { index, candidate, used } = frame.snapshot
    if (index == null) continue
    const stat = stats[index]
    if (frame.phase === 'check') stat.listLen = used.length
    if (frame.phase === 'probe') stat.counterTries.push(candidate)
  }
  return stats.map(stat => {
    const match = /\((\d+)\)$/.exec(stat.answer)
    const finalSuffix = match ? Number(match[1]) : 0
    const restartTries = Array.from({ length: finalSuffix }, (_, j) => `${stat.name}(${j + 1})`)
    return { ...stat, restartTries, brute: restartTries.length * stat.listLen }
  })
}

function totalsOf(stats) {
  return stats.reduce((sum, stat) => ({
    brute: sum.brute + stat.brute,
    restart: sum.restart + stat.restartTries.length,
    counter: sum.counter + stat.counterTries.length,
  }), { brute: 0, restart: 0, counter: 0 })
}

function SearchTries({ stats, mode }) {
  const repeated = stats.filter(stat => stat.restartTries.length > 0)
  if (!repeated.length) return <p>No request in this input repeats a name, so no suffix search runs.</p>
  return <ol>
    {repeated.map(stat => {
      const tries = mode === 'counter' ? stat.counterTries : stat.restartTries
      const tail = mode === 'brute'
        ? `Scans ${stat.restartTries.length} suffixes over a list of ${stat.listLen} names, which is ${stat.brute} comparisons.`
        : `Tries ${tries.length} ${tries.length === 1 ? 'suffix' : 'suffixes'}.`
      return <li key={stat.index}>
        <p>Request {stat.index}: {stat.name} becomes {stat.answer}. {tail}</p>
        <Chips label="Tried" items={tries} isHot={(_, i) => i === tries.length - 1} empty="none" />
      </li>
    })}
  </ol>
}

function CostTable({ totals }) {
  const rows = [
    ['Brute force', totals.brute, 'comparisons'],
    ['Restart from one', totals.restart, 'suffix checks'],
    ['Resume counter', totals.counter, 'suffix checks'],
  ]
  const max = Math.max(1, ...rows.map(row => row[1]))
  return <table aria-label="Work for this input">
    <thead><tr><th scope="col">approach</th><th scope="col">work on this input</th><th scope="col">relative size</th></tr></thead>
    <tbody>{rows.map(([label, value, unit]) => <tr key={label}>
      <td>{label}</td>
      <td>{value} {unit}</td>
      <td><div style={{ width: `${Math.round(100 * value / max)}%`, minWidth: value ? 4 : 0, height: 10, background: 'var(--primary)', borderRadius: 4 }} /></td>
    </tr>)}</tbody>
  </table>
}

export default function LearningScenes({ scene, beat, run }) {
  const narration = beat?.narration ?? scene.title
  const edge = EDGE_CASES.find(item => item.id === scene.id)
  if (edge) {
    const trace = buildTrace({ names: edge.names })
    return <>
      <p>{narration}</p>
      <RequestFlow names={edge.names} answers={trace.result} focus={FOCUS[edge.id] ?? []} />
      <Counters counters={trace.frames[trace.frames.length - 1].snapshot.nextSuffix} />
    </>
  }
  const kind = IMPL_KINDS[scene.id]
  const step = beat?.step
  if (kind && step) {
    return <>
      <p role="status">{step.message}</p>
      <StateBoard run={run} snap={step.snapshot} />
      <p>{narration}</p>
    </>
  }
  if (!run) return <p>{narration}</p>
  const names = run.input.names
  const finalCounters = run.frames[run.frames.length - 1].snapshot.nextSuffix

  if (scene.id === 'problem-io') return <>
    <p>{narration}</p>
    <RequestFlow names={names} answers={run.result} />
  </>

  if (scene.id === 'problem-goal') {
    const distinct = new Set(run.result).size
    return <>
      <p>{narration}</p>
      <Chips label="Answers" items={run.result} />
      <p>{distinct} distinct answers out of {run.result.length}{distinct === run.result.length ? ', so no two answers match.' : '.'}</p>
    </>
  }

  if (scene.id === 'intu-in-order') return <>
    <p>{narration}</p>
    <ol aria-label="Answers fixed as requests arrive">
      {names.map((name, i) => <li key={i}>
        Request {i}: {name} gets {run.result[i]}. Fixed so far: {run.result.slice(0, i + 1).join(', ')}
      </li>)}
    </ol>
  </>

  if (scene.id === 'intu-set-lookup') {
    const checks = run.frames.filter(frame => frame.phase === 'check')
    return <>
      <p>{narration}</p>
      <ol aria-label="Membership checks">
        {checks.map((frame, i) => {
          const { index, current, used } = frame.snapshot
          const taken = used.includes(current)
          return <li key={i}>
            <p>Request {index}: look up {current} in the set. {taken ? 'It is there, so a suffix is needed.' : 'It is missing, so it is free.'}</p>
            <Chips label="Set" items={used} isHot={item => item === current} />
          </li>
        })}
      </ol>
    </>
  }

  if (scene.id === 'intu-counter') return <>
    <p>{narration}</p>
    {finalCounters.length === 0 ? <p>No base name repeats in this input, so no counter is needed.</p> : (
      <ul aria-label="Numbered answers per base">
        {finalCounters.map(([base, k]) => {
          const family = run.result.filter(answer => answer === base || answer.startsWith(`${base}(`))
          return <li key={base}>
            <span style={{ fontFamily: 'monospace' }}>{base}</span>: {family.join(', ')}. The counter now reads {k}, the next suffix to try.
          </li>
        })}
      </ul>
    )}
  </>

  if (scene.id === 'alt-brute') return <>
    <p>{narration}</p>
    <SearchTries stats={requestStats(run)} mode="brute" />
  </>

  if (scene.id === 'alt-restart') return <>
    <p>{narration}</p>
    <SearchTries stats={requestStats(run)} mode="restart" />
  </>

  if (scene.id === 'alt-counter') return <>
    <p>{narration}</p>
    <SearchTries stats={requestStats(run)} mode="counter" />
    <Counters counters={finalCounters} />
  </>

  if (scene.id === 'sel-choice') return <>
    <p>{narration}</p>
    <CostTable totals={totalsOf(requestStats(run))} />
  </>

  return <p>{narration}</p>
}
