// Unique scene for Problem 223: both rectangles drawn on one plane, with the overlap shaded and
// the three area terms shown beside it. Reads only the frame it is given.
const SIZE = 260
const PAD = 16

export default function RectangleAreaScene({ run, step }) {
  const r = step.rects
  const xs = [r.ax1, r.ax2, r.bx1, r.bx2]
  const ys = [r.ay1, r.ay2, r.by1, r.by2]
  const minX = Math.min(...xs)
  const maxX = Math.max(...xs)
  const minY = Math.min(...ys)
  const maxY = Math.max(...ys)
  const span = Math.max(maxX - minX, maxY - minY, 1)
  const scale = (SIZE - PAD * 2) / span
  const px = x => PAD + (x - minX) * scale
  const py = y => PAD + (maxY - y) * scale // flip so larger y is higher on screen
  const rectProps = (x1, y1, x2, y2) => ({ x: px(x1), y: py(y2), width: (x2 - x1) * scale, height: (y2 - y1) * scale })
  const showA = step.areaA !== null
  const showB = step.areaB !== null
  const overlapRect = step.overlapRect
  const phaseLine = {
    area_a: `area A = ${step.areaA}`,
    area_b: `area B = ${step.areaB}`,
    overlap_w: `overlap width = ${step.ow}`,
    overlap_h: `overlap height = ${step.oh}`,
    overlap: `overlap = ${step.overlap}`,
    combine: `total = ${step.result}`,
    done: `total = ${step.result}`,
  }[step.phase] ?? 'Reading the coordinates'

  return <div className="ra-scene">
    <svg className="ra-plane" viewBox={`0 0 ${SIZE} ${SIZE}`} role="img" aria-label="Two rectangles and their overlap">
      <rect x="0" y="0" width={SIZE} height={SIZE} className="ra-bg" />
      {showA && <rect {...rectProps(r.ax1, r.ay1, r.ax2, r.ay2)} className="ra-a" />}
      {showB && <rect {...rectProps(r.bx1, r.by1, r.bx2, r.by2)} className="ra-b" />}
      {overlapRect && <rect {...rectProps(overlapRect.x1, overlapRect.y1, overlapRect.x2, overlapRect.y2)} className="ra-overlap" />}
      <text x={px(r.ax1) + 4} y={py(r.ay2) + 14} className="ra-label">A</text>
      <text x={px(r.bx1) + 4} y={py(r.by2) + 14} className="ra-label">B</text>
    </svg>
    <dl className="ra-terms">
      <dt>Rectangle A</dt><dd>({r.ax1}, {r.ay1}) to ({r.ax2}, {r.ay2}) {showA ? `· area ${step.areaA}` : ''}</dd>
      <dt>Rectangle B</dt><dd>({r.bx1}, {r.by1}) to ({r.bx2}, {r.by2}) {showB ? `· area ${step.areaB}` : ''}</dd>
      <dt>Overlap</dt><dd>{step.overlap === null ? 'not computed yet' : step.overlap === 0 ? '0 (no shared interior)' : `${step.overlap} (shaded)`}</dd>
    </dl>
    <p className="ra-result" role="status">{phaseLine}</p>
    <style>{`
      .ra-scene{display:flex;flex-direction:column;gap:10px;align-items:flex-start}
      .ra-plane{width:100%;max-width:${SIZE}px;height:auto;border:1px solid var(--border);border-radius:6px}
      .ra-bg{fill:var(--surface)}
      .ra-a{fill:rgba(37,99,235,.25);stroke:#2563eb;stroke-width:2}
      .ra-b{fill:rgba(234,88,12,.25);stroke:#ea580c;stroke-width:2}
      .ra-overlap{fill:rgba(124,58,237,.55);stroke:#6d28d9;stroke-width:1}
      .ra-label{font-size:12px;font-weight:700;fill:var(--text)}
      .ra-terms{display:grid;grid-template-columns:auto 1fr;gap:4px 10px;margin:0;font-size:12px}
      .ra-terms dt{font-weight:700}
      .ra-terms dd{margin:0;font-family:monospace}
      .ra-result{margin:0;font-weight:700;font-size:13px;font-family:monospace}
    `}</style>
  </div>
}
