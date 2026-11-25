import './AddTwoNumbersVisualizer.css'

// Unique scene for Add Two Numbers: both digit lists with their pointers, the result list, and the carry.
// It reads only run and step, so seeking backward needs no history.
export default function AddTwoNumbersScene({ run, step }) {
  const { l1, l2 } = run.input
  const snap = step.snapshot
  const showMath = snap.v1 !== null && snap.v2 !== null
  const finishedMath = snap.phase === 'carry' || snap.phase === 'append' || snap.phase === 'advance'

  const renderList = (list, name, ptr, cls) => <div className="atn-list-row">
    <div className="atn-list-label">{name}:</div>
    <div className="atn-list-nodes">
      {list.map((val, idx) => {
        const isCurrent = ptr === idx && snap.phase !== 'done'
        const isProcessed = ptr > idx
        return <div key={`${name}-${idx}`} className="atn-node-wrapper">
          <div className={`atn-node ${cls} ${isCurrent ? 'current' : ''}${isProcessed ? ' processed' : ''}`}>{val}</div>
          {idx < list.length - 1 && <div className="atn-node-arrow">→</div>}
        </div>
      })}
    </div>
  </div>

  return <div className="atn-scene">
    <div className="atn-lists-container">
      {renderList(l1, 'l1', snap.ptr1, 'l1')}
      {renderList(l2, 'l2', snap.ptr2, 'l2')}
    </div>

    <div className="atn-merged-container">
      <div className="atn-merged-header">
        <div className="atn-merged-title">Result digits (least significant first)</div>
      </div>
      <div className="atn-list-nodes merged-area">
        {snap.res.length === 0 && <div className="atn-node dummy">empty</div>}
        {snap.res.map((val, idx) => <div key={`res-${idx}`} className="atn-node-wrapper">
          <div className={`atn-node res ${idx === snap.res.length - 1 && snap.phase === 'append' ? 'pulse' : ''}`}>{val}</div>
          {idx < snap.res.length - 1 && <div className="atn-node-arrow">→</div>}
        </div>)}
      </div>
    </div>

    <div className="atn-var-card carry">
      <span className="atn-var-title">carry</span>
      <div className="atn-var-value">{snap.carry}</div>
    </div>

    {showMath && <div className="atn-math-box">
      <div className="atn-math-row"><span>v1</span> + <span>v2</span> + <span>carry</span> = <span>sum</span></div>
      <div className="atn-math-row vals">
        <span className="val1">{snap.v1}</span> + <span className="val2">{snap.v2}</span> + <span className="val3">{finishedMath ? snap.prevCarry : snap.carry}</span> = <span className="val4">{snap.sum}</span>
      </div>
      {snap.val !== null && <div className="atn-math-res">digit = {snap.val}, next carry = {snap.carry}</div>}
    </div>}
  </div>
}
