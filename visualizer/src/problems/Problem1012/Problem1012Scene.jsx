// Draws the state of one frame: n's places with the current place marked, the digits used so far, and the distinct count.
export default function Problem1012Scene({ run, step }) {
  if (!run || !step) return <section className="p1012-scene"><p>Press Play to walk the digits of n from the left.</p></section>
  const digits = step.digits ?? []
  return (
    <section className="p1012-scene" aria-label={`Digits of ${run.input.n}`} style={{ display: 'grid', gap: '0.75rem' }}>
      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
        {digits.map((d, i) => (
          <span key={i} style={{ padding: '0.4rem 0.7rem', borderRadius: 8, border: '1px solid currentColor', fontWeight: i === step.index ? 700 : 400, opacity: step.index === -1 || i <= step.index ? 1 : 0.45 }}>
            <small>place {i + 1}</small> <strong>{d}</strong>
          </span>
        ))}
      </div>
      <p style={{ margin: 0 }}>Digits used so far: {step.used?.length ? step.used.join(', ') : 'none'}</p>
      <p style={{ margin: 0 }}>Counted with all different digits: <strong>{step.distinct}</strong></p>
    </section>
  )
}
