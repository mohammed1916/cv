export default function OverviewVisual() {
  const books = [[2, 5], [3, 4], [4, 6], [1, 3], [5, 2]]
  return (
    <figure className="ov1105" aria-label="Pack books in order onto shelves of fixed width, starting a new shelf when one overflows">
      <style>{`
        .ov1105 { margin: 0; display: grid; gap: 8px; color: var(--text); }
        .ov1105 .shelf { display: flex; align-items: flex-end; gap: 3px; height: 62px; border-bottom: 3px solid var(--border); padding: 0 4px; }
        .ov1105 .bk { width: 18px; background: var(--surface2); border: 1px solid var(--border); border-radius: 2px 2px 0 0; animation: ov1105-in 4.5s ease-in-out infinite; }
        .ov1105 .bk:nth-child(2) { animation-delay: .4s; }
        .ov1105 .bk:nth-child(3) { animation-delay: .8s; }
        .ov1105 .shelf.two .bk { background: var(--primary); }
        @keyframes ov1105-in { 0%, 100% { transform: translateY(-10px); opacity: .3 } 40%, 80% { transform: translateY(0); opacity: 1 } }
        .ov1105 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1105 .bk { animation: none } }
      `}</style>
      <div className="shelf">{books.slice(0, 3).map(([, h], i) => <span key={i} className="bk" style={{ height: `${h * 10}%` }} />)}</div>
      <div className="shelf two">{books.slice(3).map(([, h], i) => <span key={i} className="bk" style={{ height: `${h * 10}%` }} />)}</div>
      <div className="note">books stay in order; a new shelf starts when the width runs out; the total height is what counts</div>
    </figure>
  )
}
