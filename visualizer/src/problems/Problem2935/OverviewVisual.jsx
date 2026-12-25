export default function OverviewVisual() {
  const vals = [3, 9, 12]
  return (
    <div className="ov2935" role="img" aria-label="Strong pairs are found with a sorted scan and a bit trie, keeping only the best XOR">
      <style>{`
        .ov2935 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 12px 0; color: var(--text); font-size: 12px; }
        .ov2935 .sorted { display: flex; gap: 6px; }
        .ov2935 .c { width: 36px; text-align: center; padding: 6px 0; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); }
        .ov2935 .lo { border-color: #0ea5e9; animation: ov2935-lo 4s ease-in-out infinite; }
        .ov2935 .hi { border-color: #f59e0b; animation: ov2935-hi 4s ease-in-out infinite; }
        .ov2935 .trie { font-family: monospace; color: var(--primary); font-size: 11px; }
        .ov2935 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov2935-lo { 0%, 100% { transform: translateX(0) } 50% { transform: translateX(8px) } }
        @keyframes ov2935-hi { 0%, 100% { transform: translateX(0) } 50% { transform: translateX(-8px) } }
        @media (prefers-reduced-motion: reduce) { .ov2935 * { animation: none !important } }
      `}</style>
      <div className="sorted">{vals.map((v, i) => <div key={i} className={`c ${i === 0 ? 'lo' : ''} ${i === 2 ? 'hi' : ''}`}>{v}</div>)}</div>
      <div className="trie">bits: 0011 · 1001 · 1100</div>
      <div className="info">large input: window the pairs, and query the best partner in a bit trie</div>
    </div>
  )
}
