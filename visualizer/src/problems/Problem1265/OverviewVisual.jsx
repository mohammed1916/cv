export default function OverviewVisual() {
  const nodes = [1, 2, 3]
  return (
    <figure className="ov1265" aria-label="Print an immutable linked list in reverse by visiting nodes through the given methods and printing as the calls unwind">
      <style>{`
        .ov1265 { margin: 0; display: grid; gap: 10px; color: var(--text); justify-items: center; }
        .ov1265 .chain { display: flex; gap: 4px; align-items: center; }
        .ov1265 .n { padding: 5px 10px; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); font-size: 13px; }
        .ov1265 .arr { color: var(--text-dim); }
        .ov1265 .out { display: flex; gap: 6px; font-size: 13px; }
        .ov1265 .o { color: var(--primary); animation: ov1265-print 4s ease-in-out infinite; }
        .ov1265 .o:nth-child(2) { animation-delay: .9s; }
        .ov1265 .o:nth-child(3) { animation-delay: 1.8s; }
        @keyframes ov1265-print { 0%, 100% { opacity: .3 } 50% { opacity: 1 } }
        .ov1265 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1265 .o { animation: none } }
      `}</style>
      <div className="chain">{nodes.map((v, i) => (
        <span key={v} style={{ display: 'contents' }}>{i > 0 && <span className="arr">→</span>}<span className="n">{v}</span></span>
      ))}</div>
      <div className="out">{[...nodes].reverse().map(v => <span key={v} className="o">{v}</span>)}</div>
      <div className="note">recurse to the end first, then print on the way back, so the values come out last to first</div>
    </figure>
  )
}
