export default function OverviewVisual() {
  const a = 5
  const b = 9
  const bits = (v) => v.toString(2).padStart(4, '0')
  return (
    <div className="ov2939" role="img" aria-label="Choose x bit by bit so that both XOR results with a and b are as large as possible">
      <style>{`
        .ov2939 { display: flex; flex-direction: column; align-items: center; gap: 6px; padding: 12px 0; color: var(--text); font-size: 14px; font-family: monospace; }
        .ov2939 .r { display: flex; gap: 6px; }
        .ov2939 .lbl { width: 44px; text-align: right; color: var(--text-dim); font-size: 12px; }
        .ov2939 .b { width: 22px; text-align: center; }
        .ov2939 .x { color: var(--primary); font-weight: 700; animation: ov2939-tog 3s steps(2, end) infinite; }
        .ov2939 .info { color: var(--text-dim); font-size: 11px; font-family: inherit; }
        @keyframes ov2939-tog { 0%, 100% { opacity: 1 } 50% { opacity: 0.3 } }
        @media (prefers-reduced-motion: reduce) { .ov2939 * { animation: none !important } }
      `}</style>
      <div className="r"><span className="lbl">a</span>{bits(a).split('').map((c, i) => <span key={i} className="b">{c}</span>)}</div>
      <div className="r"><span className="lbl">b</span>{bits(b).split('').map((c, i) => <span key={i} className="b">{c}</span>)}</div>
      <div className="r"><span className="lbl">x</span>{'0110'.split('').map((c, i) => <span key={i} className="b x">{c}</span>)}</div>
      <div className="info">pick each bit of x to balance the two XOR products, below 2^n</div>
    </div>
  )
}
