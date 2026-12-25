export default function OverviewVisual() {
  const counts = { a: 2, b: 1, c: 1 }
  return (
    <figure className="ov1177" aria-label="Decide whether a substring can become a palindrome after a limited number of letter changes">
      <style>{`
        .ov1177 { margin: 0; display: grid; gap: 10px; color: var(--text); justify-items: center; }
        .ov1177 .pal { display: flex; gap: 4px; font-family: ui-monospace, monospace; }
        .ov1177 .c { width: 28px; height: 28px; display: grid; place-items: center; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); }
        .ov1177 .mirror { border-color: var(--primary); animation: ov1177-mirror 3.6s ease-in-out infinite; }
        .ov1177 .mirror:nth-child(2) { animation-delay: .6s; }
        @keyframes ov1177-mirror { 0%, 100% { opacity: .5 } 50% { opacity: 1 } }
        .ov1177 .tally { font-size: 12px; color: var(--primary); }
        .ov1177 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1177 .mirror { animation: none } }
      `}</style>
      <div className="pal">{['a', 'b', 'a', 'c'].map((ch, i) => <span key={i} className={`c${i % 2 === 0 ? ' mirror' : ''}`}>{ch}</span>)}</div>
      <div className="tally">letter counts: a {counts.a}, b {counts.b}, c {counts.c}; odd-count letters need pairing</div>
      <div className="note">a substring can be rearranged into a palindrome when its odd-count letters, minus the allowed changes, fit</div>
    </figure>
  )
}
