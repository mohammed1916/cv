import { useId } from 'react';
// Versioned family: preserves the legacy props, data roles and accessibility contract.
import { motion as adoptedMotion } from "framer-motion";
import { useAdoptedView } from "../adoption.js";
import { useAdoptedReducedMotion as useReducedMotion } from "../adoption.js";
import { motion } from 'framer-motion';
import "../../shared/PointerRail.css";

// `lift` is off by default. `true` uses the default lift; an object such as { scale: 1.15, y: -8 } tunes it.
// Only pointed (active) cells lift. Under reduced motion the change is applied without animating.
const DEFAULT_LIFT = {
  scale: 1.15,
  y: -6
};
function normaliseLift(lift) {
  if (!lift) return null;
  if (lift === true) return DEFAULT_LIFT;
  return {
    scale: lift.scale ?? 1,
    y: lift.y ?? 0,
    within: Boolean(lift.within)
  };
}

/** A compact, reusable reading aid for index-based algorithms. */
export default function PointerRail({
  title = 'Pointers',
  values = [],
  pointers = [],
  range = null,
  partition = null,
  highlight = [],
  roleAt = null,
  marks = [],
  cellWidth = null,
  scrollable = true,
  terminator = null,
  lift = false,
  note
}) {
  const v2 = useAdoptedView("PointerRail", true);
  const pointerScope=useId();
  const liftSpec = normaliseLift(lift);
  const reduceMotion = useReducedMotion();
  const CellTag = liftSpec ? motion.div : 'div';
  return <section {...v2.attributes} className="pointer-rail" aria-label={title}>
      <header className="pointer-rail-head">
        <strong>{title}</strong>
        {range && <span>search window: {range.start}–{range.end}</span>}
      </header>
      <div className="pointer-rail-track" style={scrollable ? undefined : {
      overflowX: 'visible'
    }}>
        <div className="pointer-rail-canvas" style={{
        gridTemplateColumns: `repeat(${Math.max(values.length, 1)}, ${cellWidth ? `${cellWidth}px` : 'minmax(38px, 1fr)'})${terminator ? ' minmax(56px, auto)' : ''}`
      }}>
        {values.map((value, index) => {
          const at = pointers.filter(pointer => !pointer.boundary && pointer.index === index);
          const inRange = !range || index >= range.start && index <= range.end;
          const lastPointer = at[at.length - 1];
          const markTone = marks.find(mark => mark.index === index)?.tone;
          const role = roleAt ? roleAt(index) : '';
          const isLifted = Boolean(liftSpec) && (at.length > 0 || liftSpec.within && Boolean(range) && inRange);
          const liftProps = liftSpec ? {
            animate: isLifted ? {
              scale: liftSpec.scale,
              y: liftSpec.y
            } : {
              scale: 1,
              y: 0
            },
            transition: reduceMotion ? {
              duration: 0
            } : {
              type: 'spring',
              stiffness: 380,
              damping: 28
            }
          } : {};
          return <adoptedMotion.div key={index} className={`pointer-rail-slot ${inRange ? 'in-range' : 'outside-range'}`} initial={false} layout={v2.motion.enabled ? "position" : false} transition={v2.motion.transition}>
              <div className="pointer-rail-tags">
                {at.map(pointer => <motion.span layout={v2.motion.enabled} layoutId={`${pointerScope}-${pointer.id}`} key={pointer.id} className={`pointer-rail-tag ${pointer.tone || 'primary'}`} transition={v2.motion.transition}>{pointer.label}</motion.span>)}
              </div>
              <CellTag {...liftProps} className={`pointer-rail-cell ${isLifted ? 'is-lifted' : ''} ${at.length ? `pointed pointed-${lastPointer.tone || 'primary'}` : ''} ${markTone ? `mark-${markTone}` : ''} ${highlight.includes(index) ? 'highlighted' : ''} ${partition !== null && index < partition ? 'left-partition' : ''} ${partition !== null && index >= partition ? 'right-partition' : ''} ${role ? `role-${role}` : ''}`}>{value}</CellTag>
              <span className="pointer-rail-index">{index}</span>
            </adoptedMotion.div>;
        })}
        {terminator && <div className="pointer-rail-slot pointer-rail-terminator">
            <div className="pointer-rail-tags" aria-hidden="true" />
            <div className="pointer-rail-cell">{terminator}</div>
            <span className="pointer-rail-index" aria-hidden="true">&nbsp;</span>
          </div>}
        <div className="pointer-rail-boundaries" aria-hidden="true">
          {pointers.filter(pointer => pointer.boundary).map(pointer => <motion.div layout key={pointer.id} className={`pointer-rail-boundary ${pointer.tone || 'primary'}`} style={{
            left: `${pointer.index / Math.max(values.length, 1) * 100}%`
          }} transition={v2.motion.transition}>
              <span>{pointer.label}</span>
            </motion.div>)}
        </div>
        </div>
      </div>
      {note && <p className="pointer-rail-note">{note}</p>}
    </section>;
}
