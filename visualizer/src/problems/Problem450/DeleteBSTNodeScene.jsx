import BinaryTreeView from '../../components/shared/BinaryTreeView'

// Unique scene for Problem 450: the tree as it stands in this frame, the key being searched for,
// the node being compared, the found node and the successor. It reads only the frame it is given.
export default function DeleteBSTNodeScene({ run, step }) {
  const states = {}
  if (step.current !== null && step.current !== undefined) states[step.current] = 'current'
  if (step.found !== null && step.found !== undefined) states[step.found] = 'restart'
  if (step.successor !== null && step.successor !== undefined) states[step.successor] = 'extend'
  return <div className="bd-scene">
    <p className="bd-key">Key to delete: <b>{run.input.key}</b></p>
    <BinaryTreeView root={step.tree} states={states} label="BST during deletion" />
    <p className="bd-legend">
      <span className="bd-swatch bd-swatch--current" /> node being compared &nbsp;
      <span className="bd-swatch bd-swatch--found" /> node holding the key &nbsp;
      <span className="bd-swatch bd-swatch--successor" /> inorder successor
    </p>
    <style>{`
      .bd-scene{display:flex;flex-direction:column;gap:10px}
      .bd-key{margin:0;font-size:13px}
      .bd-legend{margin:0;font-size:11px;color:var(--text-muted)}
      .bd-swatch{display:inline-block;width:10px;height:10px;border-radius:50%;vertical-align:middle;margin-right:4px}
      .bd-swatch--current{background:#fde68a;border:2px solid #b45309;color:#0f172a;}
      .bd-swatch--found{background:#fecaca;border:2px solid #b91c1c;color:#0f172a;}
      .bd-swatch--successor{background:#bbf7d0;border:2px solid #15803d;color:#0f172a;}
    `}</style>
  </div>
}
