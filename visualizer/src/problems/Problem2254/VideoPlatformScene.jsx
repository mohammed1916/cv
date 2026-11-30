// The platform as a table of live videos, the free ids in ascending order, and the watched minutes of the current video.
export default function VideoPlatformScene({ run, step }) {
  if (!run || !step) {
    return <section className="vsp-scene" aria-label="Video platform"><p>Press Play to start the operations.</p></section>
  }
  const { videos, free } = step.state
  const hl = step.highlight
  return (
    <section className="vsp-scene" aria-label="Video platform">
      <table>
        <thead><tr><th>Id</th><th>Content</th><th>Views</th><th>Likes</th><th>Dislikes</th></tr></thead>
        <tbody>
          {videos.map(v => <tr key={v.id} className={step.op && step.op[1] === v.id ? 'vsp-row--active' : ''}>
            <td>{v.id}</td>
            <td className="vsp-content">
              {[...v.content].map((ch, i) => (
                <span key={i} className={hl && hl.id === v.id && i >= hl.start && i <= hl.end ? 'vsp-ch vsp-ch--on' : 'vsp-ch'}>{ch}</span>
              ))}
            </td>
            <td>{v.views}</td><td>{v.likes}</td><td>{v.dislikes}</td>
          </tr>)}
        </tbody>
      </table>
      <p aria-label="Free ids">Free ids: {free.join(', ') || 'none'}</p>
      <output aria-label="Operation result">
        {step.op ? `${step.op.join(' ')} → ${JSON.stringify(step.result)}` : 'Operations complete'}
      </output>
    </section>
  )
}
