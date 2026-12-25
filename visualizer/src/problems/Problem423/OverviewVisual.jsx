// Overview visual for Problem 423: a looping picture of the task.
// Wording and sample data are specific to this problem; the motion is CSS keyframes.
const TASK = "Count letters, then peel off each digit's signature letters";
const ITEMS = ["z", "e", "r", "o", "w", "t", "h", "r", "e", "e", "f", "o", "u", "r"];
const CSS = "\n.ov423-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:14px 12px;color:var(--text)}\n.ov423-task{margin:0;font-size:.95rem;color:var(--text-dim);text-align:center;max-width:520px}\n.ov423-stage{display:flex;align-items:flex-end;justify-content:center;flex-wrap:wrap;gap:6px;min-height:120px;width:100%;max-width:520px}\n.ov423-row{display:flex;justify-content:center;align-items:center}\n@media (prefers-reduced-motion: reduce){.ov423-wrap *{animation:none!important}}\n\n.ov423-bin{display:flex;flex-direction:column;align-items:center;gap:4px;min-width:64px;padding:6px;border:1px dashed var(--border);border-radius:10px;min-height:90px}\n.ov423-binlabel{font-size:.78rem;color:var(--text-dim);font-family:monospace}\n.ov423-drop{padding:2px 8px;border-radius:6px;background:color-mix(in srgb,var(--primary) 25%,var(--surface2));font-size:.8rem;animation:ov423-drop 3.6s ease-in infinite;animation-delay:var(--d)}\n@keyframes ov423-drop{0%{transform:translateY(-26px);opacity:0}25%{opacity:1}55%,100%{transform:translateY(0);opacity:1}}";

export default function OverviewVisual() {

  const bins = [...new Set(ITEMS)].slice(0, 5);
  return (
    <>
      <style>{CSS}</style>
      <div className="ov423-wrap"><p className="ov423-task">{TASK}</p>
    <div className="ov423-stage" style={{ alignItems: 'stretch', gap: 10 }}>
      {bins.map((b, bi) => (<div key={bi} className="ov423-bin"><div className="ov423-binlabel">{b}</div>
        {ITEMS.map((v, i) => (v === b ? <span key={i} className="ov423-drop" style={{ '--d': `${i * 0.35}s` }}>{v}</span> : null))}
      </div>))}
    </div></div>
    </>
  );
}
