// Draws the state of one frame: the places of the target in the base, the place being handled, and the two running totals.
export default function Problem964Scene({ run, step }) {
  if (!run || !step) return <section className="p964-scene"><p>Press Play to read the target one place at a time.</p></section>
  const { x } = run.input
  const digits = step.digits ?? []
  return (
    <section className="p964-scene" aria-label={`Target ${run.input.target} in base ${x}`} style={{ display: 'grid', gap: '0.75rem' }}>
      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
        {digits.map((d, i) => (
          <span key={i} style={{ padding: '0.4rem 0.7rem', borderRadius: 8, border: '1px solid currentColor', fontWeight: i === step.index ? 700 : 400, opacity: step.index === -1 || i <= step.index ? 1 : 0.45 }}>
            <small>place {i + 1}</small> <strong>{d}</strong>
          </span>
        ))}
      </div>
      <p style={{ margin: 0 }}>Base {x}. Lowest place first.</p>
      <div style={{ display: 'flex', gap: '1.25rem', flexWrap: 'wrap' }}>
        <span>upward total <strong>{step.pos}</strong></span>
        <span>borrowed total <strong>{step.neg}</strong></span>
        <span>places done <strong>{step.k}</strong></span>
      </div>
    </section>
  )
}
