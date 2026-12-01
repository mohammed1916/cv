// Versioned family: preserves the legacy props, data roles and accessibility contract.
import { motion as adoptedMotion } from "framer-motion";
import { useAdoptedView } from "../adoption.js";
import "../../shared/GridBoard.css";

// Small square-cell grid. cellAt(row, col) returns { className, label, title } or nothing for an empty cell.
export default function GridBoard({
  rows,
  cols,
  cellAt,
  label
}) {
  const v2 = useAdoptedView("GridBoard", true);
  return <div {...v2.attributes} className="grid-board" role="img" aria-label={label} style={{
    gridTemplateColumns: `repeat(${cols}, 34px)`
  }}>
    {Array.from({
      length: rows * cols
    }, (_, index) => {
      const row = Math.floor(index / cols);
      const col = index % cols;
      const cell = cellAt(row, col) || {};
      return <adoptedMotion.div key={index} className={`grid-board__cell ${cell.className || ''}`} title={cell.title} initial={false} layout={v2.motion.enabled ? "position" : false} transition={v2.motion.transition}>{cell.label ?? ''}</adoptedMotion.div>;
    })}
  </div>;
}
