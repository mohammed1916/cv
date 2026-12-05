import { EDGE_CASES, edgeRun, getLearningSteps } from './learningSteps.js'

export { getLearningSteps }

const VOWELS = 'aeiou'
const MAX_ROWS = 12
const isVowel = ch => VOWELS.includes(ch)
const inWindow = (i, start, k) => start !== null && start !== undefined && i >= start && i < start + k

// Visual states for one letter tile. Each scene picks one tone per position.
const TONES = {
  hot: { background: 'var(--primary)', color: 'var(--on-primary, #fff)' },
  shared: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', opacity: 0.7 },
  window: { outline: '2px solid var(--primary)' },
  entering: { outline: '3px solid var(--primary)', fontWeight: 700 },
  leaving: { opacity: 0.4, textDecoration: 'line-through' },
  best: { outline: '2px dashed var(--primary)', fontWeight: 700 },
}

function tileStyle(tone, vowel) {
  return {
    minWidth: 28, textAlign: 'center', fontFamily: 'monospace', padding: '3px 5px', borderRadius: 6,
    border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)',
    fontWeight: vowel ? 700 : 400, ...TONES[tone],
  }
}

// The text as a row of letter tiles. Vowels are bold, and each tile shows its index or a footer value.
function Cells({ text, toneAt = () => null, footer, label }) {
  return <div aria-label={label} style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0' }}>
    {[...text].map((ch, i) => <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
      <span style={tileStyle(toneAt(i), isVowel(ch))}>{ch}</span>
      <small style={{ opacity: 0.7 }}>{footer ? footer(i) : i}</small>
    </div>)}
  </div>
}

// One row per window start, with its letters highlighted and its count from the run.
function WindowRows({ text, k, counts, bestStart }) {
  const shown = counts.slice(0, MAX_ROWS)
  return <div aria-label={`Every window of length ${k}`} style={{ margin: '8px 0' }}>
    {shown.map((count, s) => <div key={s} style={{ display: 'flex', alignItems: 'center', gap: 8, margin: '3px 0' }}>
      <span style={{ fontFamily: 'monospace', minWidth: 120 }}>start {s}, count {count ?? '-'}{s === bestStart ? ' (best)' : ''}</span>
      <span style={{ fontFamily: 'monospace' }}>{[...text].map((ch, i) => {
        const on = inWindow(i, s, k)
        return <span key={i} style={{ padding: '0 2px', fontWeight: isVowel(ch) ? 700 : 400, background: on ? 'var(--primary)' : 'transparent', color: on ? 'var(--on-primary, #fff)' : 'var(--text)' }}>{ch}</span>
      })}</span>
    </div>)}
    {counts.length > MAX_ROWS ? <small>Showing the first {MAX_ROWS} of {counts.length} windows.</small> : null}
  </div>
}

// One column per window start. The current start is filled and the best start is dashed.
function CountBars({ counts, current, bestStart }) {
  const top = Math.max(1, ...counts)
  return <div aria-label="Vowel count for each window start" style={{ display: 'flex', alignItems: 'flex-end', gap: 4, height: 110, margin: '8px 0' }}>
    {counts.map((count, s) => <div key={s} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-end', height: '100%' }}>
      <small>{count}</small>
      <span style={{
        width: 16, height: Math.round(60 * (count ?? 0) / top), border: '1px solid var(--border)',
        background: s === current ? 'var(--primary)' : 'var(--surface)',
        outline: s === bestStart ? '2px dashed var(--primary)' : 'none',
      }} />
      <small style={{ opacity: 0.7 }}>{s}</small>
    </div>)}
  </div>
}

// The count after each frame so far. Start indices are filled in from the frames that carry them.
function windowCounts(frames) {
  const counts = []
  for (const frame of frames) {
    const { start, count } = frame.snapshot
    if (start !== null && start !== undefined) counts[start] = count
  }
  return counts
}

// Scenes that follow one implementation frame, drawn from that frame's snapshot.
function StepVisual({ id, step, run }) {
  const { text, k } = run.input
  const snap = step.snapshot
  if (id === 'complete') return <>
    <Cells label="Text with the best window" text={text} toneAt={i => inWindow(i, snap.bestStart, k) ? 'best' : null} />
    <p>The best count is {snap.best}, from the window starting at {snap.bestStart}.</p>
  </>
  const at = run.frames.indexOf(step)
  const counts = windowCounts(at < 0 ? run.frames : run.frames.slice(0, at + 1))
  const toneAt = i => {
    if (i === snap.entering) return 'entering'
    if (i === snap.leaving) return 'leaving'
    return inWindow(i, snap.start, k) ? 'window' : null
  }
  return <>
    <Cells label="Text with the current window" text={text} toneAt={toneAt} />
    {snap.entering !== null && snap.entering !== undefined ? <p>Entering {text[snap.entering]} at {snap.entering}, leaving {text[snap.leaving]} at {snap.leaving}.</p> : null}
    <p>Window count {snap.count ?? '-'}, best {snap.best}.</p>
    <CountBars counts={counts} current={snap.start} bestStart={snap.bestStart} />
  </>
}

