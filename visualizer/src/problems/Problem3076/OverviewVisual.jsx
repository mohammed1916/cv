export default function OverviewVisual() {
  const rows = [
    { word: 'cab', pick: 'c' },
    { word: 'ad', pick: null },
    { word: 'bad', pick: 'ba' },
  ]
  return (
    <div className="ov3076" role="img" aria-label="For each string, find the shortest substring that appears in no other string in the array">
      <style>{`
        .ov3076 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 14px; font-family: monospace; }
        .ov3076 .r { display: flex; gap: 10px; align-items: center; }
        .ov3076 .s { min-width: 56px; text-align: center; padding: 4px 8px; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); }
        .ov3076 .uniq { color: var(--primary); font-weight: 700; animation: ov3076-u 3.4s ease-in-out infinite; }
        .ov3076 .none { color: var(--text-dim); }
        .ov3076 .info { color: var(--text-dim); font-size: 11px; font-family: inherit; }
        @keyframes ov3076-u { 0%, 100% { opacity: 0.5 } 50% { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .ov3076 * { animation: none !important } }
      `}</style>
      {rows.map(r => (
        <div key={r.word} className="r">
          <span className="s">{r.word}</span>
          <span>→</span>
          <span className={r.pick ? 'uniq' : 'none'}>{r.pick ?? 'none'}</span>
        </div>
      ))}
      <div className="info">shortest substring found in no other string; ties go to the smallest</div>
    </div>
  )
}
