// Row of cells for one trace frame: H hamster, . empty, B placed bucket. The current house is outlined.
export default function HamsterRowVisual({ step }) {
  const cells = [...step.cells];
  const placed = new Set(step.placed);
  return <div aria-label="Hamster row" style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      {cells.map((cell, i) => {
        const isBucket = placed.has(i);
        const label = isBucket ? 'B' : cell;
        const current = i === step.house;
        return <span key={i} title={`index ${i}`} style={{
          width: 34, height: 34, display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
          fontFamily: 'monospace', fontWeight: 700, borderRadius: 6,
          border: current ? '3px solid var(--accent, #0891b2)' : '1px solid var(--border)',
          background: isBucket ? '#0891b2' : cell === 'H' ? 'var(--surface2)' : 'transparent',
          color: isBucket ? '#fff' : 'var(--text)',
        }}>{label}</span>;
      })}
    </div>
    <small>house {step.house} · buckets {step.buckets}{step.result !== undefined ? ` · result ${step.result}` : ''}</small>
  </div>;
}
