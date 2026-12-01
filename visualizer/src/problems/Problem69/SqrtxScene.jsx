import { useEffect, useRef } from 'react'
import {
  animate,
  motion,
  useMotionValue,
  useTransform,
} from 'framer-motion'

const format = value =>
  value == null ? '—' : value.toLocaleString('en-US')

function getViewport(step, x) {
  if (step.left == null || step.right == null) {
    return { min: 0, max: Math.max(2, Math.floor(x / 2)) }
  }

  // Retain the previous midpoint while showing a boundary update.
  const values = [step.left, step.right, step.mid].filter(
    value => value != null,
  )

  const low = Math.min(...values)
  const high = Math.max(...values)
  const padding = Math.max(1, (high - low) * 0.12)

  return {
    min: Math.max(0, low - padding),
    max: Math.max(low + 2, high + padding),
  }
}

function usePosition(value, viewMin, viewMax) {
  return useTransform(
    [value, viewMin, viewMax],
    ([point, min, max]) => {
      const percentage = ((point - min) / Math.max(1, max - min)) * 100
      return `${Math.max(0, Math.min(100, percentage))}%`
    },
  )
}

function Pointer({ label, value, point, viewMin, viewMax, kind }) {
  const left = usePosition(point, viewMin, viewMax)

  return (
    <div className={`sq69-lane sq69-${kind}`}>
      <span className="sq69-lane-label">{label}</span>

      <div className="sq69-rail">
        {value != null && (
          <motion.span
            className="sq69-pointer"
            style={{ left }}
            title={`${label}: ${format(value)}`}
          />
        )}
      </div>
    </div>
  )
}

