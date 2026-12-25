const css = `
.ov1728-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1728-root svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.ov1728-st { opacity: 0; animation: ov1728-fade 12s linear infinite; }
.ov1728-st1 { animation-delay: 3s; }
.ov1728-st2 { animation-delay: 6s; }
.ov1728-st3 { animation-delay: 9s; }
@keyframes ov1728-fade { 0% { opacity: 1; } 24% { opacity: 1; } 25% { opacity: 0; } 100% { opacity: 0; } }
.ov1728-cell { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1728-food { fill: var(--primary); fill-opacity: .35; stroke: var(--primary); stroke-width: 1.6; }
.ov1728-mouse { fill: var(--primary); fill-opacity: .7; stroke: var(--primary); stroke-width: 2; }
.ov1728-cat { fill: none; stroke: var(--text); stroke-width: 2; stroke-dasharray: 4 3; }
.ov1728-tx { fill: var(--text); font: 700 15px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1728-lb { fill: var(--text-dim); font: 600 11px system-ui, sans-serif; text-anchor: middle; }
.ov1728-cap { fill: var(--text-dim); font: 500 12px system-ui, sans-serif; text-anchor: middle; }
.ov1728-big { fill: var(--text); font: 700 20px system-ui, sans-serif; text-anchor: middle; }
.ov1728-goal { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1728-goal b { color: var(--text); }
@media (prefers-reduced-motion: reduce) {
  .ov1728-st { animation: none; opacity: 0; }
  .ov1728-st3 { opacity: 1; }
}
`

// One row: M (mouse), F (food), C (cat). Both jump 1 cell. The mouse moves first on each turn.
const cells = ['M', 'F', 'C']
const Row = ({ mouse = 0, cat = 2, cls = () => 'ov1728-cell' }) => cells.map((c, i) => (
  <g key={i}>
    <rect className={cls(i)} x={30 + i * 90} y={36} width={70} height={50} rx={8} />
    <text className="ov1728-tx" x={65 + i * 90} y={61}>{i === mouse ? 'M' : i === cat ? 'C' : c === 'F' ? 'F' : ''}</text>
    {i === cat && <rect className="ov1728-cat" x={26 + i * 90} y={32} width={78} height={58} rx={10} />}
  </g>
))

export default function OverviewVisual() {
  return (
    <div className="ov1728-root" role="img" aria-label="The mouse and cat take turns moving; the mouse wins by reaching the food before the cat catches it, and the game is decided by working backwards.">
      <style>{css}</style>
      <svg viewBox="0 0 320 130" aria-hidden="true">
        <g className="ov1728-st ov1728-st0">
          <Row />
          <text className="ov1728-cap" x={160} y={112}>Row: mouse, food, cat. Each jumps 1 cell per turn.</text>
        </g>
        <g className="ov1728-st ov1728-st1">
          <Row mouse={1} cat={2} cls={i => (i === 1 ? 'ov1728-mouse' : 'ov1728-cell')} />
          <text className="ov1728-cap" x={160} y={112}>Mouse moves first and steps onto the food.</text>
        </g>
        <g className="ov1728-st ov1728-st2">
          <Row mouse={1} cat={2} cls={i => (i === 1 ? 'ov1728-food' : 'ov1728-cell')} />
          <text className="ov1728-cap" x={160} y={112}>The cat never gets a move to catch it. Mouse wins.</text>
        </g>
        <g className="ov1728-st ov1728-st3">
          <text className="ov1728-big" x={160} y={70}>true (mouse wins)</text>
          <text className="ov1728-cap" x={160} y={100}>Goal: can the mouse force a win, given both play best?</text>
        </g>
      </svg>
      <p className="ov1728-goal"><b>Goal:</b> decide whether the mouse can force food first, playing against a cat, with both sides choosing best moves.</p>
    </div>
  )
}
