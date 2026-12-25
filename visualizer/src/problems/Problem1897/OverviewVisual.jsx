const CSS = `.ov-card{margin:0;display:flex;flex-direction:column;align-items:center;gap:6px}
.ov-visual{width:100%;max-width:360px;height:auto;overflow:visible}
.ov-cell{fill:var(--surface2);stroke:var(--border);stroke-width:1}
.ov-hl{fill:var(--primary);fill-opacity:.25;stroke:var(--primary)}
.ov-txt{fill:var(--text);font-size:12px}
.ov-dim{fill:var(--text-dim);font-size:10px}
.ov-sym{fill:var(--primary);font-size:26px;font-weight:700}
.ov-line{stroke:var(--border);stroke-width:1.5;fill:none}
.ov-bar{fill:var(--surface2);stroke:var(--border)}
.ov-mark{fill:none;stroke:var(--primary);stroke-width:2;animation:ovSlide 4s ease-in-out infinite}
.ov-pulse{animation:ovPulse 1.6s ease-in-out infinite;animation-delay:calc(var(--i,0) * 0.25s)}
.ov-grow{transform-box:fill-box;transform-origin:50% 100%;animation:ovGrow 2.4s ease-in-out infinite alternate;animation-delay:calc(var(--i,0) * 0.2s)}
.ov-spin{transform-box:fill-box;transform-origin:center;animation:ovSpin 8s linear infinite}
.ov-rise{animation:ovRise 3s ease-in-out infinite;animation-delay:calc(var(--i,0) * 0.6s)}
.ov-fade{animation:ovFade 3s ease-in-out infinite;animation-delay:calc(var(--i,0) * 0.4s)}
@keyframes ovSlide{0%{transform:translateX(0)}50%{transform:translateX(var(--d))}100%{transform:translateX(0)}}
@keyframes ovPulse{0%,100%{opacity:.45}50%{opacity:1}}
@keyframes ovGrow{from{transform:scaleY(.35)}to{transform:scaleY(1)}}
@keyframes ovSpin{to{transform:rotate(360deg)}}
@keyframes ovRise{0%{transform:translateY(12px);opacity:0}30%,80%{transform:none;opacity:1}100%{opacity:.3}}
@keyframes ovFade{0%,100%{opacity:.35}50%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov-card *{animation:none!important}}`;

export default function OverviewVisual() {
  return (
    <figure className="ov-card">
      <style>{CSS}</style>
      <svg className="ov-visual" viewBox="0 0 360 150" role="img" aria-label="Pool letters across words and split them evenly">
        <rect x="42.0" y="20.5" width="84" height="34" rx="6" className="ov-cell ov-hl ov-fade" style={{"--i": 0}}/><text x="84.0" y="42.5" textAnchor="middle" className="ov-txt">word 1</text><rect x="134.0" y="20.5" width="84" height="34" rx="6" className="ov-cell ov-hl ov-fade" style={{"--i": 1}}/><text x="176.0" y="42.5" textAnchor="middle" className="ov-txt">word 2</text><rect x="226.0" y="20.5" width="84" height="34" rx="6" className="ov-cell ov-hl ov-fade" style={{"--i": 2}}/><text x="268.0" y="42.5" textAnchor="middle" className="ov-txt">word 3</text><rect x="105.0" y="77.5" width="40" height="80.0" rx="4" className="ov-bar ov-grow" style={{"--i": 0}}/><text x="125.0" y="171.5" textAnchor="middle" className="ov-dim">a</text><rect x="155.0" y="77.5" width="40" height="80.0" rx="4" className="ov-bar ov-grow" style={{"--i": 1}}/><text x="175.0" y="171.5" textAnchor="middle" className="ov-dim">b</text><rect x="205.0" y="77.5" width="40" height="80.0" rx="4" className="ov-bar ov-grow" style={{"--i": 2}}/><text x="225.0" y="171.5" textAnchor="middle" className="ov-dim">c</text>
      </svg>
      <figcaption className="ov-dim">Pool letters across words and split them evenly</figcaption>
    </figure>
  );
}
