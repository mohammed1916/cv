import { edgeExamples, edgeRun, getLearningSteps } from './learningSteps.js'

export { getLearningSteps }

// One row of characters; the highlighted index and the role label are optional.
function BitRow({ bits, highlight = -1, label }) {
  return <div className="guided-learning__pieces" aria-label={label}>
    {[...bits].map((bit, i) => <span key={i} className="guided-learning__piece" data-tone={i === highlight ? 'active' : bit === '0' ? 'zero' : 'one'}
      style={{ fontFamily: 'monospace', fontWeight: i === highlight ? 700 : 400 }}>{bit}</span>)}
  </div>;
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id;
  const isEdge = Object.prototype.hasOwnProperty.call(edgeExamples, id);
  const shown = isEdge ? edgeRun(id) : run;
  if (!shown) return null;
  const frameOf = phase => shown.frames.find(f => f.phase === phase);

  if (id.startsWith('impl-')) {
    const phase = { 'impl-scan': 'scan', 'impl-count': 'count', 'impl-place': 'place', 'impl-done': 'done' }[id];
    const frame = frameOf(phase);
    if (!frame) return <p>This step is not needed for the current input.</p>;
    return <>
      <BitRow bits={shown.input} highlight={frame.index} label="Input bits" />
      {frame.phase === 'done' ? <BitRow bits={shown.result} label="Result bits" /> : null}
      <p role="status">{frame.message}</p>
    </>;
  }
  if (id === 'select-formula' || id.startsWith('alt-')) return <BitRow bits={shown.input} label="Input bits" />;
  if (id === 'intuition-place') {
    const place = frameOf('place');
    return <>
      <BitRow bits={shown.result} highlight={place ? place.index : -1} label="Reachable result" />
      <p>{place ? `The lone zero sits at index ${place.index}.` : 'No zero to place.'}</p>
    </>;
  }
  if (isEdge) return <>
    <BitRow bits={shown.input} label="Edge input" />
    <BitRow bits={shown.result} label="Result" />
  </>;
  return <BitRow bits={shown.input} label="Input bits" />;
}
