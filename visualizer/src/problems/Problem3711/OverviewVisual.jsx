// Overview visual for Problem 3711: keep transactions while the balance stays nonnegative; when it dips, drop the most negative kept amount.
const GOAL = 'Keep transactions while the balance stays nonnegative, dropping the most negative one when it dips'

const TX = [5, -2, -6, 4]

export default function OverviewVisual() {
  return (
    <div className="ov3711" role="img" aria-label={GOAL}>
      <style>{`
.ov3711{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3711 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3711 .cell{fill:var(--surface);stroke:var(--border)}
.ov3711 .drop{fill:none;stroke:var(--text-dim);stroke-dasharray:4 3;animation:ov3711-drop 7s steps(1,end) infinite;opacity:0}
@keyframes ov3711-drop{0%,55%{opacity:0}60%,100%{opacity:1}}
.ov3711 .txt{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3711 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3711 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3711 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3711 *{animation:none!important}.ov3711 .drop{opacity:1}}
`}</style>
      <svg viewBox="0 0 440 150" aria-hidden="true">
        <text className="lbl" x="220" y="14">Balance starts at 0; a negative amount that dips it below 0 triggers a removal</text>
        {TX.map((v, i) => (
          <g key={i}>
            <rect className="cell" x={40 + i * 96} y="34" width="66" height="34" rx="6" />
            <text className="txt" x={73 + i * 96} y="51">{v}</text>
          </g>
        ))}
        <rect className="drop" x="136" y="28" width="66" height="46" rx="6" />
        <text className="lbl" x="220" y="108">Running balance 5, 3, -3 dips, so drop the -6 and the balance recovers</text>
        <text className="lbl" x="220" y="130">Kept amounts always leave a nonnegative balance</text>
      </svg>
      <div className="cap">Each transaction is kept while the balance stays nonnegative; a dip removes the most negative kept amount.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
