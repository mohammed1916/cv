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
      <svg className="ov-visual" viewBox="0 0 360 150" role="img" aria-label="Maximize unique node values on a timed walk to zero">
        <line x1="180.0" y1="25.0" x2="227.6" y2="59.5" className="ov-line"/><line x1="227.6" y1="59.5" x2="209.4" y2="115.5" className="ov-line"/><line x1="209.4" y1="115.5" x2="150.6" y2="115.5" className="ov-line"/><line x1="180.0" y1="25.0" x2="132.4" y2="59.5" className="ov-line"/><line x1="132.4" y1="59.5" x2="150.6" y2="115.5" className="ov-line"/><circle cx="180.0" cy="25.0" r="11" className="ov-cell ov-hl ov-pulse" style={{"--i": 0}}/><text x="180.0" y="29.0" textAnchor="middle" className="ov-txt">0</text><circle cx="227.6" cy="59.5" r="11" className="ov-cell"/><text x="227.6" y="63.5" textAnchor="middle" className="ov-txt">1</text><circle cx="209.4" cy="115.5" r="11" className="ov-cell ov-hl ov-pulse" style={{"--i": 2}}/><text x="209.4" y="119.5" textAnchor="middle" className="ov-txt">2</text><circle cx="150.6" cy="115.5" r="11" className="ov-cell"/><text x="150.6" y="119.5" textAnchor="middle" className="ov-txt">3</text><circle cx="132.4" cy="59.5" r="11" className="ov-cell"/><text x="132.4" y="63.5" textAnchor="middle" className="ov-txt">4</text>
      </svg>
      <figcaption className="ov-dim">Maximize unique node values on a timed walk to zero</figcaption>
    </figure>
  );
}
