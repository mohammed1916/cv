export default function OverviewVisual() {
  const timeline = [
    { who: 'V1', steps: ['watch', 'watch', 'stream'] },
    { who: 'V2', steps: ['watch', 'watch'] },
  ]
  return (
    <div className="ov2995" role="img" aria-label="Viewers who later started streaming are found, then their streams after the first session are counted">
      <style>{`
        .ov2995 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 12px 0; color: var(--text); font-size: 12px; }
        .ov2995 .lane { display: flex; gap: 4px; align-items: center; }
        .ov2995 .who { width: 30px; color: var(--text-dim); }
        .ov2995 .e { padding: 4px 8px; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); }
        .ov2995 .stream { border-color: var(--primary); color: var(--primary); font-weight: 700; animation: ov2995-s 3.2s ease-in-out infinite; }
        .ov2995 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov2995-s { 0%, 100% { opacity: 0.5 } 50% { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .ov2995 * { animation: none !important } }
      `}</style>
      {timeline.map(t => (
        <div key={t.who} className="lane">
          <span className="who">{t.who}</span>
          {t.steps.map((s, i) => <span key={i} className={`e ${s === 'stream' ? 'stream' : ''}`}>{s}</span>)}
        </div>
      ))}
      <div className="info">once a viewer streams, count their streams after that first session</div>
    </div>
  )
}
