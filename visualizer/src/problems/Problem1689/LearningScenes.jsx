// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { getLearningSteps } from './learningSteps'

export { getLearningSteps }

const LAYER_SCENES = new Set(['sum-rule', 'layer-build', 'why-max', 'done'])

function DigitRow({ digits }) {
  return <div className="guided-learning__pieces" aria-label="Digits">
    {digits.split('').map((ch, i) => <span key={i} className="guided-learning__piece" data-tone="digit">{ch}</span>)}
  </div>;
}

function LayerRows({ layers, digits }) {
  return <div aria-label="Deci-binary layers" style={{ display: 'grid', gap: 4 }}>
    {layers.map((row, r) => <div key={r} style={{ fontFamily: 'monospace' }}>layer {r + 1}: {row}</div>)}
    <div style={{ fontFamily: 'monospace' }}>{layers.join(' + ')} = {digits}</div>
  </div>;
}

export default function LearningScenes({ scene, run }) {
  const beats = getLearningSteps({ scene, run });
  const frames = run.frames;
  const finalLayers = frames.at(-1)?.snapshot?.layers ?? [];
  return <>
    {beats.map((beat, k) => <p key={k} role="status">{beat.narration}</p>)}
    <DigitRow digits={run.input} />
    {LAYER_SCENES.has(scene.id) && finalLayers.length > 0 && <LayerRows layers={finalLayers} digits={run.input} />}
    {scene.id === 'expected-answer' && <output aria-label="Answer">{run.result}</output>}
  </>;
}
