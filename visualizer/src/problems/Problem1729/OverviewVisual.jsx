const css = `
.ov1729-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1729-root svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.ov1729-st { opacity: 0; animation: ov1729-fade 12s linear infinite; }
.ov1729-st1 { animation-delay: 3s; }
.ov1729-st2 { animation-delay: 6s; }
.ov1729-st3 { animation-delay: 9s; }
@keyframes ov1729-fade { 0% { opacity: 1; } 24% { opacity: 1; } 25% { opacity: 0; } 100% { opacity: 0; } }
.ov1729-row { fill: var(--surface2); stroke: var(--border); stroke-width: 1; }
.ov1729-hit { fill: var(--primary); fill-opacity: .3; stroke: var(--primary); stroke-width: 1.5; }
.ov1729-tx { fill: var(--text); font: 600 12px ui-monospace, monospace; dominant-baseline: middle; }
.ov1729-hd { fill: var(--text-dim); font: 700 11px system-ui, sans-serif; dominant-baseline: middle; }
.ov1729-cap { fill: var(--text-dim); font: 500 12px system-ui, sans-serif; text-anchor: middle; }
.ov1729-goal { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1729-goal b { color: var(--text); }
@media (prefers-reduced-motion: reduce) {
  .ov1729-st { animation: none; opacity: 0; }
  .ov1729-st3 { opacity: 1; }
}
`

// Invented follow rows: [follower_id, user_id]. Count rows per user_id, ordered by user_id.
const rows = [[3, 2], [4, 2], [1, 5], [3, 5], [4, 5]]
const Rows = ({ cls = () => 'ov1729-row', shown = rows.length }) => rows.slice(0, shown).map(([f, u], i) => (
  <g key={i}>
    <rect className={cls(i)} x={10} y={30 + i * 22} width={150} height={18} rx={4} />
    <text className="ov1729-tx" x={18} y={40 + i * 22}>{`follower ${f} -> user ${u}`}</text>
  </g>
))

export default function OverviewVisual() {
  return (
    <div className="ov1729-root" role="img" aria-label="Group the follow rows by the user being followed, count each group, and list the users in id order.">
      <style>{css}</style>
      <svg viewBox="0 0 320 150" aria-hidden="true">
        <text className="ov1729-hd" x={18} y={18}>Follow rows</text>
        <g className="ov1729-st ov1729-st0">
          <Rows />
          <text className="ov1729-cap" x={250} y={60}>Group by user</text>
          <text className="ov1729-cap" x={250} y={80}>then count rows.</text>
        </g>
        <g className="ov1729-st ov1729-st1">
          <Rows cls={i => (i < 2 ? 'ov1729-hit' : 'ov1729-row')} />
          <text className="ov1729-cap" x={250} y={60}>User 2: two rows.</text>
          <text className="ov1729-cap" x={250} y={80}>Count 2.</text>
        </g>
        <g className="ov1729-st ov1729-st2">
          <Rows cls={i => (i >= 2 ? 'ov1729-hit' : 'ov1729-row')} />
          <text className="ov1729-cap" x={250} y={60}>User 5: three rows.</text>
          <text className="ov1729-cap" x={250} y={80}>Count 3.</text>
        </g>
        <g className="ov1729-st ov1729-st3">
          <text className="ov1729-tx" x={190} y={110}>user 2  followers 2</text>
          <text className="ov1729-tx" x={190} y={130}>user 5  followers 3</text>
          <text className="ov1729-cap" x={160} y={148}>Goal: one row per user, ordered by user id.</text>
        </g>
      </svg>
      <p className="ov1729-goal"><b>Goal:</b> for each user, the number of followers, listed in user id order.</p>
    </div>
  )
}
