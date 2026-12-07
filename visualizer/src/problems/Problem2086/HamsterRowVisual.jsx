// The input string is shown exactly as given. Buckets are separate state, drawn in their own track under it,
// and the current house is outlined. house and buckets are listed underneath.
const CELL = 30;
const box = { width: CELL, height: CELL, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'monospace', fontWeight: 700, borderRadius: 6, boxSizing: 'border-box' };
const rowLabel = { fontSize: 11, color: 'var(--text-dim, #64748B)', paddingRight: 6, textAlign: 'right' };

export default function HamsterRowVisual({ step, label }) {
  const cells = [...step.cells];
  const placed = new Set(step.placed);
  return <div aria-label={label ?? 'Hamsters and bucket state'} style={{ display: 'grid', gap: 6, justifyItems: 'center', maxWidth: '100%', overflowX: 'auto' }}>
    <div style={{ display: 'grid', gridTemplateColumns: `auto repeat(${cells.length}, ${CELL}px)`, gap: 4, alignItems: 'center' }}>
      <span style={rowLabel}>index</span>
      {cells.map((_, i) => <span key={`i${i}`} style={{ fontSize: 11, textAlign: 'center', color: 'var(--text-dim, #64748B)' }}>{i}</span>)}
      <span style={rowLabel}>hamsters</span>
      {cells.map((cell, i) => <span key={`c${i}`} style={{ ...box,
        border: i === step.house ? '2px solid #4F46E5' : '1px solid var(--border)',
        background: cell === 'H' ? 'var(--surface2)' : 'transparent', color: 'var(--text)' }}>{cell}</span>)}
      <span style={rowLabel}>buckets</span>
      {cells.map((_, i) => <span key={`b${i}`} style={{ ...box,
        border: placed.has(i) ? '1px solid #0891b2' : '1px dashed var(--border)',
        background: placed.has(i) ? '#0891b2' : 'transparent', color: '#fff' }}>{placed.has(i) ? 'B' : ''}</span>)}
    </div>
    <small style={{ fontFamily: 'monospace' }}>house = {step.house} · buckets = {step.buckets}{step.result !== undefined ? ` · returns ${step.result}` : ''}</small>
  </div>;
}
