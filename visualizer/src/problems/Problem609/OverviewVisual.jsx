// Overview visual for Problem 609: a looping picture of the task.
// Wording and sample data are specific to this problem; the motion is CSS keyframes.
const TASK = "Group files with identical content";
const ITEMS = ["a.txt", "b.txt", "c.txt"];
const CSS = "\n.ov609-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:14px 12px;color:var(--text)}\n.ov609-task{margin:0;font-size:.95rem;color:var(--text-dim);text-align:center;max-width:520px}\n.ov609-stage{display:flex;align-items:flex-end;justify-content:center;flex-wrap:wrap;gap:6px;min-height:120px;width:100%;max-width:520px}\n.ov609-row{display:flex;justify-content:center;align-items:center}\n@media (prefers-reduced-motion: reduce){.ov609-wrap *{animation:none!important}}\n\n.ov609-bin{display:flex;flex-direction:column;align-items:center;gap:4px;min-width:64px;padding:6px;border:1px dashed var(--border);border-radius:10px;min-height:90px}\n.ov609-binlabel{font-size:.78rem;color:var(--text-dim);font-family:monospace}\n.ov609-drop{padding:2px 8px;border-radius:6px;background:color-mix(in srgb,var(--primary) 25%,var(--surface2));font-size:.8rem;animation:ov609-drop 3.6s ease-in infinite;animation-delay:var(--d)}\n@keyframes ov609-drop{0%{transform:translateY(-26px);opacity:0}25%{opacity:1}55%,100%{transform:translateY(0);opacity:1}}";

export default function OverviewVisual() {

  const bins = [...new Set(ITEMS)].slice(0, 5);
  return (
    <>
      <style>{CSS}</style>
      <div className="ov609-wrap"><p className="ov609-task">{TASK}</p>
    <div className="ov609-stage" style={{ alignItems: 'stretch', gap: 10 }}>
      {bins.map((b, bi) => (<div key={bi} className="ov609-bin"><div className="ov609-binlabel">{b}</div>
        {ITEMS.map((v, i) => (v === b ? <span key={i} className="ov609-drop" style={{ '--d': `${i * 0.35}s` }}>{v}</span> : null))}
      </div>))}
    </div></div>
    </>
  );
}
