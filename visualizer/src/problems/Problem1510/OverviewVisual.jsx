// Overview visual for 1510: a stone count is winning when removing a square leaves a losing count.
const CSS = `.p1510-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:13px}
.p1510-cap{position:relative;width:100%;min-height:22px;text-align:center}
.p1510-cap span{position:absolute;left:0;right:0;top:0;opacity:0}
.p1510-goal{color:var(--text-dim);font-size:12px;text-align:center}
.p1510-a{opacity:1;animation:p1510-ka 9s infinite}
.p1510-b{opacity:0;animation:p1510-kb 9s infinite}
.p1510-c{opacity:0;animation:p1510-kc 9s infinite}
.p1510-hi{animation:p1510-hl 9s infinite}
@keyframes p1510-ka{0%,30%{opacity:1}34%,100%{opacity:0}}
@keyframes p1510-kb{0%,32%{opacity:0}36%,64%{opacity:1}68%,100%{opacity:0}}
@keyframes p1510-kc{0%,66%{opacity:0}70%,98%{opacity:1}100%{opacity:0}}
@keyframes p1510-hl{0%,30%{stroke-width:3}34%,100%{stroke-width:1}}
@media (prefers-reduced-motion: reduce){.p1510-wrap *{animation:none!important}.p1510-b,.p1510-c{opacity:0!important}}`

// win[n] for n = 0..8: true when the player to move wins
const win = [false, true, false, true, true, false, true, false, true]

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1510-wrap">
        <svg viewBox="0 0 330 110" width="100%" style={{ maxWidth: 340 }} role="img" aria-label="Win or lose labels for stone counts 0 to 8">
          {win.map((w, n) => (
            <g key={n}>
              <rect className={n === 0 || n === 1 || n === 2 ? 'p1510-hi' : undefined} x={8 + n * 39} y="20" width="34" height="34" rx="6" fill={w ? 'var(--primary)' : 'var(--surface2)'} stroke={n === 1 || n === 4 ? '#f59e0b' : 'var(--border)'} strokeWidth={n === 1 || n === 4 ? 2 : 1} />
              <text x={25 + n * 39} y="41" textAnchor="middle" fill={w ? '#fff' : 'var(--text)'} fontSize="11">{w ? 'W' : 'L'}</text>
              <text x={25 + n * 39} y="70" textAnchor="middle" fill="var(--text-dim)" fontSize="10">{n}</text>
            </g>
          ))}
          <text x="8" y="96" fill="var(--text-dim)" fontSize="10">Squares 1 and 4 are the allowed moves (amber outline). W = win, L = lose.</text>
        </svg>
        <div className="p1510-cap">
          <span className="p1510-a">0 stones: nothing can be taken, so the player to move loses</span>
          <span className="p1510-b">1 stone: take it to leave 0, a losing count for the opponent, so 1 is a win</span>
          <span className="p1510-c">2 stones: the only move leaves 1, a win for the opponent, so 2 is a loss</span>
        </div>
        <div className="p1510-goal">Goal: decide whether the first player wins from n stones.</div>
      </div>
    </>
  )
}