export default function SqrtxScene({ run, step }) {
  const x = run.input
  const tried = step.tried ?? []

  const hasBounds = step.left != null && step.right != null
  const intervalOpen = hasBounds && step.left <= step.right
  const hasSquare = step.square != null

  const initialViewport = getViewport(step, x)

  const viewMin = useMotionValue(initialViewport.min)
  const viewMax = useMotionValue(initialViewport.max)

  const leftPoint = useMotionValue(step.left ?? 0)
  const midPoint = useMotionValue(step.mid ?? step.left ?? 0)
  const rightPoint = useMotionValue(step.right ?? 0)

  const previous = useRef(null)

  const rangeLeft = usePosition(leftPoint, viewMin, viewMax)
  const rangeWidth = useTransform(
    [leftPoint, rightPoint, viewMin, viewMax],
    ([left, right, min, max]) => {
      const span = Math.max(1, max - min)
      const start = Math.max(0, Math.min(100, ((left - min) / span) * 100))
      const end = Math.max(0, Math.min(100, ((right - min) / span) * 100))
      return `${Math.max(0, end - start)}%`
    },
  )

  const minText = useTransform(viewMin, value =>
    format(Math.floor(value)),
  )
  const maxText = useTransform(viewMax, value =>
    format(Math.ceil(value)),
  )

  useEffect(() => {
    let cancelled = false
    const animations = []

    const tween = (value, target, duration) => {
      const animation = animate(value, target, {
        duration,
        ease: [0.22, 1, 0.36, 1],
      })
      animations.push(animation)
      return animation
    }

    const old = previous.current
    const frameIndex = run.frames?.indexOf(step) ?? -1
    const viewport = getViewport(step, x)

    // A different run, Reset, backward navigation, or a frame jump should
    // restore the selected state directly rather than replay forward motion.
    const newRun = !old || old.run !== run
    const sequentialForward =
      old &&
      frameIndex >= 0 &&
      old.frameIndex >= 0 &&
      frameIndex === old.frameIndex + 1

    previous.current = { run, frameIndex }

    const reducedMotion =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (newRun || !sequentialForward || reducedMotion) {
      leftPoint.set(step.left ?? 0)
      midPoint.set(step.mid ?? step.left ?? 0)
      rightPoint.set(step.right ?? 0)
      viewMin.set(viewport.min)
      viewMax.set(viewport.max)
      return
    }

    async function transition() {
      // Stage 1: move points using the current viewport.
      const moves = []

      if (step.left != null && leftPoint.get() !== step.left) {
        moves.push(tween(leftPoint, step.left, 0.28))
      }

      if (step.right != null && rightPoint.get() !== step.right) {
        moves.push(tween(rightPoint, step.right, 0.28))
      }

      if (step.mid != null && midPoint.get() !== step.mid) {
        moves.push(tween(midPoint, step.mid, 0.34))
      }

      await Promise.all(moves)

      if (cancelled) return

      // Stage 2: zoom only when a boundary changes.
      // All marker positions derive from the same animated viewport,
      // so the interval and points stay synchronized throughout the zoom.
      const shouldZoom =
        step.phase === 'update-left' ||
        step.phase === 'update-right'

      if (shouldZoom) {
        await Promise.all([
          tween(viewMin, viewport.min, 0.38),
          tween(viewMax, viewport.max, 0.38),
        ])
      }
    }

    void transition()

    return () => {
      cancelled = true
      animations.forEach(animation => animation.stop())
    }
  }, [
    run,
    step,
    x,
    leftPoint,
    midPoint,
    rightPoint,
    viewMin,
    viewMax,
  ])

  const comparisonMax = Math.max(1, x, step.square ?? 0)
  const relation = !hasSquare
    ? null
    : step.square === x
      ? '='
      : step.square < x
        ? '<'
        : '>'

  return (
    <div className="sq69">
      <section className="sq69-panel" aria-label="Animated search interval">
        <div className="sq69-heading">
          <h4>Search interval</h4>
          <span>
            {!hasBounds
              ? 'Direct return'
              : intervalOpen
                ? 'Animated zoom'
                : 'Interval empty'}
          </span>
        </div>

        <div className="sq69-values">
          {[
            ['Left', step.left, 'left'],
            ['Midpoint', step.mid, 'mid'],
            ['Right', step.right, 'right'],
          ].map(([label, value, kind]) => (
            <div key={kind} className={`sq69-value sq69-${kind}`}>
              <span>{label}</span>
              <strong>{format(value)}</strong>
            </div>
          ))}
        </div>

        {hasBounds ? (
          <>
            <div className="sq69-scale">
              <motion.span>{minText}</motion.span>
              <span>Current viewport</span>
              <motion.span>{maxText}</motion.span>
            </div>

            <div className="sq69-lane">
              <span className="sq69-lane-label">Range</span>
              <div className="sq69-rail">
                {intervalOpen && (
                  <motion.div
                    className="sq69-active"
                    style={{
                      left: rangeLeft,
                      width: rangeWidth,
                    }}
                  />
                )}
              </div>
            </div>

            <Pointer
              label="L"
              kind="left"
              value={step.left}
              point={leftPoint}
              viewMin={viewMin}
              viewMax={viewMax}
            />

            <Pointer
              label="M"
              kind="mid"
              value={step.mid}
              point={midPoint}
              viewMin={viewMin}
              viewMax={viewMax}
            />

            <Pointer
              label="R"
              kind="right"
              value={step.right}
              point={rightPoint}
              viewMin={viewMin}
              viewMax={viewMax}
            />

            <p className="sq69-note">
              {intervalOpen
                ? 'Pointers move first; the view then zooms after a boundary update.'
                : `Left ${format(step.left)} > right ${format(
                  step.right,
                )}. No candidates remain.`}
            </p>
          </>
        ) : (
          <p className="sq69-note">
            x is below 2, so return {format(x)} directly.
          </p>
        )}
      </section>

      <section className="sq69-panel" aria-label="Square comparison">
        <div className="sq69-heading">
          <h4>Compare midpoint squared with x</h4>
        </div>

        {[
          { label: 'x', value: x, kind: 'input' },
          {
            label: 'mid × mid',
            value: step.square,
            kind: hasSquare && step.square > x ? 'over' : 'square',
          },
        ].map(item => (
          <div key={item.label} className="sq69-comparison">
            <div className="sq69-number">
              <span>{item.label}</span>
              <strong>{format(item.value)}</strong>
            </div>

            <div className="sq69-bar">
              <motion.div
                className={`sq69-fill sq69-fill--${item.kind}`}
                initial={false}
                animate={{
                  width: `${((item.value ?? 0) / comparisonMax) * 100
                    }%`,
                }}
                transition={{ duration: 0.25 }}
              />
            </div>
          </div>
        ))}

        {hasSquare && (
          <p className="sq69-equation">
            {format(step.mid)}² = {format(step.square)}
            <strong>{relation}</strong>
            {format(x)}
          </p>
        )}
      </section>

      <p className="sq69-message">{step.message}</p>

      <section aria-label="Midpoints tried">
        <div className="sq69-heading">
          <h4>Midpoints tried ({tried.length})</h4>
        </div>

        <div className="sq69-history">
          {tried.length ? (
            tried.map((value, index) => (
              <span
                key={index}
                className={`sq69-chip ${index === tried.length - 1 ? 'sq69-chip--current' : ''
                  }`}
              >
                {format(value)}
              </span>
            ))
          ) : (
            <span className="sq69-note">None yet</span>
          )}
        </div>
      </section>

      {step.done && (
        <section className="sq69-result" aria-label="Result">
          <span>Answer</span>
          <strong>{format(step.result)}</strong>
          <span>
            {format(step.result)}² ≤ {format(x)} &lt;{' '}
            {format(step.result + 1)}²
          </span>
        </section>
      )}

      <style>{`
        .sq69 {
          display: flex;
          flex-direction: column;
          gap: 14px;
          width: 100%;
          min-width: 0;
          color: var(--text, #e2e8f0);
        }

        .sq69,
        .sq69 * {
          box-sizing: border-box;
        }

        .sq69-panel {
          min-width: 0;
        }

        .sq69-heading {
          display: flex;
          justify-content: space-between;
          align-items: baseline;
          flex-wrap: wrap;
          gap: 5px 12px;
          margin-bottom: 8px;
        }

        .sq69 h4 {
          margin: 0;
          font-size: 12px;
          line-height: 1.5;
        }

        .sq69-heading > span,
        .sq69-note {
          color: var(--text-muted, #94a3b8);
          font-size: 11px;
          line-height: 1.6;
        }

        .sq69-values {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 8px;
        }

        .sq69-left { --point: #38bdf8; }
        .sq69-mid { --point: #a78bfa; }
        .sq69-right { --point: #f59e0b; }

        .sq69-value {
          display: flex;
          flex-direction: column;
          gap: 4px;
          min-width: 0;
          padding: 8px;
          border: 1px solid var(--border, #334155);
          border-top: 3px solid var(--point);
          border-radius: 8px;
          background: var(--surface2, #172033);
        }

        .sq69-value > span {
          font-size: 11px;
          color: var(--text-muted, #94a3b8);
        }

        .sq69-value > strong {
          font: 700 13px/1.5 ui-monospace, monospace;
          font-variant-numeric: tabular-nums;
          overflow-wrap: anywhere;
        }

        .sq69-scale {
          display: flex;
          justify-content: space-between;
          align-items: baseline;
          gap: 8px;
          margin: 14px 12px 6px 58px;
          font: 500 10px/1.5 ui-monospace, monospace;
          color: var(--text-muted, #94a3b8);
        }

        .sq69-scale > span:nth-child(2) {
          text-align: center;
          font-family: inherit;
          font-size: 9px;
        }

        .sq69-lane {
          display: grid;
          grid-template-columns: 40px minmax(0, 1fr);
          align-items: center;
          gap: 8px;
          min-height: 28px;
          padding-right: 12px;
        }

        .sq69-lane-label {
          color: var(--point, var(--text-muted, #94a3b8));
          text-align: center;
          font: 700 11px/1.5 ui-monospace, monospace;
        }

        .sq69-rail {
          position: relative;
          height: 8px;
          margin-left: 10px;
          border-radius: 999px;
          background: var(--surface2, #172033);
          box-shadow: inset 0 0 0 1px var(--border, #334155);
        }

        .sq69-active {
          position: absolute;
          top: 0;
          height: 8px;
          min-width: 3px;
          border-radius: inherit;
          background: #38bdf8;
        }

        .sq69-pointer {
          position: absolute;
          top: 50%;
          width: 13px;
          height: 13px;
          transform: translate(-50%, -50%);
          border: 2px solid var(--surface, #0f172a);
          border-radius: 50%;
          background: var(--point);
          box-shadow: 0 0 0 1px var(--point);
        }

        .sq69-note {
          margin: 6px 0 0;
          overflow-wrap: anywhere;
        }

        .sq69-comparison + .sq69-comparison {
          margin-top: 10px;
        }

        .sq69-number {
          display: flex;
          justify-content: space-between;
          align-items: baseline;
          flex-wrap: wrap;
          gap: 4px 12px;
          margin-bottom: 5px;
          font-size: 12px;
        }

        .sq69-number > span {
          color: var(--text-muted, #94a3b8);
        }

        .sq69-number > strong {
          font: 700 12px/1.5 ui-monospace, monospace;
          overflow-wrap: anywhere;
        }

        .sq69-bar {
          height: 10px;
          overflow: hidden;
          border-radius: 999px;
          background: var(--surface2, #172033);
          box-shadow: inset 0 0 0 1px var(--border, #334155);
        }

        .sq69-fill {
          height: 100%;
          border-radius: inherit;
          background: #3b82f6;
        }

        .sq69-fill--square { background: #a78bfa; }
        .sq69-fill--over { background: #f97316; }

        .sq69-equation {
          display: flex;
          justify-content: center;
          align-items: center;
          flex-wrap: wrap;
          gap: 8px;
          margin: 8px 0 0;
          font: 600 12px/1.7 ui-monospace, monospace;
          overflow-wrap: anywhere;
        }

        .sq69-equation > strong {
          color: #a78bfa;
          font-size: 17px;
        }

        .sq69-message {
          margin: 0;
          padding: 9px 11px;
          border-left: 3px solid #a78bfa;
          border-radius: 0 7px 7px 0;
          background: var(--surface2, #172033);
          font-size: 12px;
          line-height: 1.7;
          overflow-wrap: anywhere;
        }

        .sq69-history {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
        }

        .sq69-chip {
          padding: 4px 7px;
          border: 1px solid var(--border, #334155);
          border-radius: 6px;
          background: var(--surface, #0f172a);
          font: 600 11px/1.5 ui-monospace, monospace;
        }

        .sq69-chip--current {
          border-color: #a78bfa;
          box-shadow: inset 0 0 0 1px #a78bfa;
        }

        .sq69-result {
          display: flex;
          flex-direction: column;
          gap: 4px;
          padding: 12px;
          border: 1px solid #22c55e;
          border-radius: 8px;
          background: var(--surface2, #172033);
        }

        .sq69-result > span {
          color: var(--text-muted, #94a3b8);
          font-size: 12px;
          line-height: 1.6;
          overflow-wrap: anywhere;
        }

        .sq69-result > strong {
          color: #22c55e;
          font: 800 24px/1.3 ui-monospace, monospace;
        }

        @media (max-width: 360px) {
          .sq69-values { gap: 4px; }
          .sq69-value { padding: 6px; }
          .sq69-value > strong { font-size: 11px; }
          .sq69-scale > span:nth-child(2) { display: none; }
        }
      `}</style>
    </div>
  )
}