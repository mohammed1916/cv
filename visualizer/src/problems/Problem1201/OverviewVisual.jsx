export default function OverviewVisual() {
  return (
    <figure className="ov1201" aria-label="List numbers divisible by any of three divisors in order and stop at the n-th">
      <style>{`
        .ov1201 { margin: 0; display: grid; gap: 8px; color: var(--text); justify-items: center; }
        .ov1201 .row { display: flex; gap: 6px; }
        .ov1201 .n { min-width: 32px; text-align: center; padding: 5px 6px; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); font-size: 12px; }
        .ov1201 .hit { border-color: var(--primary); color: var(--primary); animation: ov1201-blink 3.6s ease-in-out infinite; }
        .ov1201 .hit:nth-child(3) { animation-delay: .6s; }
        @keyframes ov1201-blink { 0%, 100% { opacity: .5 } 50% { opacity: 1 } }
        .ov1201 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1201 .hit { animation: none } }
      `}</style>
      <div className="row">{[1, 2, 3, 4, 5, 6].map(v => (
        <span key={v} className={`n${v % 3 === 0 || v % 5 === 0 ? ' hit' : ''}`}>{v}</span>
      ))}</div>
      <div className="note">highlighted values are divisible by at least one divisor; count them until the n-th</div>
    </figure>
  )
}
