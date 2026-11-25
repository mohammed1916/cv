import { useMemo } from 'react'
import { layoutTree } from './algorithm'

// Unique scene for Problem 545: the tree with each node's boundary role, the growing boundary list,
// the right list before and after reversal. It reads only the frame it is given.
const MARK_LABEL = { root: 'root', left: 'left boundary', leaf: 'leaf', right: 'right boundary' }
const MARK_FILL = { root: '#ede9fe', left: '#dbeafe', leaf: '#dcfce7', right: '#ffedd5' }
const MARK_STROKE = { root: '#8b5cf6', left: '#0ea5e9', leaf: '#22c55e', right: '#f97316' }

export default function BoundaryOfBinaryTreeScene({ run, step }) {
  const nodes = useMemo(() => layoutTree(run.input), [run.input])
  const byId = useMemo(() => new Map(nodes.map(node => [node.id, node])), [nodes])
  const W = 520
  const H = 260
  const px = node => 24 + node.x * (W - 48)
  const py = node => 28 + node.y * (H - 56)

  return <div className="bbt-scene">
    <section aria-label="Tree">
      <h4>Tree and boundary roles</h4>
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" role="img" aria-label="Binary tree with boundary roles">
        {nodes.map(node => [node.leftId, node.rightId].map(childId => {
          if (childId === null) return null
          const child = byId.get(childId)
          return <line key={`${node.id}-${childId}`} x1={px(node)} y1={py(node)} x2={px(child)} y2={py(child)} stroke="var(--text-muted)" strokeWidth={1.5} />
        }))}
        {nodes.map(node => {
          const mark = step.marks[node.id]
          const isCursor = step.cursor === node.id
          return <g key={node.id} aria-label={`node ${node.val}${mark ? `, ${MARK_LABEL[mark]}` : ''}`}>
            <circle cx={px(node)} cy={py(node)} r={17} fill={mark ? MARK_FILL[mark] : 'var(--surface)'} stroke={isCursor ? '#f59e0b' : mark ? MARK_STROKE[mark] : 'var(--text-muted)'} strokeWidth={isCursor ? 3.5 : 2} />
            <text x={px(node)} y={py(node) + 4} textAnchor="middle" fontSize="12" fontWeight="700" fill="#111827">{node.val}</text>
          </g>
        })}
      </svg>
      <ul className="bbt-legend" aria-label="Legend">
        {Object.entries(MARK_LABEL).map(([mark, label]) => <li key={mark}><span className="bbt-swatch" style={{ background: MARK_FILL[mark], borderColor: MARK_STROKE[mark] }} aria-hidden="true" />{label}</li>)}
      </ul>
    </section>
    <section aria-label="Boundary so far">
      <h4>Boundary so far ({step.boundary.length})</h4>
      <div className="bbt-row">
        {step.boundary.length === 0 ? <span className="bbt-empty">empty</span>
          : step.boundary.map((value, index) => <span key={index} className="bbt-chip">{value}</span>)}
      </div>
    </section>
    {step.rightList && <section aria-label="Right boundary list">
      <h4>Right boundary, collected top-down ({step.rightList.length})</h4>
      <div className="bbt-row">
        {step.rightList.length === 0 ? <span className="bbt-empty">empty</span>
          : step.rightList.map((value, index) => <span key={index} className="bbt-chip bbt-chip--right">{value}</span>)}
      </div>
      {step.reversedList && step.phase !== 'right_boundary' && <>
        <h4>Reversed for output</h4>
        <div className="bbt-row">
          {step.reversedList.map((value, index) => <span key={index} className="bbt-chip bbt-chip--right">{value}</span>)}
        </div>
      </>}
    </section>}
    {step.result && <section aria-label="Result">
      <h4>Result</h4>
      <p className="bbt-result">[{step.result.join(', ')}]</p>
    </section>}
    <style>{`
      .bbt-scene{display:flex;flex-direction:column;gap:12px}
      .bbt-scene h4{margin:0 0 6px;font-size:12px}
      .bbt-row{display:flex;flex-wrap:wrap;gap:6px;min-height:28px}
      .bbt-chip{padding:4px 9px;border:1px solid #0ea5e9;border-radius:5px;font-family:monospace;font-size:12px;font-weight:700;color:var(--text);background:var(--surface)}
      .bbt-chip--right{border-color:#f97316}
      .bbt-empty{color:var(--text-muted);font-size:12px}
      .bbt-legend{display:flex;flex-wrap:wrap;gap:8px 14px;list-style:none;margin:8px 0 0;padding:0;font-size:11px}
      .bbt-legend li{display:flex;align-items:center;gap:6px}
      .bbt-swatch{display:inline-block;width:14px;height:14px;border-radius:50%;border:2px solid}
      .bbt-result{margin:0;font-family:monospace;font-size:13px;font-weight:700;color:#15803d;word-break:break-all}
    `}</style>
  </div>
}
