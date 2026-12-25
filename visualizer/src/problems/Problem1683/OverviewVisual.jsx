const css = `
.ov1683-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1683-root svg { width: 100%; max-width: 460px; height: auto; overflow: visible; }
.ov1683-st { opacity: 0; animation: ov1683-fade 12s linear infinite; }
.ov1683-st1 { animation-delay: 3s; }
.ov1683-st2 { animation-delay: 6s; }
.ov1683-st3 { animation-delay: 9s; }
@keyframes ov1683-fade { 0% { opacity: 1; } 24% { opacity: 1; } 25% { opacity: 0; } 100% { opacity: 0; } }
.ov1683-row { fill: var(--surface2); stroke: var(--border); stroke-width: 1; }
.ov1683-bar { fill: var(--text-dim); fill-opacity: .35; }
.ov1683-keep { fill: var(--primary); fill-opacity: .55; }
.ov1683-cut { stroke: var(--primary); stroke-width: 1.6; stroke-dasharray: 4 3; }
.ov1683-tx { fill: var(--text); font: 600 12px system-ui, sans-serif; dominant-baseline: middle; }
.ov1683-lb { fill: var(--text-dim); font: 600 11px system-ui, sans-serif; }
.ov1683-cap { fill: var(--text-dim); font: 500 12px system-ui, sans-serif; text-anchor: middle; }
.ov1683-goal { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1683-goal b { color: var(--text); }
@media (prefers-reduced-motion: reduce) {
  .ov1683-st { animation: none; opacity: 0; }
  .ov1683-st3 { opacity: 1; }
}
`

// Invented tweets. The filter keeps content longer than 15 characters.
const tweets = [
  { id: 1, text: 'hi there', len: 8 },
  { id: 2, text: 'morning sunshine!!', len: 18 },
  { id: 3, text: 'ok', len: 2 },
  { id: 4, text: 'lunch was great today', len: 21 },
]
const X0 = 96
const S = 5
const TH = X0 + 15 * S

const Rows = ({ mark = () => 'ov1683-bar' }) => tweets.map((t, i) => (
  <g key={t.id}>
    <rect className="ov1683-row" x={8} y={22 + i * 32} width={304} height={26} rx={5} />
    <text className="ov1683-lb" x={16} y={36 + i * 32}>{t.id}</text>
    <text className="ov1683-tx" x={34} y={36 + i * 32}>{`len ${t.len}`}</text>
    <rect className={mark(t)} x={X0} y={28 + i * 32} width={t.len * S} height={14} rx={3} />
  </g>
))

export default function OverviewVisual() {
  return (
    <div className="ov1683-root" role="img" aria-label="Measure each tweet's length, keep the ids whose length is above 15, and list them in id order.">
      <style>{css}</style>
      <svg viewBox="0 0 320 190" aria-hidden="true">
        <line className="ov1683-cut" x1={TH} y1={16} x2={TH} y2={150} />
        <text className="ov1683-lb" x={TH + 4} y={12}>15</text>
        <g className="ov1683-st ov1683-st0">
          <Rows />
          <text className="ov1683-cap" x={160} y={172}>Keep the tweet ids whose content is longer than 15.</text>
        </g>
        <g className="ov1683-st ov1683-st1">
          <Rows mark={t => (t.len > 15 ? 'ov1683-keep' : 'ov1683-bar')} />
          <text className="ov1683-cap" x={160} y={172}>Tweets 1 and 3 are 15 or fewer characters, so they are dropped.</text>
        </g>
        <g className="ov1683-st ov1683-st2">
          <Rows mark={t => (t.len > 15 ? 'ov1683-keep' : 'ov1683-bar')} />
          <text className="ov1683-cap" x={160} y={172}>Tweet 2 has 18 characters, above 15, so its id is kept.</text>
        </g>
        <g className="ov1683-st ov1683-st3">
          <Rows mark={t => (t.len > 15 ? 'ov1683-keep' : 'ov1683-bar')} />
          <text className="ov1683-cap" x={160} y={172}>Tweet 4 also passes: result ids 2 and 4, sorted by id.</text>
        </g>
      </svg>
      <p className="ov1683-goal"><b>Goal:</b> return the ids of tweets with more than 15 characters, in ascending order.</p>
    </div>
  )
}
