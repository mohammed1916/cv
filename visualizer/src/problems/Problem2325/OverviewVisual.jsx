const css = `
.ov2325{display:grid;gap:8px;padding:12px;color:var(--text)}
.ov2325-title{font-size:0.9rem;color:var(--text-dim)}
.ov2325-stage{display:grid}
.ov2325-s{grid-area:1/1;display:grid;gap:6px;animation-duration:9s;animation-iteration-count:infinite}
.ov2325-svg{width:100%;height:auto;max-height:190px}
.ov2325-b{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2325-h{fill:color-mix(in srgb,var(--primary) 30%,var(--surface2));stroke:var(--primary);stroke-width:2}
.ov2325-t{fill:var(--text);font-size:13px;text-anchor:middle}
.ov2325-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.ov2325-l{fill:none;stroke:var(--border);stroke-width:1.5}
.ov2325-a{fill:none;stroke:var(--primary);stroke-width:2.5}
.ov2325-f{fill:var(--primary)}
.ov2325-p{transform-box:fill-box;transform-origin:center;animation:ov2325-pulse 1.6s ease-in-out infinite}
.ov2325-m{animation:ov2325-mv 2s ease-in-out infinite}
.ov2325-cap{font-size:0.85rem;color:var(--text);text-align:center;min-height:1.3em}
.ov2325-goal{font-size:0.82rem;color:var(--text-dim);border-top:1px solid var(--border);padding-top:6px}
@keyframes ov2325-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2325-mv{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes ov2325-k0{0%{opacity:1}28.33%{opacity:1}33.33%{opacity:0}100%{opacity:0}}
.ov2325-s0{animation-name:ov2325-k0}
@keyframes ov2325-k1{0%{opacity:0}33.33%{opacity:0}38.33%{opacity:1}61.67%{opacity:1}66.67%{opacity:0}100%{opacity:0}}
.ov2325-s1{animation-name:ov2325-k1}
@keyframes ov2325-k2{0%{opacity:0}66.67%{opacity:0}71.67%{opacity:1}95.00%{opacity:1}100.00%{opacity:0}100%{opacity:0}}
.ov2325-s2{animation-name:ov2325-k2}
@media (prefers-reduced-motion: reduce){.ov2325-s{animation:none!important;opacity:0}.ov2325-s2{animation:none!important;opacity:1}.ov2325-m,.ov2325-p{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2325" role="img" aria-label="Decode the Message: build a substitution from the key's first appearances, then translate the message letter by letter">
      <style>{css}</style>
      <div className="ov2325-title">Decode the Message</div>
      <div className="ov2325-stage">
        <div className="ov2325-s ov2325-s0">
          <svg viewBox="0 0 340 170" className="ov2325-svg" role="presentation"><rect x="20" y="50" width="38" height="40" rx="6" className="ov2325-b"/><text x="39.0" y="75.0" className="ov2325-t">t</text><text x="39.0" y="106" className="ov2325-d">a</text><rect x="64" y="50" width="38" height="40" rx="6" className="ov2325-b"/><text x="83.0" y="75.0" className="ov2325-t">h</text><text x="83.0" y="106" className="ov2325-d">b</text><rect x="108" y="50" width="38" height="40" rx="6" className="ov2325-b"/><text x="127.0" y="75.0" className="ov2325-t">e</text><text x="127.0" y="106" className="ov2325-d">c</text><rect x="152" y="50" width="38" height="40" rx="6" className="ov2325-b"/><text x="171.0" y="75.0" className="ov2325-t">q</text><text x="171.0" y="106" className="ov2325-d">d</text><rect x="196" y="50" width="38" height="40" rx="6" className="ov2325-b"/><text x="215.0" y="75.0" className="ov2325-t">i</text><text x="215.0" y="106" className="ov2325-d">e</text><rect x="240" y="50" width="38" height="40" rx="6" className="ov2325-b"/><text x="259.0" y="75.0" className="ov2325-t">c</text><text x="259.0" y="106" className="ov2325-d">f</text><rect x="284" y="50" width="38" height="40" rx="6" className="ov2325-b"/><text x="303.0" y="75.0" className="ov2325-t">k</text><text x="303.0" y="106" className="ov2325-d">g</text></svg>
          <div className="ov2325-cap">Key letters in order of first appearance: t h e q u i c k</div>
        </div>
        <div className="ov2325-s ov2325-s1">
          <svg viewBox="0 0 340 170" className="ov2325-svg" role="presentation"><rect x="20" y="50" width="38" height="40" rx="6" className="ov2325-h"/><text x="39.0" y="75.0" className="ov2325-t">t</text><text x="39.0" y="106" className="ov2325-d">a</text><rect x="64" y="50" width="38" height="40" rx="6" className="ov2325-h"/><text x="83.0" y="75.0" className="ov2325-t">h</text><text x="83.0" y="106" className="ov2325-d">b</text><rect x="108" y="50" width="38" height="40" rx="6" className="ov2325-h"/><text x="127.0" y="75.0" className="ov2325-t">e</text><text x="127.0" y="106" className="ov2325-d">c</text><rect x="152" y="50" width="38" height="40" rx="6" className="ov2325-h"/><text x="171.0" y="75.0" className="ov2325-t">q</text><text x="171.0" y="106" className="ov2325-d">d</text><rect x="196" y="50" width="38" height="40" rx="6" className="ov2325-h"/><text x="215.0" y="75.0" className="ov2325-t">i</text><text x="215.0" y="106" className="ov2325-d">e</text><rect x="240" y="50" width="38" height="40" rx="6" className="ov2325-h"/><text x="259.0" y="75.0" className="ov2325-t">c</text><text x="259.0" y="106" className="ov2325-d">f</text><rect x="284" y="50" width="38" height="40" rx="6" className="ov2325-h"/><text x="303.0" y="75.0" className="ov2325-t">k</text><text x="303.0" y="106" className="ov2325-d">g</text></svg>
          <div className="ov2325-cap">Map each key letter to the next plain letter: t goes to a, h to b, and so on</div>
        </div>
        <div className="ov2325-s ov2325-s2">
          <svg viewBox="0 0 340 170" className="ov2325-svg" role="presentation"><text x="170" y="80" className="ov2325-t">hash table lookup per letter</text><text x="170" y="120" className="ov2325-d">space stays a space</text></svg>
          <div className="ov2325-cap">Translate the message one character at a time with the table</div>
        </div>
      </div>
      <div className="ov2325-goal">Goal: build a substitution from the key's first appearances, then translate the message letter by letter</div>
    </div>
  )
}
