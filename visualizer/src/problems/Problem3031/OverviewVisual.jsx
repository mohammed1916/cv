export default function OverviewVisual() {
  const word = 'abcabcab'
  const k = 3
  return (
    <div className="ov3031" role="img" aria-label="Find the smallest number of steps where removing a fixed count from the front leaves the word unchanged from its start, for a long word">
      <style>{`
        .ov3031 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 14px; font-family: monospace; }
        .ov3031 .row { display: flex; gap: 2px; }
        .ov3031 .c { width: 18px; text-align: center; padding: 3px 0; border-radius: 4px; background: var(--surface2); border: 1px solid var(--border); }
        .ov3031 .gone { opacity: 0.3; text-decoration: line-through; animation: ov3031-g 3.2s ease-in-out infinite; }
        .ov3031 .info { color: var(--text-dim); font-size: 11px; font-family: inherit; }
        @keyframes ov3031-g { 0%, 100% { opacity: 0.2 } 50% { opacity: 0.6 } }
        @media (prefers-reduced-motion: reduce) { .ov3031 * { animation: none !important } }
      `}</style>
      <div className="row">{word.split('').map((c, i) => <div key={i} className={`c ${i < k ? 'gone' : ''}`}>{c}</div>)}</div>
      <div className="info">drop {k} letters from the front and append k letters at the end; find the fewest steps to match the start again</div>
    </div>
  )
}
