export default function OverviewVisual() {
  const positions = [1, 2, 3, 4, 5]
  const isPrime = n => n > 1 && Array.from({ length: n - 2 }, (_, i) => i + 2).every(d => n % d !== 0)
  return (
    <figure className="ov1175" aria-label="Count arrangements where prime positions hold prime numbers and other positions hold the rest">
      <style>{`
        .ov1175 { margin: 0; display: grid; gap: 10px; color: var(--text); justify-items: center; }
        .ov1175 .row { display: flex; gap: 6px; }
        .ov1175 .pos { width: 36px; height: 36px; display: grid; place-items: center; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); font-size: 12px; }
        .ov1175 .prime { border-color: var(--primary); color: var(--primary); animation: ov1175-glow 3.6s ease-in-out infinite; }
        .ov1175 .prime:nth-child(3) { animation-delay: .6s; }
        .ov1175 .prime:nth-child(4) { animation-delay: 1.2s; }
        @keyframes ov1175-glow { 0%, 100% { opacity: .5 } 50% { opacity: 1 } }
        .ov1175 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1175 .prime { animation: none } }
      `}</style>
      <div className="row">{positions.map(p => <span key={p} className={`pos${isPrime(p) ? ' prime' : ''}`}>{p}</span>)}</div>
      <div className="note">prime positions can only take prime values; the rest of the positions take the remaining numbers</div>
    </figure>
  )
}
