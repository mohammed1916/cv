export default function OverviewVisual() {
  return (
    <div className="ov261" role="img" aria-label={"Is it a valid tree?"}>
      <style>{`
.ov261 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov261-title { font-weight: 600; }
.ov261-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov261-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov261-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov261-lit 4.0s infinite; }
.ov261-arr { color: var(--text-dim); }
.ov261-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov261-cap { grid-area: 1 / 1; opacity: 0; animation: ov261-cap 4.0s infinite; }
.ov261-goal { color: var(--primary); font-weight: 600; }
@keyframes ov261-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov261-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov261 .ov261-c, .ov261 .ov261-cap { animation: none; } .ov261 .ov261-cap { opacity: 0; } .ov261 .ov261-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov261-title">{"Is it a valid tree?"}</div>
      <div className="ov261-board">
          <div className="ov261-row"><span className="ov261-c" style={{ animationDelay: "-3.50s" }}>{"0-1"}</span><span className="ov261-c" style={{ animationDelay: "-3.00s" }}>{"0-2"}</span><span className="ov261-c" style={{ animationDelay: "-2.50s" }}>{"1-3"}</span></div>
      </div>
      <div className="ov261-caps">
        <span className="ov261-cap" style={{ animationDelay: "-0.00s" }}>{"Union each edge"}</span>
        <span className="ov261-cap" style={{ animationDelay: "-2.67s" }}>{"A cycle repeats a set"}</span>
        <span className="ov261-cap" style={{ animationDelay: "-1.33s" }}>{"Need n-1 edges and one piece"}</span>
      </div>
      <div className="ov261-goal">{"Goal: Edges form a tree?"}</div>
    </div>
  );
}
