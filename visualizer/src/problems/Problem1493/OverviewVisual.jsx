// Overview visual for 1493: a sliding window that may hold one zero, deleted from the result.
const CSS = `.p1493-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:13px}
.p1493-cap{position:relative;width:100%;min-height:22px;text-align:center}
.p1493-cap span{position:absolute;left:0;right:0;top:0;opacity:0}
.p1493-goal{color:var(--text-dim);font-size:12px;text-align:center}
.p1493-a{opacity:1;animation:p1493-ka 9s infinite}
.p1493-b{opacity:0;animation:p1493-kb 9s infinite}
.p1493-c{opacity:0;animation:p1493-kc 9s infinite}
@keyframes p1493-ka{0%,30%{opacity:1}34%,100%{opacity:0}}
@keyframes p1493-kb{0%,32%{opacity:0}36%,64%{opacity:1}68%,100%{opacity:0}}
@keyframes p1493-kc{0%,66%{opacity:0}70%,98%{opacity:1}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.p1493-wrap *{animation:none!important}.p1493-b,.p1493-c{opacity:0!important}}`

const bits = [1, 0, 1, 1, 1, 0, 1, 1]

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1493-wrap">
        <svg viewBox="0 0 330 110" width="100%" style={{ maxWidth: 340 }} role="img" aria-label="Binary array with a window that allows one zero">
          {bits.map((b, i) => (
            <g key={i}>
              <rect x={10 + i * 40} y={50} width={34} height={30} rx={4} fill={b === 0 ? '#fecaca' : 'var(--surface2)'} stroke="var(--border)" />
              <text x={27 + i * 40} y={70} textAnchor="middle" fill="var(--text)" fontSize="13">{b}</text>
              <text x={27 + i * 40} y={96} textAnchor="middle" fill="var(--text-dim)" fontSize="10">{i}</text>
            </g>
          ))}
          <rect className="p1493-a" x="6" y="44" width="82" height="42" rx="6" fill="none" stroke="var(--primary)" strokeWidth="2" />
          <rect className="p1493-b" x="6" y="44" width="162" height="42" rx="6" fill="none" stroke="var(--primary)" strokeWidth="2" />
          <rect className="p1493-c" x="86" y="44" width="242" height="42" rx="6" fill="none" stroke="var(--primary)" strokeWidth="2" />
        </svg>
        <div className="p1493-cap">
          <span className="p1493-a">Extend the window over 1 and 0: one zero is still allowed</span>
          <span className="p1493-b">Window 1, 0, 1, 1 still holds one zero, length 4</span>
          <span className="p1493-c">Zero at index 5 arrives, so the left edge moves past index 1: window 2 to 7 has one zero</span>
        </div>
        <div className="p1493-goal">Goal: the longest window with at most one zero, minus one for the deleted element.</div>
      </div>
    </>
  )
}
