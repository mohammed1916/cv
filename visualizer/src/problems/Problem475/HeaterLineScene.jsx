// Unique scene for Problem 475: a number line with houses as dots and heaters as markers,
// the nearest-heater pointer, and the distance segment for the house being measured.
export default function HeaterLineScene({ run, step }) {
  const houses = step?.houses ?? run.input.houses
  const heaters = step?.heaters ?? run.input.heaters
  const all = [...houses, ...heaters]
  const lo = Math.min(...all) - 1
  const hi = Math.max(...all) + 1
  const span = Math.max(hi - lo, 1)
  const pos = value => `${((value - lo) / span) * 100}%`
  const house = step?.house ?? null
  const pointed = heaters[step?.h ?? 0]
  const radius = step?.radius ?? 0
  return <div className="ht-scene">
    <section aria-label="Number line">
      <h4>Line: houses (dots) and heaters (bars)</h4>
      <div className="ht-line">
        <div className="ht-axis" />
        {houses.map((value, index) => (
          <span key={`h-${index}`} className={`ht-house${house === value ? ' ht-house--now' : ''}`} style={{ left: pos(value) }} title={`house ${value}`}>
            <small>{value}</small>
          </span>
        ))}
        {heaters.map((value, index) => (
          <span key={`e-${index}`} className={`ht-heater${pointed === value ? ' ht-heater--pointer' : ''}`} style={{ left: pos(value) }} title={`heater ${value}`}>
            H<small>{value}</small>
          </span>
        ))}
        {house !== null && pointed !== undefined && step?.dist !== null && step?.dist !== undefined && (
          <span className="ht-segment" style={{ left: pos(Math.min(house, pointed)), width: `${(Math.abs(house - pointed) / span) * 100}%` }} />
        )}
      </div>
    </section>
    <section aria-label="Radius">
      <h4>Radius so far: {radius}</h4>
      <p className="ht-note">{step?.message ?? ''}</p>
      <p className="ht-note">Pointer on heater {pointed ?? '-'} {step?.dist !== null && step?.dist !== undefined ? `(distance ${step.dist} from house ${house})` : ''}</p>
    </section>
    <style>{`
      .ht-scene{display:flex;flex-direction:column;gap:12px}
      .ht-scene h4{margin:0 0 6px;font-size:12px}
      .ht-line{position:relative;height:90px;margin:0 8px}
      .ht-axis{position:absolute;left:0;right:0;top:50%;height:2px;background:var(--border)}
      .ht-house,.ht-heater{position:absolute;top:calc(50% - 10px);transform:translateX(-50%);font-size:11px;font-weight:700}
      .ht-house{width:12px;height:12px;border-radius:50%;background:#60a5fa;top:calc(50% - 6px)}
      .ht-house--now{background:#eab308;outline:2px solid #854d0e;color:#0f172a;}
      .ht-heater{width:20px;height:20px;border-radius:4px;background:#f59e0b;color:#fff;text-align:center;line-height:20px}
      .ht-heater--pointer{outline:2px solid #0ea5e9}
      .ht-heater small,.ht-house small{position:absolute;top:24px;left:50%;transform:translateX(-50%);font-weight:400;color:var(--text-muted);white-space:nowrap}
      .ht-house small{top:14px}
      .ht-segment{position:absolute;top:calc(50% - 2px);height:4px;background:#22c55e;border-radius:2px}
      .ht-note{margin:0;font-size:12px;color:var(--text-muted)}
    `}</style>
  </div>
}
