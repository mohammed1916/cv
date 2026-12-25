export default function OverviewVisual() {
  const rows = [['0', '1', ''], ['1', '10', '0'], ['2', '11', '1'], ['3', '100', '00'], ['4', '101', '01']]
  return (
    <figure className="ov1256" aria-label="Encode a number by adding one, writing it in binary, and dropping the leading one">
      <style>{`
        .ov1256 { margin: 0; display: grid; gap: 6px; color: var(--text); justify-items: center; }
        .ov1256 .r { display: grid; grid-template-columns: 34px 60px 60px; gap: 8px; font-family: ui-monospace, monospace; font-size: 12px; padding: 3px 8px; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); }
        .ov1256 .r.hi { border-color: var(--primary); animation: ov1256-glow 3.4s ease-in-out infinite; }
        .ov1256 .r.hi span:last-child { color: var(--primary); }
        @keyframes ov1256-glow { 0%, 100% { opacity: .6 } 50% { opacity: 1 } }
        .ov1256 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1256 .r.hi { animation: none } }
      `}</style>
      <div className="r"><span>num</span><span>num+1</span><span>code</span></div>
      {rows.map(([n, b, code]) => <div className={`r${n === '3' ? ' hi' : ''}`} key={n}><span>{n}</span><span>{b}</span><span>{code || '(empty)'}</span></div>)}
      <div className="note">write num+1 in binary and drop its leading 1; that leftover is the code</div>
    </figure>
  )
}
