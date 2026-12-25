export default function OverviewVisual() {
  const cands = [
    { n: 'Ana', skills: ['SQL', 'Python', 'Stats'] },
    { n: 'Ben', skills: ['SQL', 'Python'] },
  ]
  const need = ['SQL', 'Python', 'Stats']
  return (
    <div className="ov3051" role="img" aria-label="Keep candidates who have every required skill">
      <style>{`
        .ov3051 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 12px; }
        .ov3051 .r { display: flex; gap: 8px; align-items: center; }
        .ov3051 .n { width: 40px; color: var(--text-dim); }
        .ov3051 .tag { padding: 2px 8px; border-radius: 10px; border: 1px solid var(--border); background: var(--surface2); }
        .ov3051 .have { border-color: var(--primary); color: var(--primary); font-weight: 700; }
        .ov3051 .ok { color: #16a34a; font-weight: 700; animation: ov3051-o 3s ease-in-out infinite; }
        .ov3051 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov3051-o { 0%, 100% { opacity: 0.4 } 50% { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .ov3051 * { animation: none !important } }
      `}</style>
      {cands.map(c => {
        const all = need.every(s => c.skills.includes(s))
        return (
          <div key={c.n} className="r">
            <span className="n">{c.n}</span>
            {need.map(s => <span key={s} className={`tag ${c.skills.includes(s) ? 'have' : ''}`}>{s}</span>)}
            {all && <span className="ok">✓</span>}
          </div>
        )
      })}
      <div className="info">a candidate needs all three required skills</div>
    </div>
  )
}
