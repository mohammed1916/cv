// Unique scene for Problem 332: sorted ticket strip, adjacency map of unused tickets per airport, the DFS stack,
// and the route being built backwards. It reads only the frame it is given plus the static airport list.
export default function ReconstructItineraryScene({ run, step }) {
  const airports = [...new Set(run.input.tickets.flat())].sort()
  const reversedRoute = [...step.route].reverse()
  const finished = step.phase === 'done'
  const edge = step.edge
  return <div className="itinerary-scene">
    <section aria-label="Sorted tickets">
      <h4>Sorted tickets</h4>
      <div className="itinerary-chips">
        {step.sorted.map(([from, to], index) => {
          const hot = edge && edge.from === from && edge.to === to
          return <span key={`${from}-${to}-${index}`} className={`itinerary-chip${hot ? ' itinerary-chip--hot' : ''}`}>{from}→{to}</span>
        })}
      </div>
    </section>
    <div className="itinerary-columns">
      <section aria-label="Unused tickets per airport">
        <h4>Unused tickets by origin</h4>
        {airports.map(airport => {
          const dests = step.graph[airport] ?? []
          const current = step.current === airport
          return <div key={airport} className={`itinerary-row${current ? ' itinerary-row--current' : ''}`}>
            <span className="itinerary-airport">{airport}</span>
            <span aria-hidden="true">→</span>
            <span className="itinerary-chips">
              {dests.length === 0 ? <em className="itinerary-empty">none</em>
                : dests.map((dest, index) => <span key={`${dest}-${index}`} className={`itinerary-chip${edge && edge.from === airport && edge.to === dest && index === 0 ? ' itinerary-chip--hot' : ''}`}>{dest}</span>)}
            </span>
          </div>
        })}
      </section>
      <section aria-label="DFS stack">
        <h4>Stack (top last)</h4>
        <div className="itinerary-stack">
          {step.stack.length === 0 ? <em className="itinerary-empty">empty</em>
            : step.stack.map((airport, index) => (
              <span key={`${index}-${airport}`} className={`itinerary-chip${index === step.stack.length - 1 ? ' itinerary-chip--top' : ''}`}>
                {airport}{index === step.stack.length - 1 ? ' (top)' : ''}
              </span>
            ))}
        </div>
      </section>
    </div>
    <section aria-label="Route">
      <h4>{finished ? 'Itinerary (final)' : 'Route, built from the end'}</h4>
      <div className="itinerary-chips">
        {reversedRoute.length === 0 ? <em className="itinerary-empty">nothing yet</em>
          : reversedRoute.map((airport, index) => (
            <span key={`route-${index}-${airport}`} className={`itinerary-chip itinerary-chip--route${finished ? ' itinerary-chip--final' : ''}`}>{airport}</span>
          ))}
      </div>
    </section>
    <style>{`
      .itinerary-scene{display:flex;flex-direction:column;gap:12px}
      .itinerary-scene h4{margin:0 0 6px;font-size:12px}
      .itinerary-columns{display:flex;gap:16px;flex-wrap:wrap}
      .itinerary-columns > section:first-child{flex:1 1 260px;min-width:0}
      .itinerary-columns > section:last-child{flex:0 0 160px}
      .itinerary-row{display:flex;align-items:center;gap:8px;padding:6px 8px;border:1px solid transparent;border-radius:6px;flex-wrap:wrap}
      .itinerary-row--current{border-color:#38bdf8;background:rgba(56,189,248,.08)}
      .itinerary-airport{min-width:44px;font-family:monospace;font-weight:700;color:var(--text)}
      .itinerary-chips,.itinerary-stack{display:flex;flex-wrap:wrap;gap:6px;align-items:center}
      .itinerary-stack{flex-direction:column;align-items:stretch;padding:6px;border:1px solid var(--border);border-radius:6px;min-height:48px}
      .itinerary-chip{display:inline-flex;align-items:center;padding:4px 9px;border-radius:6px;border:1px solid var(--border);background:var(--surface2);color:var(--text);font-family:monospace;font-size:13px;font-weight:600}
      .itinerary-chip--hot{border-color:#22c55e;background:rgba(34,197,94,.15);color:#22c55e}
      .itinerary-chip--top{border-color:#38bdf8;background:rgba(56,189,248,.18);color:#38bdf8}
      .itinerary-chip--route{border-color:#38bdf8;background:rgba(56,189,248,.1)}
      .itinerary-chip--final{border-color:#22c55e;background:rgba(34,197,94,.12);color:#22c55e}
      .itinerary-empty{color:var(--text-muted);font-size:12px}
    `}</style>
  </div>
}
