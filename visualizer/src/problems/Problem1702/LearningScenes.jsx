import { edgeExamples, edgeRun, getLearningSteps } from './learningSteps.js'

export { getLearningSteps }

// Cells of the binary string. `marks` puts a labelled pointer under an index, so the scene shows which cell the step reads.
function Cells({ bits, marks = {}, label }) {
  return <div className="guided-learning__pieces" aria-label={label} style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
    <div style={{ display: 'flex', gap: 4 }}>
      {[...bits].map((bit, i) => <span key={i} className="guided-learning__piece" data-tone={marks[i] ? 'active' : bit === '0' ? 'zero' : 'one'}
        style={{ fontFamily: 'monospace', fontWeight: marks[i] ? 700 : 400, minWidth: 20, textAlign: 'center' }}>{bit}</span>)}
    </div>
    <div style={{ display: 'flex', gap: 4, fontFamily: 'monospace', fontSize: 11 }}>
      {[...bits].map((_, i) => <span key={i} style={{ minWidth: 20, textAlign: 'center' }}>{marks[i] ?? ''}</span>)}
    </div>
  </div>;
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id;
  const isEdge = Object.prototype.hasOwnProperty.call(edgeExamples, id);
  const shown = isEdge ? edgeRun(id) : run;
  if (!shown) return null;
  const frameOf = phase => shown.frames.find(f => f.phase === phase);
  const first = frameOf('scan')?.index ?? -1;
  const place = frameOf('place');
  const zeros = frameOf('count')?.zeros ?? shown.input.split('').filter(c => c === '0').length;

  if (id === 'impl-scan') {
    const frame = frameOf('scan');
    return <>
      <Cells bits={shown.input} marks={frame && frame.index >= 0 ? { [frame.index]: 'first 0' } : {}} label="Input bits" />
      <p role="status">{frame?.message}</p>
    </>;
  }
  if (id === 'impl-count') {
    const frame = frameOf('count');
    if (!frame) return <p>This step is not needed for the current input.</p>;
    return <>
      <Cells bits={shown.input} marks={{ [first]: 'first' }} label="Input bits" />
      <p role="status">{frame.message} Each zero from index {first} onward is counted once.</p>
    </>;
  }
  if (id === 'impl-place') {
    if (!place) return <p>This step is not needed for the current input.</p>;
    return <>
      <Cells bits={shown.result} marks={{ [place.index]: `p=${place.index}` }} label="Result bits" />
      <p role="status">{place.message} It equals first {first} + zeros {zeros} - 1.</p>
    </>;
  }
  if (id === 'impl-done') {
    const frame = frameOf('done');
    return <>
      <Cells bits={shown.result} marks={frame && frame.index >= 0 ? { [frame.index]: 'lone 0' } : {}} label="Result bits" />
      <p role="status">{frame?.message}</p>
    </>;
  }
  if (id === 'select-formula' || id.startsWith('alt-')) {
    return <Cells bits={shown.input} marks={first >= 0 ? { [first]: 'first 0' } : {}} label="Input bits" />;
  }
  if (id === 'intuition-place') {
    return <>
      <Cells bits={shown.result} marks={place ? { [place.index]: 'lone 0' } : {}} label="Reachable result" />
      <p>{place ? `The lone zero sits at index ${place.index}, the furthest right it can reach.` : 'No zero to place.'}</p>
    </>;
  }
  if (id === 'intuition-prefix' || id === 'intuition-merge') {
    return <Cells bits={shown.input} marks={first >= 0 ? { [first]: 'first 0' } : {}} label="Input bits" />;
  }
  if (isEdge) return <>
    <Cells bits={shown.input} label="Edge input" />
    <Cells bits={shown.result} label="Result" />
  </>;
  if (id === 'req-moves' || id === 'req-length' || id === 'req-goal' || id === 'req-prefix' || id === 'req-merge') {
    return <Cells bits={shown.input} marks={first >= 0 ? { [first]: 'first 0' } : {}} label="Input bits" />;
  }
  return <Cells bits={shown.input} label="Input bits" />;
}
