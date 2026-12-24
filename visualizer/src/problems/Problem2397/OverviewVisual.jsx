const css = `
.ov2397{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2397-title{font-size:0.9rem;color:var(--text-dim)}
.ov2397-stage{display:grid}
.ov2397-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2397-svg{width:100%;height:auto;max-height:190px}
.ov2397-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2397-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2397-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2397-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2397-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2397-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2397-f{fill:var(--primary)}
.ov2397-p{transform-box:fill-box;transform-origin:center;animation:ov2397-pulse 1.6s ease-in-out infinite}
.ov2397-m{animation:ov2397-mv 2s ease-in-out infinite}
.ov2397-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2397-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2397-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2397-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2397-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2397-s0{animation-name:ov2397-k0}
@keyframes ov2397-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2397-s1{animation-name:ov2397-k1}
@keyframes ov2397-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2397-s2{animation-name:ov2397-k2}
@media (prefers-reduced-motion: reduce){.ov2397-s{animation:none!important;opacity:0}.ov2397-s2{animation:none!important;opacity:1}.ov2397-m,.ov2397-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2397" role="img" aria-label="Maximum Rows Covered by Columns: try every choice of columns as a bitmask and count the rows whose 1s all fall inside the choice">
      <style>{css}</style>
      <div className="ov2397-title">Maximum Rows Covered by Columns</div>
      <div className="ov2397-stage">
        <div className="ov2397-s ov2397-s0">
          <svg viewBox="0 0 340 170" className="ov2397-svg" role="presentation"><rect x="30" y="20" width="30" height="30" rx="4" className="ov2397-b"/><text x="45.0" y="39.0" className="ov2397-t">1</text><rect x="64" y="20" width="30" height="30" rx="4" className="ov2397-b"/><text x="79.0" y="39.0" className="ov2397-t">0</text><rect x="98" y="20" width="30" height="30" rx="4" className="ov2397-b"/><text x="113.0" y="39.0" className="ov2397-t">1</text><rect x="30" y="54" width="30" height="30" rx="4" className="ov2397-b"/><text x="45.0" y="73.0" className="ov2397-t">0</text><rect x="64" y="54" width="30" height="30" rx="4" className="ov2397-b"/><text x="79.0" y="73.0" className="ov2397-t">1</text><rect x="98" y="54" width="30" height="30" rx="4" className="ov2397-b"/><text x="113.0" y="73.0" className="ov2397-t">0</text><rect x="30" y="88" width="30" height="30" rx="4" className="ov2397-b"/><text x="45.0" y="107.0" className="ov2397-t">1</text><rect x="64" y="88" width="30" height="30" rx="4" className="ov2397-b"/><text x="79.0" y="107.0" className="ov2397-t">1</text><rect x="98" y="88" width="30" height="30" rx="4" className="ov2397-b"/><text x="113.0" y="107.0" className="ov2397-t">0</text></svg>
          <div className="ov2397-cap">A 3 by 3 binary matrix; choose 2 columns</div>
        </div>
        <div className="ov2397-s ov2397-s1">
          <svg viewBox="0 0 340 170" className="ov2397-svg" role="presentation"><rect x="30" y="20" width="30" height="30" rx="4" className="ov2397-h"/><text x="45.0" y="39.0" className="ov2397-t">1</text><rect x="64" y="20" width="30" height="30" rx="4" className="ov2397-b"/><text x="79.0" y="39.0" className="ov2397-t">0</text><rect x="98" y="20" width="30" height="30" rx="4" className="ov2397-h"/><text x="113.0" y="39.0" className="ov2397-t">1</text><rect x="30" y="54" width="30" height="30" rx="4" className="ov2397-h"/><text x="45.0" y="73.0" className="ov2397-t">0</text><rect x="64" y="54" width="30" height="30" rx="4" className="ov2397-b"/><text x="79.0" y="73.0" className="ov2397-t">1</text><rect x="98" y="54" width="30" height="30" rx="4" className="ov2397-h"/><text x="113.0" y="73.0" className="ov2397-t">0</text><rect x="30" y="88" width="30" height="30" rx="4" className="ov2397-h"/><text x="45.0" y="107.0" className="ov2397-t">1</text><rect x="64" y="88" width="30" height="30" rx="4" className="ov2397-b"/><text x="79.0" y="107.0" className="ov2397-t">1</text><rect x="98" y="88" width="30" height="30" rx="4" className="ov2397-h"/><text x="113.0" y="107.0" className="ov2397-t">0</text></svg>
          <div className="ov2397-cap">Choice of columns 0 and 2: row 0 is covered, row 2 is not</div>
        </div>
        <div className="ov2397-s ov2397-s2">
          <svg viewBox="0 0 340 170" className="ov2397-svg" role="presentation"><rect x="30" y="20" width="30" height="30" rx="4" className="ov2397-a"/><text x="45.0" y="39.0" className="ov2397-t">1</text><rect x="64" y="20" width="30" height="30" rx="4" className="ov2397-a"/><text x="79.0" y="39.0" className="ov2397-t">0</text><rect x="98" y="20" width="30" height="30" rx="4" className="ov2397-b"/><text x="113.0" y="39.0" className="ov2397-t">1</text><rect x="30" y="54" width="30" height="30" rx="4" className="ov2397-a"/><text x="45.0" y="73.0" className="ov2397-t">0</text><rect x="64" y="54" width="30" height="30" rx="4" className="ov2397-a"/><text x="79.0" y="73.0" className="ov2397-t">1</text><rect x="98" y="54" width="30" height="30" rx="4" className="ov2397-b"/><text x="113.0" y="73.0" className="ov2397-t">0</text><rect x="30" y="88" width="30" height="30" rx="4" className="ov2397-a"/><text x="45.0" y="107.0" className="ov2397-t">1</text><rect x="64" y="88" width="30" height="30" rx="4" className="ov2397-a"/><text x="79.0" y="107.0" className="ov2397-t">1</text><rect x="98" y="88" width="30" height="30" rx="4" className="ov2397-b"/><text x="113.0" y="107.0" className="ov2397-t">0</text><text x="170" y="160" className="ov2397-t">best covers 2 rows</text></svg>
          <div className="ov2397-cap">Choice of columns 0 and 1: rows 1 and 2 are covered, the most</div>
        </div>
      </div>
      <div className="ov2397-goal">Goal: try every choice of columns as a bitmask and count the rows whose 1s all fall inside the choice</div>
    </div>
  )
}
