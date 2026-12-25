export default function OverviewVisual() {
  const nums = [2, 1, 3, 4]
  const k = 5
  const x = nums.reduce((a, b) => a ^ b, 0)
  return (
    <div className="ov2997" role="img" aria-label="Flip bits in the array so the XOR of all values equals the target, counting the flips">
      <style>{`
        .ov2997 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 13px; font-family: monospace; }
        .ov2997 .row { display: flex; gap: 6px; }
        .ov2997 .c { padding: 6px 8px; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); }
        .ov2997 .bit { color: var(--primary); animation: ov2997-b 3s ease-in-out infinite; }
        .ov2997 .info { color: var(--text-dim); font-size: 11px; font-family: inherit; }
        @keyframes ov2997-b { 0%, 100% { opacity: 0.5 } 50% { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .ov2997 * { animation: none !important } }
      `}</style>
      <div className="row">{nums.map((v, i) => <div key={i} className="c">{v}</div>)}</div>
      <div className="info">current XOR = {x.toString(2).padStart(3, '0')}, target k = {k.toString(2).padStart(3, '0')}</div>
      <div className="bit">differing bits are the flips to pay for</div>
    </div>
  )
}
