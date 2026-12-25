export default function OverviewVisual() {
  const s = 'abcda'.split('')
  return (
    <figure className="ov1216" aria-label="Pair up matching letters from both ends, removing at most a set number of characters">
      <style>{`
        .ov1216 { margin: 0; display: grid; gap: 10px; color: var(--text); justify-items: center; }
        .ov1216 .row { display: flex; gap: 4px; font-family: ui-monospace, monospace; font-size: 16px; }
        .ov1216 .c { width: 24px; text-align: center; }
        .ov1216 .end { color: var(--primary); animation: ov1216-close 3.6s ease-in-out infinite; }
        .ov1216 .end.b { animation-delay: 1.8s; }
        @keyframes ov1216-close { 0%, 100% { transform: translateX(0) } 50% { transform: translateX(4px) } }
        .ov1216 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1216 .end { animation: none } }
      `}</style>
      <div className="row">{s.map((c, i) => <span key={i} className={`c${i === 0 || i === s.length - 1 ? ' end' : ''}${i === s.length - 1 ? ' b' : ''}`}>{c}</span>)}</div>
      <div className="note">two pointers move inward; a mismatch costs one deletion, and the allowance decides the answer</div>
    </figure>
  )
}
