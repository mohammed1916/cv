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
      <svg className="ov-visual" viewBox="0 0 360 150" role="img" aria-label="Interleave small and large values so no value is an average">
        <rect x="55.0" y="93.3" width="40" height="26.7" rx="4" className="ov-bar ov-grow" style={{"--i": 0}}/><text x="75.0" y="134" textAnchor="middle" className="ov-dim">1</text><rect x="105.0" y="53.3" width="40" height="66.7" rx="4" className="ov-bar ov-grow ov-hl" style={{"--i": 1}}/><text x="125.0" y="134" textAnchor="middle" className="ov-dim">2</text><rect x="155.0" y="106.7" width="40" height="13.3" rx="4" className="ov-bar ov-grow" style={{"--i": 2}}/><text x="175.0" y="134" textAnchor="middle" className="ov-dim">3</text><rect x="205.0" y="40.0" width="40" height="80.0" rx="4" className="ov-bar ov-grow ov-hl" style={{"--i": 3}}/><text x="225.0" y="134" textAnchor="middle" className="ov-dim">4</text><rect x="255.0" y="80.0" width="40" height="40.0" rx="4" className="ov-bar ov-grow" style={{"--i": 4}}/><text x="275.0" y="134" textAnchor="middle" className="ov-dim">5</text>
      </svg>
      <figcaption className="ov-dim">Interleave small and large values so no value is an average</figcaption>
    </figure>
  );
}
