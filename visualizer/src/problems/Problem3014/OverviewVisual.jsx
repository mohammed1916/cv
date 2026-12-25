export default function OverviewVisual() {
  const keys = Array.from({ length: 8 }, (_, i) => i + 1)
  return (
    <div className="ov3014" role="img" aria-label="Each key holds letters; the first letter on a key costs one press, the second two, and so on">
      <style>{`
        .ov3014 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 12px; }
        .ov3014 .keys { display: grid; grid-template-columns: repeat(4, 56px); gap: 6px; }
        .ov3014 .k { border: 1px solid var(--border); border-radius: 6px; background: var(--surface2); text-align: center; padding: 4px 0; }
        .ov3014 .k b { display: block; color: var(--primary); }
        .ov3014 .press { color: var(--primary); animation: ov3014-p 2.8s steps(4, end) infinite; font-weight: 700; }
        .ov3014 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov3014-p { 0% { opacity: 0.3 } 50% { opacity: 1 } 100% { opacity: 0.3 } }
        @media (prefers-reduced-motion: reduce) { .ov3014 * { animation: none !important } }
      `}</style>
      <div className="keys">
        {keys.map(k => <div key={k} className="k"><b>key {k}</b><span className="press">{k <= 4 ? '1 · 2 · 3' : '1 · 2'} presses</span></div>)}
      </div>
      <div className="info">frequent letters go on the cheapest presses; count total presses</div>
    </div>
  )
}
