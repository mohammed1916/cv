export default function OverviewVisual() {
  const hex = '1A3'
  return (
    <figure className="ov1271" aria-label="Convert a number to hexadecimal, turning zeros into O and ones into I, and reject any other digit">
      <style>{`
        .ov1271 { margin: 0; display: grid; gap: 10px; color: var(--text); justify-items: center; }
        .ov1271 .row { display: flex; gap: 6px; }
        .ov1271 .c { width: 34px; height: 34px; display: grid; place-items: center; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); font-family: ui-monospace, monospace; font-size: 14px; }
        .ov1271 .map { color: var(--primary); animation: ov1271-swap 3.6s ease-in-out infinite; }
        .ov1271 .map:nth-child(2) { animation-delay: .9s; }
        @keyframes ov1271-swap { 0%, 100% { opacity: .5 } 50% { opacity: 1 } }
        .ov1271 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1271 .map { animation: none } }
      `}</style>
      <div className="row">{hex.split('').map((c, i) => <span key={i} className="c">{c}</span>)}</div>
      <div className="row">{hex.split('').map((c, i) => <span key={i} className={`c${c === 'A' || c === '1' ? ' map' : ''}`}>{c === '1' ? 'I' : c}</span>)}</div>
      <div className="note">convert, then only O, I and the letters A to F may appear; a 1 becomes I and a 0 becomes O</div>
    </figure>
  )
}
