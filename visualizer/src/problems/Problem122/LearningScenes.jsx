// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.

const SCENE_TEXT = {
  'input-output': 'The input is a list of daily prices. The output is the largest total profit from any number of buy and sell trades, where you can hold at most one share at a time.',
  'impl-start': 'Start with profit equal to 0, because no day has been compared yet. Every rise found later will be added to this running total.',
  'impl-compare': 'For each pair of neighbouring days, compare the later price with the earlier one. A rise means the later price is higher.',
  'impl-capture': 'When the later price is higher, buy on the earlier day and sell on the later day. The rise is added to the profit.',
  'impl-done': 'Every neighbouring pair has been checked, so the accumulated profit is the answer.',
}

const IMPLEMENTATION_PHASE = {
  'impl-start': 'init',
  'impl-compare': 'compare',
  'impl-capture': 'update',
  'impl-done': 'done',
}

// Frames for one scene. Uses the frames of the run passed in, so the picture matches the walkthrough.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const text = SCENE_TEXT[scene.id]
  if (!text) return []
  const phase = IMPLEMENTATION_PHASE[scene.id]
  if (!phase) return [{ title: scene.title, narration: text }]
  return run.frames
    .filter(frame => frame.phase === phase)
    .map(frame => ({ title: scene.title, narration: `${text} ${frame.message}`, frame }))
}

// Bars show each day's price. The two compared days are highlighted, and rises are shaded.
function PriceBars({ prices, prevDay = null, currentDay = null, rising = false }) {
  const max = Math.max(1, ...prices)
  return <div aria-label="Daily prices" style={{ display: 'flex', alignItems: 'flex-end', gap: 6, height: 120, margin: '8px 0' }}>
    {prices.map((price, day) => {
      const hot = day === prevDay || day === currentDay
      const background = hot ? (rising ? 'var(--primary)' : 'var(--text)') : 'var(--surface)'
      return <div key={day} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-end', height: '100%' }}>
        <small style={{ fontFamily: 'monospace' }}>${price}</small>
        <div style={{ width: 28, height: `${Math.max(4, (price / max) * 80)}px`, background, border: '1px solid var(--border)', borderRadius: 4 }} />
        <small style={{ fontFamily: 'monospace' }}>d{day}</small>
      </div>
    })}
  </div>
}

// Running total of captured profit, shown as a number with a bar.
function ProfitMeter({ profit, max }) {
  return <p aria-label="Running profit">
    Running profit: <output>${profit}</output>
    <span style={{ display: 'block', height: 10, width: '100%', maxWidth: 240, background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 4, marginTop: 4 }}>
      <span style={{ display: 'block', height: '100%', width: `${max ? Math.min(100, (profit / max) * 100) : 0}%`, background: 'var(--primary)', borderRadius: 4 }} />
    </span>
  </p>
}

// The picture for a scene uses the frame of the current beat when there is one, else the run's first matching frame.
function frameFor(run, beat, phase) {
  if (beat?.frame) return beat.frame
  return run.frames.find(frame => frame.phase === phase) ?? null
}

export default function LearningScenes({ scene, run, beat }) {
  const id = scene.id
  const prices = run?.input?.prices ?? []
  const text = SCENE_TEXT[id]

  if (id === 'input-output') return <>
    <p>{text}</p>
    <PriceBars prices={prices} />
    <p>Expected answer for this input: <output>${run.totalProfit}</output></p>
  </>

  if (id === 'impl-start') return <>
    <p>{text}</p>
    <ProfitMeter profit={0} max={run.totalProfit} />
  </>

  if (id === 'impl-compare') {
    const frame = frameFor(run, beat, 'compare')
    if (!frame) return <p>{text}</p>
    return <>
      <p>{text}</p>
      <PriceBars prices={prices} prevDay={frame.prevDay} currentDay={frame.currentDay} rising={frame.isUpward} />
      <p>{frame.isUpward
        ? `Day ${frame.currentDay} is higher than day ${frame.prevDay} by $${frame.diff}, so the rise is captured.`
        : `Day ${frame.currentDay} is not higher than day ${frame.prevDay}, so nothing is captured here.`}</p>
    </>
  }

  if (id === 'impl-capture') {
    const frame = frameFor(run, beat, 'update')
    if (!frame) return <p>{text}</p>
    return <>
      <p>{text}</p>
      <PriceBars prices={prices} prevDay={frame.prevDay} currentDay={frame.currentDay} rising />
      <p>Buy on day {frame.prevDay} at ${frame.prevPrice}, sell on day {frame.currentDay} at ${frame.currentPrice}.</p>
      <ProfitMeter profit={frame.profit} max={run.totalProfit} />
    </>
  }

  if (id === 'impl-done') return <>
    <p>{text}</p>
    <PriceBars prices={prices} />
    <ProfitMeter profit={run.totalProfit} max={run.totalProfit} />
  </>

  return <p>{text ?? scene.title}</p>
}
