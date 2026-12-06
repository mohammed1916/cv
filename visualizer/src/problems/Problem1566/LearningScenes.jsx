// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { getLearningSteps } from './learningSteps';

export { getLearningSteps };

const cellStyle = (hot, edge) => ({
  minWidth: 34, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6,
  border: '1px solid var(--border)', fontWeight: hot ? 700 : 400,
  background: hot ? 'var(--primary)' : edge ? 'var(--surface-2, #eef3ff)' : 'var(--surface)',
  color: hot ? 'var(--on-primary, #fff)' : 'var(--text)',
});

// The array as cells. Pointer i and pointer i + m are marked, and the current run window is shaded.
function ArrayCells({ run, index = -1, runLength = 0, m = run.input.m }) {
  const arr = run.input.arr;
  const lo = runLength > 0 ? index - runLength + 1 : -1;
  const hi = runLength > 0 ? index + m : -1;
  return <div aria-label="Array" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0' }}>
    {arr.map((value, p) => {
      const hot = p === index || p === index + m;
      const inWindow = index >= 0 && p >= lo && p <= hi;
      return <div key={p} style={{ textAlign: 'center' }}>
        <div style={{ fontSize: 11, minHeight: 14 }}>
          {p === index ? 'i' : ''}{p === index + m ? (p === index ? '+m' : 'i+m') : ''}
        </div>
        <div style={cellStyle(hot, inWindow)}>{value}</div>
        <div style={{ fontSize: 11 }}>{p}</div>
      </div>;
    })}
  </div>
}

// A bar of need cells; the filled part is the current run of matches.
function RunMeter({ run, need, count }) {
  return <div aria-label="Run of matches" style={{ display: 'flex', gap: 3, alignItems: 'center', margin: '6px 0' }}>
    <span>Run</span>
    {Array.from({ length: need }, (_, n) => <span key={n} style={{
      width: 22, height: 14, borderRadius: 4, border: '1px solid var(--border)',
      background: n < count ? 'var(--primary)' : 'var(--surface)',
    }} />)}
    <span>{count} of {need}{need === 0 ? ' (no matches needed)' : ''}</span>
  </div>
}

function FrameView({ step, run, title }) {
  const s = step.snapshot
  const need = s.need
  return <figure style={{ margin: '6px 0' }}>
    {title && <figcaption><strong>{title}</strong></figcaption>}
    <p>{step.message}</p>
    <ArrayCells run={run} index={s.index} runLength={s.run} m={run.input.m} />
    {s.index >= 0 && <p>Comparing arr[{s.index}] = {run.input.arr[s.index]} with arr[{s.index + run.input.m}] = {run.input.arr[s.index + run.input.m]}.</p>}
    <RunMeter run={run} need={need} count={s.run} />
  </figure>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id
  const beats = getLearningSteps({ scene, run })
  const { m, k } = run.input
  const need = (k - 1) * m
  const blockNote = <p>Pattern length m = {m}, repeated k = {k} times, so {need} matches in a row are needed.</p>

  if (id === 'input-output') return <>
    <p>The array, with m and k as given.</p>
    <ArrayCells run={run} />
    {blockNote}
    <p role="status">{run.result ? 'Answer: true.' : 'Answer: false.'}</p>
  </>

  if (id === 'expected-answer') return <>
    <p>{beats[0].narration}</p>
    <p role="status">{run.result ? 'Yes, a block repeats.' : 'No block repeats k times.'}</p>
  </>

  if (id === 'start') return <>
    {beats.map((beat, i) => <p key={i}>{beat.narration}</p>)}
    <RunMeter run={run} need={need} count={0} />
    {blockNote}
  </>

  if (id === 'compare') return <>
    {beats.map((beat, i) => beat.step
      ? <FrameView key={i} step={beat.step} run={run} />
      : <p key={i}>{beat.narration}</p>)}
  </>

  if (id === 'found') return <>
    {beats.map((beat, i) => beat.step
      ? <FrameView key={i} step={beat.step} run={run} />
      : <p key={i}>{beat.narration}</p>)}
  </>

  if (id === 'done') return <>
    {beats.map((beat, i) => <p key={i}>{beat.narration}</p>)}
    <p role="status">Returns {run.result ? 'true' : 'false'}.</p>
  </>

  // Requirement and intuition scenes: show the line-up the scene is about, then its narration.
  return <>
    <p>{beats[0].narration}</p>
    <ArrayCells run={run} />
    {blockNote}
  </>
}
