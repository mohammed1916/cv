// Versioned family: preserves the legacy props, data roles and accessibility contract.
import { useAdoptedView } from "../adoption.js";
import { useAdoptedReducedMotion as useReducedMotion } from "../adoption.js";
// Shared comparison view for step-by-step mode. A frame that compares two values carries
//   compare: { left: {label, value}, right: {label, value}, op: '<' | '<=' | '>' | '>=' | '=' | '≠', verdict }
// The strip shows both values side by side and the outcome, so the learner sees what is compared and why it matters.
// Numeric values tween from their previous reading to the new one; other values change in place.
import { useEffect, useRef, useState } from 'react';
import { animate } from 'framer-motion';
export const STEP_TWEEN = 0.3; // seconds; the one duration shared by every step transition
const OPS = {
  '<': 'is less than',
  '<=': 'is at most',
  '>': 'is more than',
  '>=': 'is at least',
  '=': 'equals',
  '≠': 'differs from'
};
// Preserve the existing shared utility export.
// eslint-disable-next-line react-refresh/only-export-components
export function compareSentence({
  left,
  right,
  op,
  verdict
}) {
  const relation = OPS[op] ?? op;
  const head = `${left.label} ${left.value} ${relation} ${right.label} ${right.value}.`;
  return verdict ? `${head} ${verdict}` : head;
}
function TweenValue({
  value
}) {
  const v2 = useAdoptedView("CompareStrip", false);
  const reduced = useReducedMotion();
  const num = typeof value === 'number' && Number.isFinite(value) ? value : null;
  const [shown, setShown] = useState(num);
  const previous = useRef(num);
  useEffect(() => {
    const from = previous.current;
    previous.current = num;
    if (num === null || from === null || reduced || from === num) {
      setShown(num);
      return;
    }
    const controls = animate(from, num, {
      duration: STEP_TWEEN,
      ease: 'easeOut',
      onUpdate: v => setShown(v)
    });
    return () => controls.stop();
  }, [num, reduced]);
  // Render the exact value when not tweening, so the final reading is never rounded away.
  const text = num === null || reduced || shown === null ? String(value) : Number.isInteger(num) ? String(Math.round(shown)) : shown.toFixed(2);
  return <strong {...v2.attributes}>{text}</strong>;
}
export default function CompareStrip({
  compare
}) {
  const v2 = useAdoptedView("CompareStrip", true);
  const {
    left,
    right,
    op,
    verdict
  } = compare;
  return <figure {...v2.attributes} className="compare-strip" aria-label="Comparison">
    <div className="compare-strip__sides">
      <span className="compare-strip__side compare-strip__side--left"><small>{left.label}</small><TweenValue value={left.value} /></span>
      <span className="compare-strip__op" aria-hidden="true">{op}</span>
      <span className="compare-strip__side compare-strip__side--right"><small>{right.label}</small><TweenValue value={right.value} /></span>
    </div>
    {verdict && <figcaption className="compare-strip__verdict">{verdict}</figcaption>}
    <style>{`
      .compare-strip{margin:0;display:flex;flex-direction:column;gap:6px;padding:8px 10px;border-radius:8px;border:1px solid var(--border,#cbd5e1);background:var(--surface,#fff);color:#0f172a}
      .compare-strip__sides{display:flex;align-items:center;justify-content:center;gap:10px}
      .compare-strip__side{display:flex;flex-direction:column;align-items:center;min-width:88px;padding:6px 10px;border-radius:6px;background:#e2e8f0}
      .compare-strip__side--left{background:#bae6fd}
      .compare-strip__side--right{background:#fde68a}
      .compare-strip__side small{font-size:11px;font-weight:700;color:#334155}
      .compare-strip__side strong{font-family:ui-monospace,monospace;font-size:16px;font-variant-numeric:tabular-nums}
      .compare-strip__op{font-size:20px;font-weight:800}
      .compare-strip__verdict{font-size:13px;line-height:1.4;text-align:center}
    `}</style>
  </figure>;
}
