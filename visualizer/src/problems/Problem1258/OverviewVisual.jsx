export default function OverviewVisual() {
  const pairs = [['happy', 'glad'], ['glad', 'joyful']]
  const sentence = ['I', 'am', 'happy']
  return (
    <figure className="ov1258" aria-label="Expand a sentence by swapping words for synonyms, where synonyms link transitively">
      <style>{`
        .ov1258 { margin: 0; display: grid; gap: 10px; color: var(--text); justify-items: center; }
        .ov1258 .links { display: flex; gap: 8px; font-size: 12px; }
        .ov1258 .lk { padding: 3px 8px; border-radius: 999px; border: 1px solid var(--border); background: var(--surface2); }
        .ov1258 .lk.on { border-color: var(--primary); animation: ov1258-chain 3.6s ease-in-out infinite; }
        .ov1258 .lk.on:nth-child(2) { animation-delay: .8s; }
        @keyframes ov1258-chain { 0%, 100% { opacity: .5 } 50% { opacity: 1 } }
        .ov1258 .sen { font-family: ui-monospace, monospace; font-size: 13px; }
        .ov1258 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1258 .lk.on { animation: none } }
      `}</style>
      <div className="links">{pairs.map(([a, b]) => <span key={a} className="lk on">{a} ↔ {b}</span>)}</div>
      <div className="sen">{sentence.join(' ')}</div>
      <div className="note">synonyms chain together, so happy can become joyful; each word is replaced one slot at a time</div>
    </figure>
  )
}
