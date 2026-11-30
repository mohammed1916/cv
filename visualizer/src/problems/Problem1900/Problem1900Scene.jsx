// The bracket for one round: players in their row, the pairs that play, and the tracked players highlighted.
export default function Problem1900Scene({ run, step }) {
  if (!run || !step) {
    return <section aria-label="Tournament bracket"><p>Press Play to pair the first round.</p></section>
  }
  const { first, second } = run.input
  const row = step.row ?? []
  const m = row.length
  const k = Math.floor(m / 2)
  const tracked = p => p === first || p === second
  const isDone = step.phase === 'done'

  return (
    <section aria-label="Tournament bracket" style={{ display: 'grid', gap: 10 }}>
      <p style={{ margin: 0 }}>{`Tracking players ${first} and ${second}.`}</p>
      {!isDone && <ol aria-label="Players alive this round" style={{ display: 'flex', flexWrap: 'wrap', gap: 6, listStyle: 'none', padding: 0, margin: 0 }}>
        {row.map((player, i) => {
          const role = i < k ? 'left' : i >= m - k ? 'right' : 'middle'
          return <li key={i} data-role={tracked(player) ? 'focus' : undefined} data-pointer={role}
            style={{ border: `2px solid ${tracked(player) ? 'var(--primary)' : 'var(--border)'}`, borderRadius: 6, padding: '4px 10px', opacity: role === 'middle' ? 0.7 : 1, color: 'var(--text)' }}>
            {player}{role === 'middle' ? ' (waits)' : ''}
          </li>
        })}
      </ol>}
      <div aria-label="Pairs this round" style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        {step.pairs?.length
          ? step.pairs.map(([a, b], i) => {
            const hit = tracked(a) || tracked(b)
            return <span key={i} data-role={hit ? 'focus' : undefined} style={{ border: '1px solid var(--border)', borderRadius: 6, padding: '2px 8px', background: hit ? 'var(--surface2)' : 'transparent', color: 'var(--text)' }}>
              {`${a} vs ${b}`}
            </span>
          })
          : <span>{isDone ? 'The search is finished.' : 'No pairs: one player is left.'}</span>}
      </div>
      {step.next && <p style={{ margin: 0 }}>{`Next row: ${step.next.join(', ')}`}</p>}
      <output aria-label="Rounds recorded">{`Recorded rounds: ${step.found?.length ? step.found.join(', ') : 'none yet'}`}</output>
    </section>
  )
}
