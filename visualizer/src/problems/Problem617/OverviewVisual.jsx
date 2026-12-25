// Overview visual for Problem 617: a looping picture of the task.
// Wording and sample data are specific to this problem; the motion is CSS keyframes.
const TASK = "Overlay two trees, adding matching nodes";
const ITEMS = ["1", "3", "2", "5", "2", "1", "3"];
const CSS = "\n.ov617-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:14px 12px;color:var(--text)}\n.ov617-task{margin:0;font-size:.95rem;color:var(--text-dim);text-align:center;max-width:520px}\n.ov617-stage{display:flex;align-items:flex-end;justify-content:center;flex-wrap:wrap;gap:6px;min-height:120px;width:100%;max-width:520px}\n.ov617-row{display:flex;justify-content:center;align-items:center}\n@media (prefers-reduced-motion: reduce){.ov617-wrap *{animation:none!important}}\n\n.ov617-node{width:34px;height:34px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;border:2px solid var(--border);background:var(--surface2);margin:4px 6px;font-size:.8rem;animation:ov617-pop 4s ease-in-out infinite;animation-delay:var(--d)}\n@keyframes ov617-pop{0%,100%{border-color:var(--border);transform:scale(1)}10%,30%{border-color:var(--primary);transform:scale(1.12)}50%{transform:scale(1)}}";

export default function OverviewVisual() {

  const rows = []; let at = 0; let size = 1;
  while (at < ITEMS.length) { rows.push(ITEMS.slice(at, at + size)); at += size; size *= 2; }
  return (
    <>
      <style>{CSS}</style>
      <div className="ov617-wrap"><p className="ov617-task">{TASK}</p>
    <div className="ov617-stage" style={{ flexDirection: 'column', alignItems: 'center' }}>
      {rows.map((row, r) => (<div key={r} className="ov617-row">{row.map((v, c) => (
        <span key={c} className="ov617-node" style={{ '--d': `${(2 ** r - 1 + c) * 0.35}s` }}>{v}</span>))}</div>))}
    </div></div>
    </>
  );
}
