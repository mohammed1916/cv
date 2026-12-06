// Guided-story scenes for Integer to Roman. Every picture is drawn from the frames of the same trace the walkthrough steps through.
import { VALUE_SYMBOL_PAIRS } from './algorithm.js'

// One scene per pseudocode line. Each scene shows the frames of one phase, so the picture matches the code line being read.
export const SCENES = [
  { id: 'setup', title: 'Start with an empty result', phase: 'init', line: 4 },
  { id: 'pairs', title: 'Try the largest pair first', phase: 'select', line: 5 },
  { id: 'test', title: 'Test whether the pair fits', phase: 'test', line: 6 },
  { id: 'append', title: 'Append the symbol', phase: 'append', line: 7 },
  { id: 'subtract', title: 'Subtract the value', phase: 'subtract', line: 8 },
  { id: 'done', title: 'Return the numeral', phase: 'done', line: 9 },
]

// Narration for each frame of a scene. The sentence comes from the frame itself, so it cannot drift from the run.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  return run.frames
    .filter(frame => frame.phase === scene.phase)
    .map(frame => ({ title: scene.title, narration: frame.why, frame }))
}

const chip = (active, extra = {}) => ({
  fontFamily: 'monospace', padding: '3px 8px', borderRadius: 6, border: '1px solid var(--border)',
  background: active ? 'var(--primary)' : 'var(--surface)',
  color: active ? 'var(--on-primary, #fff)' : 'var(--text)',
  fontWeight: active ? 700 : 400, ...extra,
})

// Bar whose length is a share of the input, so the remaining number and the pair value can be compared by eye.
function Bar({ label, value, max, active }) {
  const width = Math.max(2, Math.round((value / max) * 100))
  return <div aria-label={`${label} ${value}`} style={{ margin: '4px 0' }}>
    <span style={{ fontFamily: 'monospace', display: 'inline-block', minWidth: 130 }}>{label}: {value}</span>
    <span style={{ display: 'inline-block', width: '60%', height: 10, background: 'var(--surface)', border: '1px solid var(--border)', verticalAlign: 'middle' }}>
      <span style={{ display: 'block', height: '100%', width: `${width}%`, background: active ? 'var(--primary)' : 'var(--text)', opacity: 0.8 }} />
    </span>
  </div>
}

// The ordered table of pairs. The pair under consideration is highlighted.
function PairTable({ activeValue, doneUpTo }) {
  return <div aria-label="Ordered value to symbol pairs" style={{ display: 'flex', flexWrap: 'wrap', gap: 4, margin: '8px 0' }}>
    {VALUE_SYMBOL_PAIRS.map((pair, index) => (
      <span key={pair.value} style={chip(pair.value === activeValue, { opacity: doneUpTo != null && index < doneUpTo ? 0.5 : 1 })}>
        {pair.value} → {pair.symbol}
      </span>
    ))}
  </div>
}

// The output so far. Symbols appended by the most recent step are highlighted.
function Output({ terms, highlightLast }) {
  if (!terms.length) return <p><em>output is still empty</em></p>
  return <div aria-label="Output so far" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0' }}>
    {terms.map((term, index) => (
      <span key={index} style={chip(highlightLast && index === terms.length - 1)}>{term.label}</span>
    ))}
  </div>
}

function FrameVisual({ frame, run, scene }) {
  const { remainingNum, currentVal, currentSymbol, terms, result } = frame
  const max = run.input

  if (scene.id === 'setup') return <>
    <p>Result is <output>{result === '' ? 'empty' : result}</output>. The number to write is <output>{remainingNum}</output>.</p>
    <Bar label="Remaining" value={remainingNum} max={max} active />
  </>

  if (scene.id === 'pairs') return <>
    <p>Pair <output>{currentVal} → {currentSymbol}</output> is next. Larger pairs are tried first.</p>
    <PairTable activeValue={currentVal} doneUpTo={frame.currentIdx} />
    <Bar label="Remaining" value={remainingNum} max={max} active />
  </>

  if (scene.id === 'test') return <>
    <p>{frame.compare ? frame.compare.verdict : frame.explanation}</p>
    <Bar label="Remaining" value={remainingNum} max={max} active />
    <Bar label={`Pair ${currentSymbol}`} value={currentVal} max={max} />
    <Output terms={terms} />
  </>

  if (scene.id === 'append') return <>
    <p>Append <output>{currentSymbol}</output>. The output is now <output>{result}</output>.</p>
    <Output terms={terms} highlightLast />
    <Bar label="Remaining" value={remainingNum} max={max} active />
  </>

  if (scene.id === 'subtract') {
    const before = remainingNum + currentVal
    return <>
      <p>{before} − {currentVal} = <output>{remainingNum}</output>. The value is written, so only the rest is left.</p>
      <Bar label="Before" value={before} max={max} />
      <Bar label="After" value={remainingNum} max={max} active />
      <Output terms={terms} />
    </>
  }

  // done
  const sum = terms.reduce((total, term) => total + term.value, 0)
  return <>
    <p>Output <output>{result}</output> is returned. Its symbols add up to <output>{sum}</output>, which is the input {max}.</p>
    <Output terms={terms} />
  </>
}

export default function LearningScenes({ scene, run }) {
  const frames = getLearningSteps({ scene, run })
  if (!frames.length) return <p>This step does not run for the current input.</p>
  return <ol>{frames.map((item, index) => <li key={index}>
    <FrameVisual frame={item.frame} run={run} scene={scene} />
  </li>)}</ol>
}
