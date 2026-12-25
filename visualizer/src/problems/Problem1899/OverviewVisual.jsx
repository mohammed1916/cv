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
      <svg className="ov-visual" viewBox="0 0 360 150" role="img" aria-label="Merge triplets by coordinate maximum and reach the target">
        <rect x="126.0" y="9.0" width="32" height="32" rx="5" className="ov-cell"/><text x="142.0" y="29.0" textAnchor="middle" className="ov-txt">1</text><rect x="162.0" y="9.0" width="32" height="32" rx="5" className="ov-cell ov-pulse" style={{"--i": 1}}/><text x="178.0" y="29.0" textAnchor="middle" className="ov-txt">3</text><rect x="198.0" y="9.0" width="32" height="32" rx="5" className="ov-cell"/><text x="214.0" y="29.0" textAnchor="middle" className="ov-txt">2</text><rect x="126.0" y="59.0" width="32" height="32" rx="5" className="ov-cell"/><text x="142.0" y="79.0" textAnchor="middle" className="ov-txt">2</text><rect x="162.0" y="59.0" width="32" height="32" rx="5" className="ov-cell"/><text x="178.0" y="79.0" textAnchor="middle" className="ov-txt">1</text><rect x="198.0" y="59.0" width="32" height="32" rx="5" className="ov-cell ov-pulse" style={{"--i": 2}}/><text x="214.0" y="79.0" textAnchor="middle" className="ov-txt">4</text><rect x="126.0" y="109.0" width="32" height="32" rx="5" className="ov-cell ov-pulse" style={{"--i": 0}}/><text x="142.0" y="129.0" textAnchor="middle" className="ov-txt">3</text><rect x="162.0" y="109.0" width="32" height="32" rx="5" className="ov-cell ov-pulse" style={{"--i": 1}}/><text x="178.0" y="129.0" textAnchor="middle" className="ov-txt">3</text><rect x="198.0" y="109.0" width="32" height="32" rx="5" className="ov-cell ov-pulse" style={{"--i": 2}}/><text x="214.0" y="129.0" textAnchor="middle" className="ov-txt">3</text>
      </svg>
      <figcaption className="ov-dim">Merge triplets by coordinate maximum and reach the target</figcaption>
    </figure>
  );
}
