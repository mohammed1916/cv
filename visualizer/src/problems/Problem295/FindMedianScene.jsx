// Scene for Problem 295 with two tabs. Intuition Lab compares a sorted array with two heaps on its own numbers.
// Step-by-step rebalancing draws each frame of the workspace run: the routed number, the heaps, the median and a trace.
import { useLayoutEffect, useMemo, useRef, useState } from 'react'
import TabSwitch from '../../components/shared/TabSwitch'
import HeapTreeView from '../../components/shared/HeapTreeView'
import IntuitionLab from './IntuitionLab'

const PHASE_TONE = {
  init: { tone: 'start', label: 'Start' },
  push_small: { tone: 'route', label: 'Route' },
  balance_order: { tone: 'imbalance', label: 'Imbalance' },
  balance_size_sl: { tone: 'imbalance', label: 'Imbalance' },
  balance_size_ls: { tone: 'imbalance', label: 'Imbalance' },
  median: { tone: 'balanced', label: 'Balanced' },
}

// One row per inserted number. Row numbers come from the count of median frames, so no row is skipped or renumbered.
function buildRows(run) {
  const rows = []
  let moves = []
  for (const frame of run.frames) {
    if (frame.phase.startsWith('balance')) moves.push(`${frame.moved} to ${frame.side}`)
    if (frame.phase === 'median') {
      rows.push({
        n: rows.length + 1,
        num: frame.num,
        moves: moves.length ? moves.join(', ') : '-',
        smallTop: frame.small[0],
        largeTop: frame.large[0],
        median: frame.median,
      })
      moves = []
    }
  }
  return rows
}

// The moving number: from the stream chip into small on a route, or from one heap into the other on a transfer.
// The token measures the real element rectangles and removes its timer on unmount.
function FlyingToken({ value, from, to, wrapRef, tone }) {
  const tokenRef = useRef(null)
  useLayoutEffect(() => {
    const token = tokenRef.current
    const wrap = wrapRef.current
    const start = from.current?.getBoundingClientRect()
    const end = to.current?.getBoundingClientRect()
    const box = wrap?.getBoundingClientRect()
    if (!token || !start || !end || !box) return undefined
    const dx = (end.left + end.width / 2) - (start.left + start.width / 2)
    const dy = (end.top + end.height / 2) - (start.top + start.height / 2)
    token.style.left = `${start.left - box.left}px`
    token.style.top = `${start.top - box.top}px`
    token.style.transform = 'translate(0px, 0px)'
    const reduced = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      token.style.transform = `translate(${dx}px, ${dy}px)`
      return undefined
    }
    const frame = requestAnimationFrame(() => { token.style.transform = `translate(${dx}px, ${dy}px)` })
    const hide = setTimeout(() => { token.style.opacity = '0' }, 700)
    return () => {
      cancelAnimationFrame(frame)
      clearTimeout(hide)
    }
  }, [from, to, wrapRef])
  return <span ref={tokenRef} className={`p295-token p295-token--${tone}`} aria-hidden="true">{value}</span>
}

