export default function OverviewVisual() {
  const threads = ['Fizz', 'Buzz', 'FizzBuzz', 'number']
  return (
    <figure className="ov1195" aria-label="Four threads take turns printing Fizz, Buzz, FizzBuzz or the number in order">
      <style>{`
        .ov1195 { margin: 0; display: grid; gap: 8px; color: var(--text); justify-items: center; }
        .ov1195 .row { display: flex; gap: 8px; }
        .ov1195 .t { padding: 6px 8px; border-radius: 6px; border: 1px solid var(--border); background: var(--surface2); font-size: 12px; opacity: .4; animation: ov1195-turn 4s steps(4) infinite; }
        .ov1195 .t:nth-child(2) { animation-delay: 1s; }
        .ov1195 .t:nth-child(3) { animation-delay: 2s; }
        .ov1195 .t:nth-child(4) { animation-delay: 3s; }
        @keyframes ov1195-turn { 0%, 24% { opacity: 1; border-color: var(--primary) } 25%, 100% { opacity: .4; border-color: var(--border) } }
        .ov1195 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1195 .t { animation: none; opacity: 1 } }
      `}</style>
      <div className="row">{threads.map(t => <span key={t} className="t">{t}</span>)}</div>
      <div className="note">each number from 1 to n is printed by the thread that matches its rule, in order</div>
    </figure>
  )
}
