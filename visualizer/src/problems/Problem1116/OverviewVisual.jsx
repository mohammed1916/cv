export default function OverviewVisual() {
  const seq = ['0', '1', '0', '2', '0', '3']
  return (
    <figure className="ov1116" aria-label="Zero thread alternates with odd and even threads to print 0 1 0 2 0 3">
      <style>{`
        .ov1116 { margin: 0; display: grid; gap: 10px; color: var(--text); justify-items: center; }
        .ov1116 .seq { display: flex; gap: 6px; }
        .ov1116 .n { width: 32px; height: 32px; display: grid; place-items: center; border-radius: 6px; border: 1px solid var(--border); background: var(--surface2); font-family: ui-monospace, monospace; }
        .ov1116 .zero { border-color: var(--primary); color: var(--primary); }
        .ov1116 .n { animation: ov1116-in 6s steps(6) infinite; }
        @keyframes ov1116-in { 0%, 100% { opacity: .5 } 50% { opacity: 1 } }
        .ov1116 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1116 .n { animation: none } }
      `}</style>
      <div className="seq">{seq.map((v, i) => <span key={i} className={`n${v === '0' ? ' zero' : ''}`}>{v}</span>)}</div>
      <div className="note">zero is printed between every number; odd and even threads take turns after it</div>
    </figure>
  )
}
