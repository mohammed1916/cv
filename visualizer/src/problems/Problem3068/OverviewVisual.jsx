export default function OverviewVisual() {
  const vals = [5, 2, 7]
  const k = 3
  return (
    <div className="ov3068" role="img" aria-label="Each value can be XOR-ed with k; choose which values to flip in pairs for the largest total">
      <style>{`
        .ov3068 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 13px; font-family: monospace; }
        .ov3068 .row { display: flex; gap: 10px; align-items: center; }
        .ov3068 .c { padding: 6px 10px; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); text-align: center; }
        .ov3068 .c small { display: block; color: var(--text-dim); font-size: 10px; }
        .ov3068 .flip { border-color: var(--primary); color: var(--primary); font-weight: 700; animation: ov3068-f 3.4s ease-in-out infinite; }
        .ov3068 .info { color: var(--text-dim); font-size: 11px; font-family: inherit; }
        @keyframes ov3068-f { 0%, 100% { transform: translateY(0) } 50% { transform: translateY(-4px) } }
        @media (prefers-reduced-motion: reduce) { .ov3068 * { animation: none !important } }
      `}</style>
      <div className="row">
        {vals.map((v, i) => <div key={i} className={`c ${i < 2 ? 'flip' : ''}`}>{v}<small>⊕ {k} = {v ^ k}</small></div>)}
      </div>
      <div className="info">XOR with k is optional; pick which values to change, in pairs, to maximise the sum</div>
    </div>
  )
}
