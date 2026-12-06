// Scenes for the guided story. Pictures come from the same trace the walkthrough uses, or from an authored edge input.
import { EDGE_EXAMPLES, edgeRun, getLearningSteps } from './learningSteps.js'

export { getLearningSteps }

function Chunks({ chunks }) {
  return <div className="guided-learning__pieces" aria-label="Released chunks">
    {chunks.length ? chunks.map((chunk, i) => <span className="guided-learning__piece" key={i}>
      {chunk.length ? `[${chunk.join(', ')}]` : '[ ] nothing released'}
    </span>) : <span>No insert calls, so no chunks.</span>}
  </div>
}

function Slots({ snapshot }) {
  return <div className="guided-learning__pieces" aria-label="Slots">
    {snapshot.slots.map((value, i) => <span className="guided-learning__piece" key={i} data-tone={value === null ? 'empty' : 'filled'}>
      id {i + 1}: {value ?? '·'}{i + 1 === snapshot.pointer ? ' (pointer)' : ''}
    </span>)}
  </div>
}

export default function LearningScenes({ scene, run }) {
  const edge = EDGE_EXAMPLES[scene.id];
  if (edge) {
    const trace = edgeRun(scene.id);
    const beats = trace.frames.filter(frame => frame.phase === 'store' || frame.phase === 'release');
    return <>
      <p><strong>{edge.label}.</strong> Input: <code>{JSON.stringify(edge.input)}</code></p>
      {beats.length ? beats.map((frame, i) => <div key={i}>
        <p role="status">{frame.message}</p>
        <Slots snapshot={frame.snapshot} />
      </div>) : <p>No insert calls, so every slot stays empty and the pointer stays at 1.</p>}
      <Chunks chunks={trace.result} />
    </>;
  }
  if (scene.id.startsWith('impl-')) {
    const steps = getLearningSteps({ scene, run });
    const last = steps.at(-1)?.step;
    if (!last) return <p>This phase has no frame for the current input.</p>;
    return <>
      <p role="status">{last.message}</p>
      <Slots snapshot={last.snapshot} />
      <Chunks chunks={last.snapshot.output} />
    </>;
  }
  if (!run) return null;
  return <>
    <p>Input: n = {run.input.n}, {run.input.inserts.length} insert call(s).</p>
    <Chunks chunks={run.result} />
  </>;
}
