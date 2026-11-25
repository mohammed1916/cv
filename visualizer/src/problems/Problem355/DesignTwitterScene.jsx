// Unique scene for Problem 355: the operation queue with the current call highlighted, each
// user's tweet timeline and follow set, and the candidate tweets merged into the feed.
// It reads only the frame it is given.
const chip = { padding: '3px 7px', borderRadius: 4, fontSize: 12, border: '1px solid var(--border)' }

export default function DesignTwitterScene({ run, step }) {
  const users = [...new Set([...Object.keys(step.tweets), ...Object.keys(step.following)])].map(Number).sort((a, b) => a - b)
  return <div className="dt-scene" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
    <section aria-label="Operations">
      <h4 style={{ margin: '0 0 6px', fontSize: 12 }}>Operations (current highlighted)</h4>
      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
        {step.ops.map((op, index) => <span key={`op-${index}`} style={{ ...chip, background: index === step.opIndex ? '#fef08a' : 'var(--surface)', fontWeight: index === step.opIndex ? 700 : 400 }}>{op}</span>)}
      </div>
      <div style={{ fontSize: 12, marginTop: 6 }}>clock = {step.clock}</div>
    </section>
    <section aria-label="Users">
      <h4 style={{ margin: '0 0 6px', fontSize: 12 }}>Users: tweets as (time, tweetId) and follows</h4>
      {users.length === 0 ? <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>no users yet</span>
        : users.map(user => <div key={`u-${user}`} style={{ display: 'grid', gridTemplateColumns: '64px 1fr 1fr', gap: 8, fontSize: 12, marginBottom: 4 }}>
          <strong>user {user}</strong>
          <span>{(step.tweets[user] ?? []).map(([time, id]) => `(${time}, ${id})`).join(' ') || 'no tweets'}</span>
          <span>follows: {(step.following[user] ?? []).join(', ') || 'nobody'}</span>
        </div>)}
    </section>
    <section aria-label="Feed">
      <h4 style={{ margin: '0 0 6px', fontSize: 12 }}>{step.phase === 'gather' ? `Candidates (${step.candidates.length}, unsorted)` : 'News feed (newest first, up to 10)'}</h4>
      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', minHeight: 36 }}>
        {step.phase === 'gather' ? step.candidates.map(c => <span key={`c-${c.author}-${c.time}`} style={{ ...chip, background: '#e0f2fe' }}>{c.id} (t{c.time}, user {c.author})</span>)
          : step.feed === null || step.feed === undefined ? <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>no feed requested yet</span>
          : step.feed.length === 0 ? <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>empty feed</span>
          : step.feed.map((id, index) => <span key={`f-${index}`} style={{ ...chip, background: '#dcfce7', borderColor: '#22c55e', color: '#15803d', fontWeight: 700 }}>{id}</span>)}
      </div>
    </section>
  </div>
}
