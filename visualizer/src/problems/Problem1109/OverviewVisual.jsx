export default function OverviewVisual() {
  const flights = 5
  const booking = { from: 2, to: 4, seats: 3 }
  return (
    <figure className="ov1109" aria-label="Add a booking's seats to every flight in its range, then read each flight's total">
      <style>{`
        .ov1109 { margin: 0; display: grid; gap: 6px; color: var(--text); }
        .ov1109 .row { display: grid; grid-template-columns: repeat(5, 46px); gap: 4px; }
        .ov1109 .c { height: 30px; display: grid; place-items: center; border-radius: 6px; border: 1px solid var(--border); background: var(--surface2); font-size: 12px; }
        .ov1109 .span { background: var(--primary); color: var(--surface2); animation: ov1109-sweep 4s ease-in-out infinite; }
        @keyframes ov1109-sweep { 0%, 100% { opacity: .4 } 50% { opacity: 1 } }
        .ov1109 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1109 .span { animation: none } }
      `}</style>
      <div className="row">{Array.from({ length: flights }, (_, i) => i + 1).map(f => (
        <span key={f} className={`c${f >= booking.from && f <= booking.to ? ' span' : ''}`}>F{f}</span>
      ))}</div>
      <div className="note">a booking of {booking.seats} seats covers flights {booking.from} to {booking.to}; add it to each one in range</div>
    </figure>
  )
}
