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
      <svg className="ov-visual" viewBox="0 0 360 150" role="img" aria-label="Insert values into a search tree in order and measure depth">
        <line x1="180" y1="28" x2="115" y2="57" className="ov-line"/><line x1="180" y1="28" x2="245" y2="57" className="ov-line"/><line x1="115" y1="73" x2="82" y2="102" className="ov-line"/><line x1="115" y1="73" x2="148" y2="102" className="ov-line"/><line x1="245" y1="73" x2="212" y2="102" className="ov-line"/><line x1="245" y1="73" x2="278" y2="102" className="ov-line"/><circle cx="180" cy="20" r="13" className="ov-cell ov-hl ov-pulse" style={{"--i": 0}}/><text x="180" y="24" textAnchor="middle" className="ov-txt">5</text><circle cx="115" cy="65" r="13" className="ov-cell ov-hl ov-pulse" style={{"--i": 1}}/><text x="115" y="69" textAnchor="middle" className="ov-txt">3</text><circle cx="245" cy="65" r="13" className="ov-cell"/><text x="245" y="69" textAnchor="middle" className="ov-txt">8</text><circle cx="82" cy="110" r="13" className="ov-cell ov-hl ov-pulse" style={{"--i": 3}}/><text x="82" y="114" textAnchor="middle" className="ov-txt">2</text><circle cx="148" cy="110" r="13" className="ov-cell"/><text x="148" y="114" textAnchor="middle" className="ov-txt">4</text><circle cx="212" cy="110" r="13" className="ov-cell"/><text x="212" y="114" textAnchor="middle" className="ov-txt">7</text><circle cx="278" cy="110" r="13" className="ov-cell"/><text x="278" y="114" textAnchor="middle" className="ov-txt">9</text>
      </svg>
      <figcaption className="ov-dim">Insert values into a search tree in order and measure depth</figcaption>
    </figure>
  );
}
