export default function OverviewVisual() {
  const words = ['ab', 'abab', 'b']
  return (
    <div className="ov3045" role="img" aria-label="Count pairs where the earlier word is both a prefix and a suffix of the later one, using a trie-like check on large input">
      <style>{`
        .ov3045 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 13px; }
        .ov3045 .row { display: flex; gap: 10px; }
        .ov3045 .w { padding: 6px 10px; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); font-family: monospace; }
        .ov3045 .pair { border-color: var(--primary); color: var(--primary); animation: ov3045-p 3.4s ease-in-out infinite; }
        .ov3045 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov3045-p { 0%, 100% { opacity: 0.5 } 50% { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .ov3045 * { animation: none !important } }
      `}</style>
      <div className="row">{words.map((w, i) => <span key={w} className={`w ${i < 2 ? 'pair' : ''}`}>{w}</span>)}</div>
      <div className="info">the words are indexed; each later word checks its earlier matches quickly</div>
    </div>
  )
}