function Rebalancing({ run, step }) {
  const wrapRef = useRef(null)
  const currentRef = useRef(null)
  const smallRef = useRef(null)
  const largeRef = useRef(null)
  const rows = useMemo(() => buildRows(run), [run])
  const stream = run.input
  // Medians are appended before the 'median' frame is taken, so the current insert is the last completed one in that frame and the next one otherwise.
  const current = step.num === null ? -1 : step.medians.length - (step.median === null ? 0 : 1)
  const frameIndex = run.frames.indexOf(step)
  const phase = PHASE_TONE[step.phase] ?? PHASE_TONE.init

  const toRef = step.side === 'large' ? largeRef : smallRef
  const fromRef = step.phase === 'push_small' ? currentRef : (toRef === largeRef ? smallRef : largeRef)
  const flight = step.phase === 'push_small' || (step.side && step.phase.startsWith('balance'))
    ? { value: step.phase === 'push_small' ? step.num : step.moved, from: fromRef, to: toRef, tone: step.phase === 'push_small' ? 'route' : 'transfer' }
    : null

  const count = step.small.length + step.large.length
  const smallTop = step.small[0]
  const largeTop = step.large[0]
  // Heaps can be mid-rebalance (order or size not yet fixed) in push and balance frames, so the median formula is shown only on settled frames.
  const settled = step.phase === 'init' || step.phase === 'median'
  let formula
  if (count === 0) formula = 'No numbers yet, so there is no median.'
  else if (!settled) formula = 'Rebalancing heaps before reading the median.'
  else if (count % 2) {
    const top = step.small.length >= step.large.length ? smallTop : largeTop
    formula = top === undefined ? 'Waiting for the top of the larger heap.' : `${count} numbers (odd): median = top of the larger heap = ${top}`
  } else if (smallTop === undefined || largeTop === undefined) formula = 'Waiting for both tops.'
  else formula = `${count} numbers (even): median = (${smallTop} + ${largeTop}) / 2 = ${(smallTop + largeTop) / 2}`

  return <div className="p295-rebalance" ref={wrapRef}>
    <section aria-label="Incoming numbers">
      <h4>Stream (one addNum, then findMedian, per number)</h4>
      <div className="p295-stream">
        {stream.map((value, index) => {
          const state = index < current ? 'done' : index === current ? 'current' : 'waiting'
          return <span key={index} ref={index === current ? currentRef : undefined} className={`p295-num p295-num--${state}`}>{value}</span>
        })}
      </div>
    </section>

    <div className="p295-phase-row">
      <span className={`p295-phase p295-phase--${phase.tone}`}>{phase.label}</span>
      <span>{step.message}</span>
    </div>

    <div className="p295-heaps">
      <section aria-label="Lower half, max-heap">
        <h4>Lower half: small (max-heap)</h4>
        <div ref={smallRef}>
          {step.small.length === 0 ? <span className="p295-empty">empty</span>
            : <HeapTreeView values={step.small} markFor={index => (index === 0 ? 'htv-node--best' : '')} />}
        </div>
      </section>
      <section aria-label="Upper half, min-heap">
        <h4>Upper half: large (min-heap)</h4>
        <div ref={largeRef}>
          {step.large.length === 0 ? <span className="p295-empty">empty</span>
            : <HeapTreeView values={step.large} markFor={index => (index === 0 ? 'htv-node--best' : '')} />}
        </div>
      </section>
    </div>
    <p className="p295-sizes">small {step.small.length} · large {step.large.length}</p>

    <p className="p295-formula" aria-label="Median formula">{formula}</p>

    {flight && <FlyingToken key={frameIndex} value={flight.value} from={flight.from} to={flight.to} wrapRef={wrapRef} tone={flight.tone} />}

    <section aria-label="Trace of each step">
      <h4>Trace</h4>
      {rows.length === 0 ? <span className="p295-empty">No steps yet.</span> : <table className="p295-trace">
        <thead><tr><th>#</th><th>Number</th><th>Transfers</th><th>Small top</th><th>Large top</th><th>Median</th></tr></thead>
        <tbody>{rows.map(row => <tr key={row.n} className={row.n - 1 === current ? 'p295-trace--current' : undefined}>
          <td>{row.n}</td><td>{row.num}</td><td>{row.moves}</td><td>{row.smallTop ?? '-'}</td><td>{row.largeTop ?? '-'}</td><td>{row.median}</td>
        </tr>)}</tbody>
      </table>}
    </section>
  </div>
}

const TABS = [
  { value: 'intuition', label: 'Intuition Lab' },
  { value: 'steps', label: 'Step-by-step rebalancing' },
]

export default function FindMedianScene({ run, step }) {
  const [tab, setTab] = useState('steps')
  return <div className="p295-scene">
    <TabSwitch label="Find median views" options={TABS} value={tab} onChange={setTab} />
    {tab === 'intuition'
      ? <IntuitionLab key={run.input.join(',')} stream={run.input} />
      : <Rebalancing run={run} step={step} />}

    <style>{`
      .p295-scene{display:flex;flex-direction:column;gap:12px}
      .p295-scene h4{margin:0 0 6px;font-size:12px}
      .p295-rebalance{position:relative;display:flex;flex-direction:column;gap:12px}
      .p295-stream,.p295-medians{display:flex;gap:6px;flex-wrap:wrap;min-height:32px;align-items:center}
      .p295-num{padding:4px 8px;border-radius:4px;border:1px solid var(--border,#d1d5db);font-size:12px}
      .p295-num--done{opacity:.55}
      .p295-num--current{border:2px solid #2563eb;background:#dbeafe;font-weight:700;color:#0f172a}
      .p295-phase-row{display:flex;gap:8px;align-items:center;flex-wrap:wrap;font-size:12px}
      .p295-phase{padding:3px 8px;border-radius:999px;font-weight:700;font-size:11px;color:#0f172a}
      .p295-phase--start{background:#e5e7eb}
      .p295-phase--route{background:#bfdbfe}
      .p295-phase--imbalance{background:#fde68a}
      .p295-phase--balanced{background:#bbf7d0}
      .p295-heaps{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px}
      .p295-sizes{margin:0;font-size:12px;color:var(--text-muted,#6b7280)}
      .p295-formula{margin:0;padding:8px 10px;border-radius:6px;border:1px solid #86efac;background:#f0fdf4;color:#15803d;font-weight:600;font-size:13px}
      .p295-token{position:absolute;z-index:2;padding:4px 8px;border-radius:4px;font-size:12px;font-weight:700;pointer-events:none;transition:transform 600ms ease,opacity 300ms ease;border:2px solid #0f172a}
      .p295-token--route{background:#bfdbfe;color:#0f172a}
      .p295-token--transfer{background:#ddd6fe;color:#0f172a}
      .p295-trace{border-collapse:collapse;font-size:12px;width:100%}
      .p295-trace th,.p295-trace td{border-bottom:1px solid var(--border,#e5e7eb);padding:4px 6px;text-align:left}
      .p295-trace--current{background:#dbeafe}
      .p295-empty{color:var(--text-muted,#6b7280);font-size:12px}
    `}</style>
  </div>
}
