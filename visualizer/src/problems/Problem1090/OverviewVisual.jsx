export default function OverviewVisual() {
  const items = [{ v: 9, l: 'A' }, { v: 7, l: 'A' }, { v: 6, l: 'B' }, { v: 3, l: 'C' }]
  return (
    <figure className="ov1090" aria-label="Pick the highest-value items while each label stays within its usage limit">
      <style>{`
        .ov1090 { margin: 0; display: grid; gap: 8px; color: var(--text); }
        .ov1090 .row { display: flex; gap: 8px; }
        .ov1090 .it { width: 58px; padding: 6px; text-align: center; border-radius: 8px; border: 1px solid var(--border); background: var(--surface2); font-size: 12px; }
        .ov1090 .it.pick { border-color: var(--primary); animation: ov1090-take 3.4s ease-in-out infinite; }
        .ov1090 .it.skip { opacity: .35; }
        @keyframes ov1090-take { 0%, 100% { transform: translateY(0) } 50% { transform: translateY(-5px) } }
        .ov1090 .meter { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1090 .it.pick { animation: none } }
      `}</style>
      <div className="row">{items.map((it, i) => (
        <span key={i} className={`it ${i === 3 ? 'skip' : 'pick'}`}><b>{it.v}</b><br />label {it.l}</span>
      ))}</div>
      <div className="meter">greedy by value, a label may be used only so many times, and the item count is capped</div>
    </figure>
  )
}
