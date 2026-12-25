export default function OverviewVisual() {
  const suffix = '124'
  const examples = ['1124', '5124', '9124']
  return (
    <div className="ov2999" role="img" aria-label="Count integers in a range that end with a fixed suffix and whose other digits are all within a limit">
      <style>{`
        .ov2999 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 14px; font-family: monospace; }
        .ov2999 .row { display: flex; gap: 10px; }
        .ov2999 .n { padding: 6px 10px; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); }
        .ov2999 .pre { color: var(--text-dim); }
        .ov2999 .suf { color: var(--primary); font-weight: 700; }
        .ov2999 .info { color: var(--text-dim); font-size: 11px; font-family: inherit; }
        .ov2999 .ok { animation: ov2999-ok 3.2s ease-in-out infinite; }
        .ov2999 .n2 { animation-delay: 1s; }
        @keyframes ov2999-ok { 0%, 100% { opacity: 0.5 } 50% { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .ov2999 * { animation: none !important } }
      `}</style>
      <div className="row">
        {examples.map((n, i) => (
          <span key={n} className={`n ok ${i === 1 ? 'n2' : ''}`}>
            <span className="pre">{n.slice(0, n.length - suffix.length)}</span><span className="suf">{suffix}</span>
          </span>
        ))}
      </div>
      <div className="info">the fixed ending is shown in amber; the leading digits must stay within the limit</div>
    </div>
  )
}
