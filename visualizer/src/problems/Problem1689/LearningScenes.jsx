// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { getLearningSteps } from './learningSteps'

export { getLearningSteps }

const LAYER_SCENES = new Set(['sum-rule', 'layer-build', 'why-max', 'done'])
const SCAN_SCENES = new Set(['start', 'scan', 'raise', 'lower-bound'])

const cellStyle = (on, emphasis) => ({
  width: 30, height: 30, boxSizing: 'border-box', display: 'grid', placeItems: 'center', fontFamily: 'monospace', borderRadius: 6,
  border: `${emphasis ? 2 : 1}px solid ${emphasis ? 'var(--primary)' : 'var(--border)'}`,
  background: on ? 'var(--primary)' : 'var(--surface)',
  color: on ? 'var(--on-primary, #fff)' : 'var(--text)',
  fontWeight: emphasis ? 700 : 400,
});

// The digits of n. The digit under the pointer is outlined; digits equal to the best so far are filled.
function DigitCells({ digits, index = -1, best = null }) {
  return <div aria-label="Digits" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0', alignItems: 'flex-end' }}>
    {digits.split('').map((ch, i) => <div key={i} style={{ display: 'grid', justifyItems: 'center', gap: 2 }}>
      <span style={{ ...cellStyle(best !== null && Number(ch) === best && best > 0, i === index) }}>{ch}</span>
      <small style={{ visibility: i === index ? 'visible' : 'hidden' }}>scan</small>
    </div>)}
  </div>
}

// The best-so-far value as a bar of up to 9 segments.
function BestMeter({ best }) {
  return <div aria-label="Best so far" style={{ display: 'flex', alignItems: 'center', gap: 6, margin: '6px 0' }}>
    <span>best</span>
    <span style={{ display: 'flex', gap: 2 }}>
      {Array.from({ length: 9 }, (_, k) => <span key={k} style={{ width: 10, height: 14, borderRadius: 2, border: '1px solid var(--border)', background: k < best ? 'var(--primary)' : 'var(--surface)' }} />)}
    </span>
    <output aria-label="Best value">{best}</output>
  </div>
}

// Layer j has a 1 in every place whose digit is at least j. Columns line up with the digits of n.
function LayerGrid({ digits, layers }) {
  if (!layers?.length) return null
  return <div aria-label="Deci-binary layers" style={{ display: 'grid', gap: 4, margin: '8px 0' }}>
    {layers.map((_, r) => {
      const j = r + 1
      return <div key={r} style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
        <span style={{ minWidth: 70, fontFamily: 'monospace' }}>layer {j}</span>
        {digits.split('').map((ch, i) => <span key={i} style={cellStyle(Number(ch) >= j, false)}>{Number(ch) >= j ? '1' : '0'}</span>)}
      </div>
    })}
    <div style={{ fontFamily: 'monospace' }}>{layers.join(' + ')} = {digits}</div>
  </div>
}

export default function LearningScenes({ scene, run }) {
  const beats = getLearningSteps({ scene, run });
  const frames = run.frames;
  const finalLayers = frames.at(-1)?.snapshot?.layers ?? [];
  const stepFrames = beats.map(beat => beat.step).filter(Boolean);
  return <>
    {beats.map((beat, k) => <p key={k} role="status">{beat.narration}</p>)}
    {SCAN_SCENES.has(scene.id) && stepFrames.length > 0
      ? stepFrames.map((frame, k) => <div key={k}>
          <DigitCells digits={run.input} index={frame.snapshot.index} best={frame.snapshot.best} />
          <BestMeter best={frame.snapshot.best} />
        </div>)
      : <DigitCells digits={run.input} best={scene.id === 'lower-bound' ? run.result : null} />}
    {LAYER_SCENES.has(scene.id) && finalLayers.length > 0 && <LayerGrid digits={run.input} layers={finalLayers} />}
    {scene.id === 'expected-answer' && <output aria-label="Answer">{run.result}</output>}
  </>;
}
