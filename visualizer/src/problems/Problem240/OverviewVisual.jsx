export default function OverviewVisual() {
  return (
    <div className="ov240" role="img" aria-label={"Search sorted matrix"}>
      <style>{`
.ov240 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov240-title { font-weight: 600; }
.ov240-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov240-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov240-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov240-lit 9.0s infinite; }
.ov240-arr { color: var(--text-dim); }
.ov240-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov240-cap { grid-area: 1 / 1; opacity: 0; animation: ov240-cap 9.0s infinite; }
.ov240-goal { color: var(--primary); font-weight: 600; }
@keyframes ov240-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 4.44% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 5.44%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov240-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov240 .ov240-c, .ov240 .ov240-cap { animation: none; } .ov240 .ov240-cap { opacity: 0; } .ov240 .ov240-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov240-title">{"Search sorted matrix"}</div>
      <div className="ov240-board">
          <div className="ov240-row"><span className="ov240-c" style={{ animationDelay: "-8.50s" }}>{"1"}</span><span className="ov240-c" style={{ animationDelay: "-8.00s" }}>{"4"}</span><span className="ov240-c" style={{ animationDelay: "-7.50s" }}>{"7"}</span><span className="ov240-c" style={{ animationDelay: "-7.00s" }}>{"11"}</span></div>
          <div className="ov240-row"><span className="ov240-c" style={{ animationDelay: "-6.50s" }}>{"2"}</span><span className="ov240-c" style={{ animationDelay: "-6.00s" }}>{"5"}</span><span className="ov240-c" style={{ animationDelay: "-5.50s" }}>{"8"}</span><span className="ov240-c" style={{ animationDelay: "-5.00s" }}>{"12"}</span></div>
          <div className="ov240-row"><span className="ov240-c" style={{ animationDelay: "-4.50s" }}>{"3"}</span><span className="ov240-c" style={{ animationDelay: "-4.00s" }}>{"6"}</span><span className="ov240-c" style={{ animationDelay: "-3.50s" }}>{"9"}</span><span className="ov240-c" style={{ animationDelay: "-3.00s" }}>{"16"}</span></div>
          <div className="ov240-row"><span className="ov240-c" style={{ animationDelay: "-2.50s" }}>{"10"}</span><span className="ov240-c" style={{ animationDelay: "-2.00s" }}>{"13"}</span><span className="ov240-c" style={{ animationDelay: "-1.50s" }}>{"14"}</span><span className="ov240-c" style={{ animationDelay: "-1.00s" }}>{"17"}</span></div>
      </div>
      <div className="ov240-caps">
        <span className="ov240-cap" style={{ animationDelay: "-0.00s" }}>{"Start at top-right"}</span>
        <span className="ov240-cap" style={{ animationDelay: "-6.00s" }}>{"Too big moves left"}</span>
        <span className="ov240-cap" style={{ animationDelay: "-3.00s" }}>{"Too small moves down"}</span>
      </div>
      <div className="ov240-goal">{"Goal: Target found or absent"}</div>
    </div>
  );
}
