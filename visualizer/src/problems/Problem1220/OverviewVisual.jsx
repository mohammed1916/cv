export default function OverviewVisual() {
  const vowels = ['a', 'e', 'i', 'o', 'u']
  const rules = [['a', 'e'], ['e', 'a i'], ['i', 'a e o u'], ['o', 'i u'], ['u', 'a']]
  return (
    <figure className="ov1220" aria-label="Count vowel strings of a given length where each vowel may only follow certain vowels">
      <style>{`
        .ov1220 { margin: 0; display: grid; gap: 10px; color: var(--text); justify-items: center; }
        .ov1220 .row { display: flex; gap: 6px; }
        .ov1220 .v { width: 30px; height: 30px; display: grid; place-items: center; border-radius: 50%; background: var(--surface2); border: 1px solid var(--border); font-size: 12px; }
        .ov1220 .v.hot { border-color: var(--primary); color: var(--primary); animation: ov1220-pulse 3.4s ease-in-out infinite; }
        @keyframes ov1220-pulse { 0%, 100% { transform: scale(1) } 50% { transform: scale(1.1) } }
        .ov1220 .rules { font-size: 12px; color: var(--text-dim); font-family: ui-monospace, monospace; }
        .ov1220 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1220 .v.hot { animation: none } }
      `}</style>
      <div className="row">{vowels.map(v => <span key={v} className={`v${v === 'a' ? ' hot' : ''}`}>{v}</span>)}</div>
      <div className="rules">{rules.map(([a, b]) => `${a} → ${b}`).join('   ')}</div>
      <div className="note">build the string one letter at a time; a new letter depends only on the letter before it</div>
    </figure>
  )
}
