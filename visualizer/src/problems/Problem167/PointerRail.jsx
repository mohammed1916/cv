// Every sorted number with its position. Dropped positions are dimmed, the two pointers are labelled,
// and a bar pair shows the sum against the target so the move decision is read from the picture.
export default function PointerRail({ run, step }) {
  const { numbers, target } = run.input
  const s = step.snapshot
  const scale = Math.max(1, ...numbers.map(Math.abs), Math.abs(target))
  const sumKnown = s.total !== null && s.total !== undefined
  const verdict = !sumKnown ? '' : s.total === target ? 'Match: this pair is the answer.' : s.total < target ? 'Too small: the left pointer moves right.' : 'Too large: the right pointer moves left.'
  return <section aria-label="Sorted numbers with pointers" style={{ display: 'grid', gap: 12 }}>
    <ol style={{ display: 'flex', gap: 6, flexWrap: 'wrap', listStyle: 'none', padding: 0, margin: 0 }}>
      {numbers.map((value, i) => {
        const role = i === s.left && i === s.right ? 'L·R' : i === s.left ? 'L' : i === s.right ? 'R' : ''
        const inWindow = i >= s.left && i <= s.right
        return <li key={i} data-index={i} data-role={role || undefined} style={{
          display: 'grid', justifyItems: 'center', minWidth: 46, padding: '6px 8px', boxSizing: 'border-box',
          fontFamily: 'monospace', color: 'var(--text)', opacity: inWindow ? 1 : 0.35,
          border: role ? '2px solid var(--primary)' : '1px solid var(--border)',
          background: role ? 'color-mix(in srgb, var(--primary) 24%, transparent)' : 'var(--surface2)',
        }}>
          <small style={{ color: 'var(--text-dim)' }}>{role || ' '}</small>
          <strong>{value}</strong>
          <small style={{ color: 'var(--text-dim)' }}>#{i + 1}</small>
        </li>
      })}
    </ol>
    {sumKnown && <div aria-label="Sum against target" style={{ display: 'grid', gap: 6 }}>
      <div style={{ display: 'grid', gridTemplateColumns: '64px 1fr 48px', gap: 8, alignItems: 'center' }}>
        <span>sum</span>
        <div aria-hidden="true" style={{ height: 12, border: '1px solid var(--border)', background: 'var(--surface2)' }}>
          <div style={{ width: `${(Math.abs(s.total) / scale) * 100}%`, height: '100%', background: 'var(--primary)' }} />
        </div>
        <strong>{s.total}</strong>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '64px 1fr 48px', gap: 8, alignItems: 'center' }}>
        <span>target</span>
        <div aria-hidden="true" style={{ height: 12, border: '1px solid var(--border)', background: 'var(--surface2)' }}>
          <div style={{ width: `${(Math.abs(target) / scale) * 100}%`, height: '100%', background: 'var(--text-dim)' }} />
        </div>
        <strong>{target}</strong>
      </div>
      <output>{verdict}</output>
    </div>}
    {!sumKnown && <output>{s.left === s.right || s.left > s.right ? 'The pointers met. No pair is left in the window.' : 'Pointers are set. Next: add the two pointed values.'}</output>}
  </section>
}
