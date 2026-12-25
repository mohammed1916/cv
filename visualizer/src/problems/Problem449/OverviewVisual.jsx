// Overview visual for Problem 449: a looping picture of the task.
// Wording and sample data are specific to this problem; the motion is CSS keyframes.
const TASK = "Serialise the BST in preorder and rebuild it using value bounds";
const ITEMS = ["2", "1", "3"];
const CSS = "\n.ov449-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:14px 12px;color:var(--text)}\n.ov449-task{margin:0;font-size:.95rem;color:var(--text-dim);text-align:center;max-width:520px}\n.ov449-stage{display:flex;align-items:flex-end;justify-content:center;flex-wrap:wrap;gap:6px;min-height:120px;width:100%;max-width:520px}\n.ov449-row{display:flex;justify-content:center;align-items:center}\n@media (prefers-reduced-motion: reduce){.ov449-wrap *{animation:none!important}}\n\n.ov449-node{width:34px;height:34px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;border:2px solid var(--border);background:var(--surface2);margin:4px 6px;font-size:.8rem;animation:ov449-pop 4s ease-in-out infinite;animation-delay:var(--d)}\n@keyframes ov449-pop{0%,100%{border-color:var(--border);transform:scale(1)}10%,30%{border-color:var(--primary);transform:scale(1.12)}50%{transform:scale(1)}}";

export default function OverviewVisual() {

  const rows = []; let at = 0; let size = 1;
  while (at < ITEMS.length) { rows.push(ITEMS.slice(at, at + size)); at += size; size *= 2; }
  return (
    <>
      <style>{CSS}</style>
      <div className="ov449-wrap"><p className="ov449-task">{TASK}</p>
    <div className="ov449-stage" style={{ flexDirection: 'column', alignItems: 'center' }}>
      {rows.map((row, r) => (<div key={r} className="ov449-row">{row.map((v, c) => (
        <span key={c} className="ov449-node" style={{ '--d': `${(2 ** r - 1 + c) * 0.35}s` }}>{v}</span>))}</div>))}
    </div></div>
    </>
  );
}
