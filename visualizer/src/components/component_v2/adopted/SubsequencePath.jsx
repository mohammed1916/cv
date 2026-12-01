// Versioned family: preserves the legacy props, data roles and accessibility contract.
import { motion as adoptedMotion } from "framer-motion";
import { useAdoptedView } from "../adoption.js";
import { useState } from 'react';

// Keep index gaps and value slopes visible; page long witnesses without losing nodes.
export default function SubsequencePath({
  values,
  indices,
  minGap
}) {
  const v2 = useAdoptedView("SubsequencePath", true);
  const [page, setPage] = useState(0);
  const pageSize = 16,
    lastPage = Math.max(0, Math.ceil(indices.length / pageSize) - 1);
  const current = Math.min(page, lastPage),
    start = current * pageSize;
  // Include the preceding point so the boundary edge remains inspectable.
  const shown = indices.slice(Math.max(0, start - 1), start + pageSize);
  const low = Math.min(...shown.map(i => values[i])),
    high = Math.max(...shown.map(i => values[i]));
  const y = index => 125 - 85 * (values[index] - low) / Math.max(1, high - low);
  return <section {...v2.attributes} className="algorithm-path" aria-label="Optimal subsequence path">
    <h3>Optimal subsequence: value slopes and original index gaps</h3>
    <div className="algorithm-path__viewport" tabIndex={0} role="region" aria-label="Scrollable subsequence diagram">
      <svg width={Math.max(200, shown.length * 110)} height={190} role="img" aria-label={`Selected indices ${shown.join(', ')}; required gap ${minGap}`}>
        {shown.map((index, offset) => <g key={index}>
          {offset > 0 && <>
            <adoptedMotion.line stroke="currentColor" strokeWidth={2} initial={false} animate={{
              x1: (offset - 1) * 110 + 50,
              y1: y(shown[offset - 1]),
              x2: offset * 110 + 50,
              y2: y(index)
            }} transition={v2.motion.transition} />
            <adoptedMotion.text textAnchor="middle" fill="currentColor" fontSize={11} initial={false} animate={{
              x: offset * 110,
              y: 165
            }} transition={v2.motion.transition}>gap {index - shown[offset - 1]}</adoptedMotion.text>
          </>}
          <adoptedMotion.circle fill="var(--primary)" initial={false} animate={{
            cx: offset * 110 + 50,
            cy: y(index),
            r: 6
          }} transition={v2.motion.transition} />
          <adoptedMotion.text textAnchor="middle" fill="currentColor" fontSize={12} initial={false} animate={{
            x: offset * 110 + 50,
            y: y(index) - 12
          }} transition={v2.motion.transition}>{values[index]}</adoptedMotion.text>
          <adoptedMotion.text textAnchor="middle" fill="currentColor" fontSize={11} initial={false} animate={{
            x: offset * 110 + 50,
            y: 185
          }} transition={v2.motion.transition}>[{index}]</adoptedMotion.text>
        </g>)}
      </svg>
    </div>
    {lastPage > 0 && <nav aria-label="Subsequence pages">
      <button disabled={current === 0} onClick={() => setPage(current - 1)}>Previous path page</button>
      <span>Page {current + 1} / {lastPage + 1} · {indices.length} selected indices</span>
      <button disabled={current === lastPage} onClick={() => setPage(current + 1)}>Next path page</button>
    </nav>}
  </section>;
}
