// Draws one frame of the binary-substring check: the string with the matched run highlighted, and the current number.
export default function Problem1016Scene({ step }) {
  const digits = step.s.split('')
  const width = step.current ? step.bits.length : 0
  const cell = (active, found) => ({
    display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 30, height: 36, margin: 2,
    borderRadius: 6, fontFamily: 'ui-monospace, monospace', fontSize: 16, fontWeight: 600,
    border: '1px solid #94a3b8', background: found ? '#bbf7d0' : active ? '#fde68a' : '#f8fafc', color: '#0f172a',
  })
  return <div style={{ padding: 12, fontFamily: 'inherit' }}>
    <div style={{ fontSize: 13, color: '#475569', marginBottom: 6 }}>String (length {step.s.length})</div>
    <div aria-label="binary string" style={{ display: 'flex', flexWrap: 'wrap' }}>
      {digits.map((d, i) => {
        const inMatch = step.position >= 0 && i >= step.position && i < step.position + width
        return <span key={i} style={cell(false, inMatch)}>{d}</span>
      })}
    </div>
    <div style={{ marginTop: 14, fontSize: 14, color: '#0f172a' }}>
      <div>Checking number: <strong>{step.current ?? '-'}</strong></div>
      <div>Its binary spelling: <strong style={{ fontFamily: 'ui-monospace, monospace' }}>{step.bits ?? '-'}</strong></div>
      <div>Target numbers: 1 to {step.n}</div>
      <div>Verdict so far: <strong>{step.found === false ? 'missing' : step.found === true ? 'found' : 'pending'}</strong></div>
    </div>
    <div style={{ marginTop: 10, height: 8, background: '#e2e8f0', borderRadius: 4, overflow: 'hidden' }} aria-label="progress">
      <div style={{ width: `${Math.min(100, (step.checked / step.n) * 100)}%`, height: '100%', background: '#0f766e' }} />
    </div>
  </div>
}
