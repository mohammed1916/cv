// Scenes for the guided story. Edge-case scenes draw their authored example; implementation scenes draw the trace frame.
import { edgeExamples, arrivalsOf, answerOf, getLearningSteps } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };
const cell = { width: 30, height: 30, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'monospace', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface)', color: 'var(--text)', boxSizing: 'border-box' };

// Minute timeline: one column per minute. Shots are drawn on the top row (shot i fires at minute i), and each monster sits in its arrival minute.
// `current` is the index of the shot being compared, and `lost` marks that comparison as a loss.
function Timeline({ arrivals, current = -1, lost = false, label }) {
  const horizon = Math.max(arrivals.length, ...arrivals) + 1;
  const minutes = Array.from({ length: horizon }, (_, m) => m);
  const shotMinutes = arrivals.map((_, i) => i);
  return <figure aria-label={label} style={{ margin: '8px 0', overflowX: 'auto' }}>
    <div style={{ display: 'grid', gridTemplateColumns: `repeat(${horizon}, 30px)`, gap: 4, justifyContent: 'center' }}>
      {minutes.map(m => <span key={`shot-${m}`} style={{ ...cell, border: 'none', background: 'transparent', fontSize: 11 }}>
        {shotMinutes.includes(m) ? <span aria-label={`Shot at minute ${m}`} style={{ ...cell, background: m === current ? 'var(--primary)' : 'var(--surface2)', color: m === current ? 'var(--on-primary, #fff)' : 'var(--text)' }}>S</span> : ''}
      </span>)}
      {minutes.map(m => {
        const here = arrivals.filter(t => t === m).length;
        return <span key={`mon-${m}`} style={{ ...cell, flexDirection: 'column', gap: 1, fontSize: 11, outline: here && m === arrivals[current] && lost ? '2px solid var(--text)' : 'none' }}>
          {Array.from({ length: here }, (_, k) => <span key={k} aria-label={`Monster arriving at minute ${m}`}>M</span>)}
        </span>;
      })}
      {minutes.map(m => <span key={`axis-${m}`} style={{ textAlign: 'center', fontSize: 11, fontFamily: 'monospace' }}>{m}</span>)}
    </div>
    <figcaption style={{ textAlign: 'center' }}>Top row: shots (S) at minute i. Bottom row: monsters (M) at their arrival minute.</figcaption>
  </figure>;
}

// Shows distances, speeds, and each monster's arrival minute, followed by the computed answer, with the timeline.
function ExampleRow({ example }) {
  const arrivals = arrivalsOf(example.dist, example.speed);
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      {example.dist.map((d, i) => <span key={i} style={chip}>{d} km at {example.speed[i]} → minute {arrivals[i]}</span>)}
    </div>
    <Timeline arrivals={[...arrivals].sort((a, b) => a - b)} label="Example timeline" />
    <output aria-label="Answer for this example">{`Eliminated: ${answerOf(example.dist, example.speed)}`}</output>
  </div>;
}

// Trace beat for the implementation scenes: the state after this frame, drawn on the timeline.
function StepState({ step }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    {step.sorted?.length > 0 && <Timeline arrivals={step.sorted} current={step.i} lost={step.lost} label="Race timeline" />}
    {step.sorted?.length > 0 && <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Sorted arrival minutes">
      {step.sorted.map((t, i) => <span key={i} style={{ ...chip, outline: i === step.i ? '2px solid var(--text)' : 'none' }}>shot {i} vs arrival {t}</span>)}
    </div>}
    {step.result !== null && step.result !== undefined && <output aria-label="Result">{`Eliminated: ${step.result}`}</output>}
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: two arrays of equal length, distances and speeds, with 1 to 8 integers each. Output: how many monsters can be eliminated.</p>
    <ExampleRow example={edgeExamples.mixed} />
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{run ? `Eliminated: ${run.result}` : 'Run an input to see the answer.'}</output>
  </>;
  if (id === 'edge-tie') return <>
    <p>Two arrivals can compete for the same shot.</p>
    <ExampleRow example={edgeExamples.tie} />
  </>;
  if (id === 'edge-exact-loss') return <>
    <p>An arrival at exactly the firing minute is a loss.</p>
    <ExampleRow example={edgeExamples.exactLoss} />
  </>;
  if (id === 'edge-immediate') return <>
    <p>One monster can always be shot right away.</p>
    <ExampleRow example={edgeExamples.single} />
  </>;
  if (id === 'edge-round-up') return <>
    <p>Arrival minutes round up.</p>
    <ExampleRow example={edgeExamples.mixed} />
  </>;
  if (id === 'edge-fast') return <>
    <p>A fast monster can arrive in minute 1.</p>
    <ExampleRow example={edgeExamples.mixed} />
  </>;
  if (id === 'edge-unsorted') return <>
    <p>The listed order does not decide the shots.</p>
    <ExampleRow example={edgeExamples.unsorted} />
  </>;
  if (id === 'edge-all-eliminated') return <>
    <p>When every arrival is late enough, all monsters are eliminated.</p>
    <ExampleRow example={edgeExamples.maxSize} />
  </>;
  if (id === 'edge-max-size') return <>
    <p>The visualizer allows at most 8 monsters, so every shot can be traced.</p>
    <ExampleRow example={edgeExamples.maxSize} />
  </>;
  if (beat?.step) return <StepState step={beat.step} />;
  return null;
}
