// Versioned family: preserves the legacy props, data roles and accessibility contract.
import { motion as adoptedMotion } from "framer-motion";
import { useAdoptedView } from "../adoption.js";
import IndexedSequence from "../../shared/IndexedSequence";
import { WALK_KINDS, describeWalkStack, stackRows, treeWalk } from "../../shared/treeWalkModel.js";
import "../../shared/TreeWalkView.css";

/**
 * Where a tree traversal is right now: the decision at the current node, the pending call stack / explicit
 * stack / queue, and the visit order built so far. Pass the fields from treeWalkModel's `treeWalk`.
 */
export default function TreeWalkView(props) {
  const v2 = useAdoptedView("TreeWalkView", true);
  const walk = treeWalk(props);
  const {
    rows,
    hidden
  } = stackRows(walk);
  return <section {...v2.attributes} className="tree-walk" aria-label="Traversal state">
    {walk.decision && <p className="tree-walk__decision"><strong>Decision:</strong> {walk.decision}</p>}
    {walk.stack && <div className="tree-walk__pending">
      <h3>{WALK_KINDS[walk.kind].title}</h3>
      <p className="tree-walk__summary">{describeWalkStack(walk)}</p>
      {rows.length > 0 && <ol className="tree-walk__rows">
        {rows.map((row, i) => <adoptedMotion.li key={i} className={row.tag ? 'is-top' : ''} initial={false} layout={v2.motion.enabled ? "position" : false} transition={v2.motion.transition}>
          <b>{row.label}</b>{row.note && <span>{row.note}</span>}{row.tag && <em>{row.tag}</em>}
        </adoptedMotion.li>)}
        {hidden > 0 && <li className="tree-walk__more">… {hidden} more below</li>}
      </ol>}
    </div>}
    <IndexedSequence label={walk.orderLabel} length={Math.max(walk.order.length, 1)} active={walk.order.length - 1} valueAt={i => walk.order.length ? walk.order[i] : '-'} />
  </section>;
}
