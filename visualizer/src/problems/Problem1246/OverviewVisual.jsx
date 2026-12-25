export default function OverviewVisual() {
  const arr = [1, 2, 3, 2, 1]
  return (
    <figure className="ov1246" aria-label="Delete palindromic blocks from an array in as few moves as possible">
      <style>{`
        .ov1246 { margin: 0; display: grid; gap: 10px; color: var(--text); justify-items: center; }
        .ov1246 .row { display: flex; gap: 4px; }
        .ov1246 .n { min-width: 28px; text-align: center; padding: 5px 6px; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); font-size: 12px; }
        .ov1246 .pal { border-color: var(--primary); color: var(--primary); animation: ov1246-gone 4s ease-in-out infinite; }
        @keyframes ov1246-gone { 0%, 35% { opacity: 1; transform: translateY(0) } 65%, 100% { opacity: .2; transform: translateY(6px) } }
        .ov1246 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1246 .pal { animation: none; opacity: .4 } }
      `}</style>
      <div className="row">{arr.map((v, i) => <span key={i} className={`n${i >= 0 ? ' pal' : ''}`}>{v}</span>)}</div>
      <div className="note">this whole array is a palindrome, so one move clears it; in general, removing a palindrome block each move is the goal</div>
    </figure>
  )
}
