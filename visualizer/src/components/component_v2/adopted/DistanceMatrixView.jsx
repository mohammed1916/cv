// Versioned family: preserves the legacy props, data roles and accessibility contract.
import { motion as adoptedMotion } from "framer-motion";
import { useAdoptedView } from "../adoption.js";
import MatrixGrid from "../../shared/MatrixGrid";
import { formatCell } from "../../shared/distanceMatrixModel.js";
import "../../shared/DistanceMatrixView.css";

/**
 * A distance or reachability matrix with its active cell and highlighted cells (a Floyd pivot's
 * row and column, or a grid's frontier), plus an optional ordered list such as a 0-1 BFS deque.
 */
export default function DistanceMatrixView({
  label,
  matrix,
  activeCell = null,
  highlightedCells = [],
  queueLabel = '',
  queue = []
}) {
  const v2 = useAdoptedView("DistanceMatrixView", true);
  const shown = matrix.map(row => row.map(formatCell));
  return <section {...v2.attributes} className="distance-matrix-view" aria-label={label}>
    <MatrixGrid matrix={shown} label={label} activeCell={activeCell} highlightedCells={highlightedCells} cellWidth={48} cellHeight={44} />
    {queue.length > 0 && <div className="distance-matrix-view__queue" aria-label={queueLabel}>
      <h4>{queueLabel}</h4>
      <ol>{queue.map((item, i) => <adoptedMotion.li key={i} data-index={i} initial={false} layout={v2.motion.enabled ? "position" : false} transition={v2.motion.transition}>{item}</adoptedMotion.li>)}</ol>
    </div>}
  </section>;
}
