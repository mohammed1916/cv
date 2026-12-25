export default function OverviewVisual() {
  const start = 'aabbc'
  const rounds = [start]
  let cur = start
  while (cur.length) {
    const seen = new Set()
    let next = ''
    const removed = new Set()
    for (const c of cur) { if (!seen.has(c)) { seen.add(c); removed.add(c) } }
    const used = new Set()
    for (const c of cur) {
      if (removed.has(c) && !used.has(c)) { used.add(c); continue }
      next += c
    }
    if (next === cur) break
    cur = next
    rounds.push(cur)
  }
  return (
    <div className="ov3039" role="img" aria-label="Each round removes the first copy of every letter still present; report the string just before it empties">
      <style>{`
        .ov3039 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 13px; font-family: monospace; }
        .ov3039 .r { display: flex; gap: 10px; align-items: center; }
        .ov3039 .s { display: flex; gap: 3px; min-width: 110px; padding: 4px 8px; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); }
        .ov3039 .last { border-color: var(--primary); color: var(--primary); font-weight: 700; animation: ov3039-p 3.2s ease-in-out infinite; }
        .ov3039 .info { color: var(--text-dim); font-size: 11px; font-family: inherit; }
        @keyframes ov3039-p { 0%, 100% { opacity: 0.5 } 50% { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .ov3039 * { animation: none !important } }
      `}</style>
      {rounds.map((r, i) => (
        <div key={i} className="r">
          <span className="s">{(r || '∅').split('').map((c, j) => <span key={j}>{c}</span>)}</span>
          <span>{i === rounds.length - 1 ? 'empty' : i === rounds.length - 2 ? 'answer' : `round ${i + 1}`}</span>
        </div>
      ))}
      <div className="info">the state just before the string empties is the answer</div>
    </div>
  )
}
