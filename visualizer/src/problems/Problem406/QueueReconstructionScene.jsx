import { Fragment } from 'react'

// Unique scene for Queue Reconstruction: the sorted pool of people still waiting,
// the queue being built, and the insertion slot for the person being placed.
// It reads only run and step.
export default function QueueReconstructionScene({ run, step }) {
  const pool = step.order.slice(Math.max(0, step.index + 1))
  const placed = step.queue
  const person = step.person
  const slot = step.insertAt

  return <div className="queue-scene">
    <section aria-label="Waiting people">
      <h4>Waiting, tallest first ({pool.length} left)</h4>
      <div className="queue-row">
        {pool.length === 0 ? <span className="queue-empty">nobody waiting</span>
          : pool.map(([h, k], i) => <span key={`w-${i}-${h}-${k}`} className="queue-card queue-card--waiting">h {h}, k {k}</span>)}
      </div>
    </section>

    <section aria-label="Queue under construction">
      <h4>Queue so far ({placed.length} placed)</h4>
      <div className="queue-row">
        {placed.length === 0 ? <span className="queue-empty">empty queue</span>
          : placed.map(([h, k], i) => {
            const isNew = person && step.phase === 'insert' && i === slot
            return <Fragment key={`p-${i}-${h}-${k}`}>
              {slot === i && step.phase === 'pick' && <span className="queue-slot" aria-label={`insert at ${slot}`}>slot {slot}</span>}
              <span className={`queue-card${isNew ? ' queue-card--new' : ''}`}>
                <small>#{i}</small> h {h}, k {k}
              </span>
            </Fragment>
          })}
        {person && slot === placed.length && <span className="queue-slot">slot {slot}</span>}
      </div>
    </section>

    <section aria-label="Current person">
      <h4>Current person</h4>
      <p className="queue-line">
        {person ? <>Height <strong>{person[0]}</strong>, so <strong>{person[1]}</strong> taller-or-equal people must stand in front. Insert at index {person[1]}.</>
          : 'No current person.'}
      </p>
      <p className="queue-line queue-message">{step.message}</p>
    </section>

    <style>{`
      .queue-scene{display:flex;flex-direction:column;gap:12px;font-size:13px}
      .queue-scene h4{margin:0 0 6px;font-size:12px}
      .queue-row{display:flex;gap:6px;flex-wrap:wrap;align-items:center;min-height:40px;padding:6px;border-radius:6px;background:var(--surface)}
      .queue-card{padding:6px 10px;border:1px solid #f59e0b;border-radius:6px;background:#fef3c7;color:#78350f;font-weight:700;white-space:nowrap}
      .queue-card small{color:#92400e;font-weight:600}
      .queue-card--waiting{border-style:dashed;background:var(--surface2);color:var(--text)}
      .queue-card--new{border:2px solid #d97706;background:#fde68a;color:#0f172a;}
      .queue-slot{padding:4px 8px;border:1px dashed #0284c7;border-radius:4px;color:#0c4a6e;background:#e0f2fe;font-weight:700}
      .queue-empty{color:var(--text-muted);font-size:12px}
      .queue-line{margin:0;color:var(--text)}
      .queue-message{margin-top:4px;color:var(--text-muted);font-size:12px}
    `}</style>
  </div>
}
