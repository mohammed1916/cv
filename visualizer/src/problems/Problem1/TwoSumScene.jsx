import './TwoSumVisualizer.css'

// Unique scene for Two Sum: the array with its index pointer, the complement formula, and the hash map.
// It reads only run and step, so seeking backward needs no history.
export default function TwoSumScene({ run, step }) {
  const nums = run.input.nums
  const target = run.input.target
  const snap = step.snapshot
  const activeIndex = snap.current
  const matchIndex = step.phase === 'found' ? snap.pair[0] : null
  const storedIndexes = new Set(snap.seen.map(entry => entry.index))
  const need = snap.need
  const showFormula = activeIndex !== null && need !== null

  return <div className="twosum-scene">
    <div className="twosum-array-container">
      {nums.map((num, idx) => {
        const isActive = activeIndex === idx
        const isMatch = step.phase === 'found' && (matchIndex === idx || activeIndex === idx)
        const isStored = storedIndexes.has(idx) && !isActive && !isMatch
        return <div key={idx} className="twosum-cell-wrapper">
          <span className="twosum-index">{idx}</span>
          <div className={`twosum-cell ${isActive ? 'active' : ''} ${isMatch ? 'match' : ''} ${isStored ? 'stored' : ''}`}>{num}</div>
          <div className="twosum-ptr-container">
            {isActive && <div className="twosum-ptr">i</div>}
            {isMatch && matchIndex === idx && <div className="twosum-ptr match">match</div>}
          </div>
        </div>
      })}
    </div>

    {showFormula && <div className="twosum-formula-box">
      <div className="twosum-formula">
        <span className="var">target</span><span className="op">-</span><span className="var">nums[i]</span><span className="op">=</span><span className="var diff">complement</span>
      </div>
      <div className="twosum-formula vals">
        <span className="val">{target}</span><span className="op">-</span><span className="val">{nums[activeIndex]}</span><span className="op">=</span>
        <span className={`val diff visible ${step.phase === 'found' ? 'match' : ''}`}>{need}</span>
      </div>
    </div>}

    <section className="twosum-map-container" aria-label="Hash map of earlier values">
      <div className="twosum-map-headers"><span>Key (Value)</span><span>Val (Index)</span></div>
      {snap.seen.map(({ value, index }) => {
        const isChecking = need !== null && value === need
        const isMatch = step.phase === 'found' && value === need
        return <div key={`${value}-${index}`} className={`twosum-map-row ${isChecking ? 'checking' : ''} ${isMatch ? 'match' : ''}`}>
          <span className="twosum-map-key">{value}</span><span className="twosum-map-arrow">→</span><span className="twosum-map-val">{index}</span>
        </div>
      })}
      {snap.seen.length === 0 && <div className="twosum-empty-map">Map is empty</div>}
    </section>

    <p className={`twosum-status ${step.phase === 'found' ? 'success' : step.phase === 'done' ? 'fail' : ''}`}>{step.message}</p>
  </div>
}
