// Overview visual for Problem 3802: each two-colour painting is one split point plus one colour order; count the splits that are valid.
const GOAL = 'Count two-colour paintings made of one split point and one colour order'

const SEG = ['x', 'x', '.', '.', '.']

export default function OverviewVisual() {
  return (
    <div className="ov3802" role="img" aria-label={GOAL}>
      <style>{`
.ov3802{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3802 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3802 .cell{fill:var(--surface);stroke:var(--border)}
.ov3802 .c1{fill:color-mix(in srgb,var(--primary) 35%,transparent);stroke:var(--primary)}
.ov3802 .c2{fill:var(--surface2);stroke:var(--text-dim)}
.ov3802 .cut{stroke:var(--primary);stroke-width:2;stroke-dasharray:4 3;animation:ov3802-cut 8s steps(1,end) infinite}
@keyframes ov3802-cut{0%{transform:translateX(0)}50%{transform:translateX(120px)}100%{transform:translateX(0)}}
.ov3802 .txt{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3802 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3802 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3802 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3802 *{animation:none!important}}
`}</style>
      <svg viewBox="0 0 440 150" aria-hidden="true">
        <text className="lbl" x="220" y="14">One cut point splits the row; the two sides take the two colours in one order</text>
        {SEG.map((_, i) => (
          <rect key={i} className={i < 2 ? 'c1' : 'c2'} x={40 + i * 76} y="40" width="66" height="36" rx="6" />
        ))}
        <line className="cut" x1="34" y1="32" x2="34" y2="84" />
        {[0, 1, 2, 3, 4].map(i => <text key={i} className="txt" x={73 + i * 76} y="58">{i < 2 ? 'A' : 'B'}</text>)}
        <text className="lbl" x="220" y="108">Left block colour A, right block colour B; swapping the colours is another painting</text>
        <text className="lbl" x="220" y="130">Count the cut and colour combinations that match the rule</text>
      </svg>
      <div className="cap">Each painting is fixed by its cut position and which colour goes left.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
