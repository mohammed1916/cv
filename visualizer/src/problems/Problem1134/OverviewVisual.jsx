export default function OverviewVisual() {
  const digits = [1, 5, 3]
  return (
    <figure className="ov1134" aria-label="Raise each digit to the power of the digit count and compare the sum with the number">
      <style>{`
        .ov1134 { margin: 0; display: grid; gap: 10px; color: var(--text); justify-items: center; }
        .ov1134 .row { display: flex; gap: 8px; align-items: flex-end; }
        .ov1134 .d { display: grid; justify-items: center; font-size: 13px; }
        .ov1134 .bar { width: 26px; background: var(--primary); border-radius: 4px 4px 0 0; transform-origin: bottom; animation: ov1134-grow 3.6s ease-in-out infinite; }
        .ov1134 .d:nth-child(2) .bar { animation-delay: .4s; }
        .ov1134 .d:nth-child(3) .bar { animation-delay: .8s; }
        @keyframes ov1134-grow { 0%, 100% { transform: scaleY(.5) } 50% { transform: scaleY(1) } }
        .ov1134 .sum { font-weight: 700; color: var(--primary); }
        .ov1134 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1134 .bar { animation: none } }
      `}</style>
      <div className="row">{digits.map((d, i) => (
        <div className="d" key={i}><span>{d}</span><div className="bar" style={{ height: `${d * 6}px` }} /></div>
      ))}</div>
      <div className="sum">sum of each digit to the power of 3 is compared with the number</div>
      <div className="note">the power is the number of digits, so the test works for any length</div>
    </figure>
  )
}