// Scenes that are not tied to one frame. Each draws the concept on the run's own text and windows.
function SceneVisual({ id, run }) {
  const { text, k } = run.input
  const frames = run.frames
  const bestStart = frames.at(-1).snapshot.bestStart
  const counts = windowCounts(frames)
  switch (id) {
    case 'input-output': return <>
      <Cells label="Input text with vowels in bold" text={text} />
      <p>The window length is k = {k}.</p>
    </>
    case 'expected-answer': return <WindowRows text={text} k={k} counts={counts} bestStart={bestStart} />
    case 'overlap-reuse': {
      if (text.length <= k) return <p>This input has one window, so there is no overlap to reuse.</p>
      return <>
        <p>Window at start 0:</p>
        <Cells label="Window at start 0" text={text} toneAt={i => i === 0 ? 'leaving' : i < k ? 'shared' : null} />
        <p>Window at start 1:</p>
        <Cells label="Window at start 1" text={text} toneAt={i => i === k ? 'entering' : (i >= 1 && i < k) ? 'shared' : null} />
        <p>The shared letters are shaded, and only the outlined letter is new.</p>
      </>
    }
    case 'change-only': {
      const slide = frames.find(frame => frame.phase === 'update')
      if (!slide) return <p>This input has no slide, because the window covers the whole text.</p>
      const snap = slide.snapshot
      return <>
        <Cells label="Window after one slide" text={text} toneAt={i => i === snap.entering ? 'entering' : i === snap.leaving ? 'leaving' : inWindow(i, snap.start, k) ? 'window' : null} />
        <p>Entering {text[snap.entering]} at {snap.entering}, leaving {text[snap.leaving]} at {snap.leaving}. Only these two letters are checked.</p>
      </>
    }
    case 'compare-each-window': return <>
      <WindowRows text={text} k={k} counts={counts} bestStart={bestStart} />
      <p>The best so far is {run.result}, from the window starting at {bestStart}.</p>
    </>
    case 'brute-force': return <>
      <WindowRows text={text} k={k} counts={counts} bestStart={bestStart} />
      <p>Each row is counted from zero, so every window looks at all {k} of its letters again.</p>
    </>
    case 'prefix-sums': {
      const prefix = [0]
      for (const ch of text) prefix.push(prefix[prefix.length - 1] + (isVowel(ch) ? 1 : 0))
      const start = bestStart
      const end = bestStart + k
      return <>
        <Cells label="Letters with prefix counts" text={text} toneAt={i => inWindow(i, bestStart, k) ? 'window' : null} footer={i => prefix[i + 1]} />
        <p>Each small number counts the vowels up to and including that letter.</p>
        <p>The best window count is prefix at {end} minus prefix at {start}, which is {prefix[end] - prefix[start]}.</p>
      </>
    }
    case 'vowel-positions': {
      const positions = [...text].flatMap((ch, i) => isVowel(ch) ? [i] : [])
      const inside = positions.filter(p => inWindow(p, bestStart, k)).length
      return <>
        <Cells label="Text with vowel positions" text={text} toneAt={i => isVowel(text[i]) ? 'hot' : inWindow(i, bestStart, k) ? 'window' : null} />
        <p>Vowel positions: {positions.length ? positions.join(', ') : 'none'}.</p>
        <p>The best window holds {inside} of these positions, which binary search finds without scanning every letter.</p>
      </>
    }
    case 'chosen-window': return <>
      <CountBars counts={counts} current={bestStart} bestStart={bestStart} />
      <p>Each column is the count of one window. Every step changes the count by one letter in and one letter out, so a single scan produces all columns.</p>
    </>
    default: return null
  }
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id
  const edge = EDGE_CASES[id]
  if (edge) {
    const trace = edgeRun(id)
    const best = trace.frames.at(-1).snapshot
    return <>
      <p>{beat?.narration}</p>
      <Cells label="Example text" text={edge.input.text} toneAt={i => inWindow(i, best.bestStart, edge.input.k) ? 'best' : null} />
      <p role="status">Answer for this example: {trace.result}.</p>
    </>
  }
  if (!run) return <p>{beat?.narration}</p>
  return <>
    <p>{beat?.narration}</p>
    {beat?.step ? <StepVisual id={id} step={beat.step} run={run} /> : <SceneVisual id={id} run={run} />}
  </>
}
