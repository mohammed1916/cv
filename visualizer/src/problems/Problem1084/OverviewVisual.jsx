export default function OverviewVisual() {
  return (
    <figure className="ov1084" aria-label="Keep products whose every sale falls inside the window">
      <style>{`
        .ov1084 { margin: 0; display: grid; gap: 8px; color: var(--text); }
        .ov1084 .axis { position: relative; height: 14px; margin-left: 30px; }
        .ov1084 .win { position: absolute; top: -20px; bottom: -4px; left: 30%; width: 40%; border: 2px dashed var(--primary); border-radius: 6px; animation: ov1084-slide 5s ease-in-out infinite; }
        .ov1084 .p { display: flex; align-items: center; gap: 6px; height: 22px; font-size: 12px; }
        .ov1084 .p b { width: 24px; }
        .ov1084 .track { position: relative; flex: 1; height: 8px; background: var(--surface2); border-radius: 4px; }
        .ov1084 .bar { position: absolute; top: 0; bottom: 0; background: var(--text-dim); border-radius: 4px; }
        @keyframes ov1084-slide { 0%, 100% { left: 20% } 50% { left: 40% } }
        .ov1084 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1084 .win { animation: none } }
      `}</style>
      <div className="p"><b>X</b><div className="track"><span className="bar" style={{ left: '20%', width: '30%' }} /></div></div>
      <div className="p"><b>Y</b><div className="track"><span className="bar" style={{ left: '40%', width: '50%' }} /></div></div>
      <div className="p"><b>Z</b><div className="track"><span className="bar" style={{ left: '5%', width: '10%' }} /></div></div>
      <div className="axis"><span className="win" /></div>
      <div className="note">a sliding window marks the dates; products that stick out are dropped</div>
    </figure>
  )
}
