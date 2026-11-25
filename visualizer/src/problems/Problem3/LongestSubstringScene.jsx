import './LongestSubstringWithoutRepeatingVisualizer.css'

// Unique scene for the sliding window: the characters with the window and both pointers,
// the last-seen map, and the running variables. It reads only run and step, so seeking backward needs no history.
export default function LongestSubstringScene({ run, step }) {
  const s = run.input
  const snap = step.snapshot
  const { left, right, maxLen } = snap
  const inWindow = i => right !== null && left <= right && i >= left && i <= right
  const windowText = right !== null && left <= right ? s.slice(left, right + 1) : ''
  const showWindowLen = right !== null && left <= right && step.phase !== 'done'

  return <div className="lswrc-scene">
    {s.length === 0 && <p className="lswrc-empty">Empty string</p>}
    <div className="lswrc-string-container">
      {[...s].map((ch, i) => {
        const isLeft = left === i && right !== null
        const isRight = right === i
        const isCollision = isRight && snap.collision && step.phase === 'check_collision'
        return <div key={i} className="lswrc-char-wrapper">
          <div className="lswrc-index-label">{i}</div>
          <div className={`lswrc-char-box ${inWindow(i) ? 'in-window' : ''} ${isCollision ? 'collision' : ''} ${isLeft ? 'is-left' : ''} ${isRight ? 'is-right' : ''}`}>
            {ch === ' ' ? '␠' : ch}
          </div>
          <div className="lswrc-pointers">
            {isLeft && <div className="lswrc-pointer left-pointer">L</div>}
            {isRight && <div className="lswrc-pointer right-pointer">R</div>}
          </div>
        </div>
      })}
    </div>

    {showWindowLen && <div className="lswrc-window-highlight">
      Current window length: <span className="highlight-text">{right - left + 1}</span>
      <span className="window-str"> ("{windowText}")</span>
    </div>}

    <div className="lswrc-vars">
      <div className="lswrc-var-row"><span className="lswrc-var-name">left</span><span className="lswrc-var-val">{right === null && step.phase !== 'init' ? '–' : left}</span></div>
      <div className="lswrc-var-row"><span className="lswrc-var-name">right</span><span className="lswrc-var-val">{right ?? '–'}</span></div>
      <div className="lswrc-var-row"><span className="lswrc-var-name">s[right]</span><span className="lswrc-var-val">{snap.currChar ? `'${snap.currChar}'` : '–'}</span></div>
      <div className="lswrc-var-row"><span className="lswrc-var-name">max_len</span><span className="lswrc-var-val highlight">{maxLen}</span></div>
    </div>

    <section aria-label="Last seen positions">
      <h4>char_map</h4>
      {snap.charMap.length === 0 ? <p className="lswrc-empty">Map is empty.</p> : <table className="lswrc-map-table">
        <thead><tr><th>Character</th><th>Index</th></tr></thead>
        <tbody>
          {snap.charMap.map(([ch, idx]) => <tr key={ch} className={`lswrc-map-row ${snap.currChar === ch && step.phase !== 'check_right' ? 'highlight' : ''}`}>
            <td>'{ch === ' ' ? '␠' : ch}'</td><td>{idx}</td>
          </tr>)}
        </tbody>
      </table>}
    </section>
  </div>
}
