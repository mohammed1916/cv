// Scenes for the guided story. Every picture is drawn from the frames of the same run the walkthrough uses.

// Each scene owns one group of trace phases from algorithm.js. Scenes with no matching frame in a run say so.
export const SCENES = [
  { id: 'count', title: 'Count the letters', phases: ['init', 'ready'] },
  { id: 'impossible', title: 'Check the spacing budget', phases: ['impossible'] },
  { id: 'place', title: 'Place the most frequent letter', phases: ['placement'] },
  { id: 'cooldown', title: 'Hold a letter during its cooldown', phases: ['cooldown_set', 'cooldown_ready'] },
  { id: 'finish', title: 'Stuck or finished', phases: ['fill_gap', 'done'] },
]

const SCENE_LEAD = {
  count: 'Each letter is counted once. Its count decides how early it must be placed.',
  impossible: 'The most frequent letter sets the minimum length. If that length is too big, the answer is "".',
  place: 'Each loop places one letter at the end of the result, always the most frequent one that is available.',
  cooldown: 'A placed letter with copies left waits k positions. Its ready index is the position where it may return.',
  finish: 'The loop ends either with every copy placed, or with a gap where nothing can go.',
}

const LETTER_STYLE = {
  cell: { minWidth: 28, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6, border: '1px solid var(--border)', display: 'inline-flex', flexDirection: 'column', alignItems: 'center' },
  filled: { background: 'var(--surface)', color: 'var(--text)' },
  newest: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
  empty: { background: 'transparent', color: 'var(--muted, #888)' },
  ready: { background: 'var(--primary)', color: 'var(--on-primary, #fff)' },
  wait: { background: 'var(--surface)', color: 'var(--text)', opacity: 0.7 },
}

// Remaining copies of one letter in a frame: available or waiting copies, otherwise zero.
function remainingOf(frame, ch) {
  return frame.available.find(item => item.ch === ch)?.count
    ?? frame.waiting.find(item => item.ch === ch)?.count
    ?? 0
}

// Budget needed for the most frequent letter, computed from the frame's own counts.
function budgetOf(frame) {
  const maxCount = Math.max(...frame.freq.map(entry => entry.count))
  const needed = (maxCount - 1) * frame.k + 1
  const length = frame.freq.reduce((total, entry) => total + entry.count, 0)
  return { maxCount, needed, length }
}

// Chooses the frames a scene shows. The check scene falls back to the first frame when the run passes the check.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const definition = SCENES.find(item => item.id === scene.id)
  if (!definition) return []
  const frames = run.frames.filter(frame => definition.phases.includes(frame.phase))

  if (scene.id === 'impossible' && frames.length === 0) {
    const base = run.frames.find(frame => frame.freq?.length)
    if (!base) return []
    const { maxCount, needed, length } = budgetOf(base)
    return [{
      title: scene.title,
      narration: `${SCENE_LEAD.impossible} The most frequent letter appears ${maxCount} times, so it needs ${needed} slots, and s has ${length}. ${needed <= length ? 'The check passes, so the loop runs.' : ''}`.trim(),
      frame: base,
    }]
  }

  return frames.map(frame => ({ title: scene.title, narration: `${SCENE_LEAD[scene.id]} ${frame.why}`, frame }))
}

// Draws the frequency bars: each letter shows how many copies are still left.
function FrequencyBars({ frame }) {
  const maxCount = Math.max(1, ...frame.freq.map(entry => entry.count))
  return <div aria-label="Letter counts">
    {frame.freq.map(entry => {
      const remaining = remainingOf(frame, entry.ch)
      return <div key={entry.ch} style={{ display: 'flex', alignItems: 'center', gap: 8, margin: '2px 0', fontFamily: 'monospace' }}>
        <span style={{ width: 16 }}>{entry.ch}</span>
        <div style={{ flex: 1, maxWidth: 200, height: 10, background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 4 }}>
          <div style={{ width: `${(remaining / maxCount) * 100}%`, height: '100%', background: 'var(--primary)', borderRadius: 4 }} />
        </div>
        <span>{remaining}/{entry.count}</span>
      </div>
    })}
  </div>
}

// The result so far, one cell per input position. The newest placement is highlighted.
function ResultCells({ frame, length }) {
  const cells = Array.from({ length }, (_, index) => index)
  return <div aria-label="Result so far" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0' }}>
    {cells.map(index => {
      const ch = frame.result[index]
      const isNewest = frame.phase === 'placement' && index === frame.result.length - 1
      const style = ch === undefined ? LETTER_STYLE.empty : isNewest ? LETTER_STYLE.newest : LETTER_STYLE.filled
      return <span key={index} style={{ ...LETTER_STYLE.cell, ...style }}>{ch ?? '·'}</span>
    })}
  </div>
}

// Available letters and letters in cooldown, with the index where each waiting letter may return.
function Queues({ frame }) {
  return <div>
    <p>Available: {frame.available.length === 0 ? 'none' : frame.available.map(item => <span key={item.ch} style={{ ...LETTER_STYLE.cell, ...LETTER_STYLE.ready, marginRight: 4 }}>{item.ch}×{item.count}</span>)}</p>
    <p>Cooling down: {frame.waiting.length === 0 ? 'none' : frame.waiting.map(item => <span key={`${item.ch}-${item.readyAt}`} style={{ ...LETTER_STYLE.cell, ...LETTER_STYLE.wait, marginRight: 4 }}>{item.ch}×{item.count} ready at {item.readyAt}</span>)}</p>
  </div>
}

function StepCard({ step, length, scene }) {
  const { frame } = step
  return <article aria-label={step.title} style={{ margin: '8px 0', padding: 8, border: '1px solid var(--border)', borderRadius: 8 }}>
    <p>{step.narration}</p>
    {frame.freq && <FrequencyBars frame={frame} />}
    {frame.result !== undefined && scene.id !== 'impossible' && <ResultCells frame={frame} length={length} />}
    {frame.available && scene.id !== 'impossible' && <Queues frame={frame} />}
    {frame.compare && <p><small>{frame.compare.left.label} {frame.compare.left.value} {frame.compare.op} {frame.compare.right.label} {frame.compare.right.value}: {frame.compare.verdict}</small></p>}
  </article>
}

export default function LearningScenes({ scene, run }) {
  const steps = getLearningSteps({ scene, run })
  const length = run.input.s.length
  if (steps.length === 0) return <p>This step does not run for the current input.</p>
  return <>
    <p>{SCENE_LEAD[scene.id]}</p>
    {steps.map((step, index) => <StepCard key={index} step={step} length={length} scene={scene} />)}
    {scene.id === 'finish' && run.result === '' && <p>The returned answer is the empty string.</p>}
  </>
}
