// Unique scene for Problem 372: exponent digit strip (right to left), the base-power trio,
// the running result and the base^10 shift. It reads only the frame it is given.
export default function SuperPowScene({ run, step }) {
  const digits = run.input.digits
  const count = digits.length
  const processedFrom = count - step.processed.length
  const box = { padding: 12, borderRadius: 6, border: '2px solid var(--border)', background: 'var(--surface)' }
  const cell = { textAlign: 'center', padding: 8, borderRadius: 4, background: 'var(--surface2)' }
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14, padding: 8 }}>
      <section aria-label="Exponent digits">
        <h4 style={{ margin: '0 0 6px', fontSize: 13 }}>Exponent digits (processed right to left)</h4>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {digits.map((digit, index) => {
            const current = step.index === index
            const done = index >= processedFrom
            return <div key={index} style={{
              minWidth: 34, padding: '6px 8px', textAlign: 'center', fontFamily: 'monospace', fontWeight: 700,
              borderRadius: 4, border: `2px solid ${current ? '#0284c7' : done ? '#10b981' : 'var(--border)'}`,
              background: current ? '#dbeafe' : done ? '#d1fae5' : 'var(--surface2)',
            }}>
              <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>b[{index}]</div>
              {digit}
            </div>
          })}
        </div>
      </section>
      <section aria-label="Base power" style={box}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: 8 }}>
          <div style={cell}><div style={{ fontSize: 10 }}>base (mod 1337)</div><b>{step.base}</b></div>
          <div style={cell}><div style={{ fontSize: 10 }}>digit</div><b>{step.digit ?? '-'}</b></div>
          <div style={cell}><div style={{ fontSize: 10 }}>digit power</div><b>{step.power ?? '-'}</b></div>
          <div style={cell}><div style={{ fontSize: 10 }}>result</div><b>{step.result}</b></div>
        </div>
        <p style={{ margin: '8px 0 0', fontSize: 12, fontFamily: 'monospace', color: 'var(--text-muted)' }}>
          {step.message}
        </p>
      </section>
      <section aria-label="Final result" style={{ ...box, textAlign: 'center', fontSize: 20, fontWeight: 700, fontFamily: 'monospace' }}>
        <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{step.phase === 'done' ? 'Final result' : 'Result so far'}</div>
        {step.result}
      </section>
    </div>
  )
}
