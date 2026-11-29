// Unique scene for Problem 253: one lane per room, each showing the meeting it currently holds
// on a shared time axis, with the room chosen for the current meeting marked. It reads only the frame.
export default function MeetingRoomsIIScene({ run, step }) {
  const maxEnd = Math.max(1, ...run.input.map(([, end]) => end))
  const pct = time => `${(time / maxEnd) * 100}%`
  return <div className="mr2-scene">
    <section aria-label="Rooms">
      <h4>Rooms in use ({step.rooms.length})</h4>
      {step.rooms.length === 0 ? <p className="mr2-muted">No rooms open yet.</p> : step.rooms.map(room => (
        <div key={room.id} className={`mr2-room${room.id === step.assignedId ? ' mr2-room--assigned' : ''}`}>
          <span className="mr2-name">Room {room.id}</span>
          <div className="mr2-track">
            <div className="mr2-bar" style={{ left: pct(room.meeting[0]), width: `${((room.meeting[1] - room.meeting[0]) / maxEnd) * 100}%` }} />
          </div>
          <span className="mr2-end">ends {room.end}</span>
        </div>
      ))}
      <div className="mr2-axis"><span>0</span><span>{maxEnd}</span></div>
    </section>
    <p className="mr2-status">Current meeting: <strong>{step.meeting ? `${step.meeting[0]}–${step.meeting[1]}` : 'none'}</strong></p>
    <p className="mr2-legend">Amber outline: the room the current meeting was given. A room whose meeting has ended by the next start is reused, not reopened.</p>
    <style>{`
      .mr2-scene{display:flex;flex-direction:column;gap:10px}
      .mr2-scene h4{margin:0 0 6px;font-size:12px}
      .mr2-muted,.mr2-legend{color:var(--text-muted);font-size:12px;margin:0}
      .mr2-room{display:flex;gap:8px;align-items:center;padding:4px 6px;border-radius:6px;border:1px solid var(--border);margin-bottom:4px}
      .mr2-room--assigned{border:2px solid #f59e0b;background:#fffbeb;color:#0f172a;}
      .mr2-name{width:64px;font-size:12px;font-weight:700}
      .mr2-end{width:64px;font-size:11px;font-family:monospace;color:var(--text-muted)}
      .mr2-track{position:relative;flex:1;height:16px;background:#f3f4f6;border-radius:4px;color:#0f172a;}
      .mr2-bar{position:absolute;top:0;bottom:0;background:#8b5cf6;border-radius:4px;min-width:4px}
      .mr2-axis{display:flex;justify-content:space-between;font-size:11px;color:var(--text-muted);margin-left:72px;margin-right:72px}
      .mr2-status{margin:0;font-size:13px}
    `}</style>
  </div>
}
