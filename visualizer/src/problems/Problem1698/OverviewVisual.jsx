const css = `
.ov1698-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1698-root svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.ov1698-st { opacity: 0; animation: ov1698-fade 12s linear infinite; }
.ov1698-st1 { animation-delay: 3s; }
.ov1698-st2 { animation-delay: 6s; }
.ov1698-st3 { animation-delay: 9s; }
@keyframes ov1698-fade { 0% { opacity: 1; } 24% { opacity: 1; } 25% { opacity: 0; } 100% { opacity: 0; } }
.ov1698-row { fill: var(--surface2); stroke: var(--border); stroke-width: 1; }
.ov1698-new { fill: var(--primary); fill-opacity: .3; stroke: var(--primary); stroke-width: 1.4; }
.ov1698-same { fill: none; stroke: var(--text-dim); stroke-dasharray: 4 3; stroke-width: 1.2; }
.ov1698-tx { fill: var(--text); font: 700 13px ui-monospace, monospace; dominant-baseline: middle; }
.ov1698-lb { fill: var(--text-dim); font: 600 11px system-ui, sans-serif; dominant-baseline: middle; }
.ov1698-cap { fill: var(--text-dim); font: 500 12px system-ui, sans-serif; text-anchor: middle; }
.ov1698-big { fill: var(--text); font: 700 22px system-ui, sans-serif; text-anchor: middle; }
.ov1698-goal { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1698-goal b { color: var(--text); }
@media (prefers-reduced-motion: reduce) {
  .ov1698-st { animation: none; opacity: 0; }
  .ov1698-st3 { opacity: 1; }
}
`

// s = "aba". Suffixes: aba (start 0), ba (start 1), a (start 2). Sorted: a, aba, ba.
// Each suffix adds its length minus the shared prefix with the previous sorted suffix.
const Suffixes = ({ rows, cls = () => 'ov1698-row' }) => rows.map((r, i) => (
  <g key={r.s}>
    <rect className={cls(i)} x={10} y={30 + i * 30} width={300} height={24} rx={5} />
    <text className="ov1698-tx" x={20} y={43 + i * 30}>{r.s}</text>
    <text className="ov1698-lb" x={100} y={43 + i * 30}>{r.note}</text>
  </g>
))
const raw = [{ s: 'aba', note: 'start 0' }, { s: 'ba', note: 'start 1' }, { s: 'a', note: 'start 2' }]
const sorted = [{ s: 'a', note: 'new 1, lcp 0' }, { s: 'aba', note: 'new 2, lcp 1' }, { s: 'ba', note: 'new 2, lcp 0' }]

export default function OverviewVisual() {
  return (
    <div className="ov1698-root" role="img" aria-label="Sort the suffixes; each suffix adds the prefixes not already seen from the previous one.">
      <style>{css}</style>
      <svg viewBox="0 0 320 180" aria-hidden="true">
        <g className="ov1698-st ov1698-st0">
          <Suffixes rows={raw} />
          <text className="ov1698-cap" x={160} y={130}>Suffixes of "aba", in their original start order.</text>
          <text className="ov1698-cap" x={160} y={150}>A new prefix is a substring not seen yet.</text>
        </g>
        <g className="ov1698-st ov1698-st1">
          <Suffixes rows={sorted} cls={i => (i === 0 ? 'ov1698-new' : 'ov1698-row')} />
          <text className="ov1698-cap" x={160} y={130}>Sorted: a, aba, ba. "a" adds 1 new substring.</text>
          <text className="ov1698-cap" x={160} y={150}>Adjacent suffixes share a prefix, so count only the rest.</text>
        </g>
        <g className="ov1698-st ov1698-st2">
          <Suffixes rows={sorted} cls={i => (i === 1 ? 'ov1698-new' : 'ov1698-row')} />
          <text className="ov1698-cap" x={160} y={130}>"aba" shares "a": 3 - 1 = 2 new ("ab", "aba").</text>
          <text className="ov1698-cap" x={160} y={150}>Running count: 1 + 2 = 3.</text>
        </g>
        <g className="ov1698-st ov1698-st3">
          <Suffixes rows={sorted} cls={i => (i === 2 ? 'ov1698-new' : 'ov1698-same')} />
          <text className="ov1698-big" x={160} y={126}>5</text>
          <text className="ov1698-cap" x={160} y={150}>"ba" adds "b" and "ba". Goal: 5 distinct substrings.</text>
        </g>
      </svg>
      <p className="ov1698-goal"><b>Goal:</b> count distinct non-empty substrings, using sorted suffixes and shared prefixes.</p>
    </div>
  )
}
