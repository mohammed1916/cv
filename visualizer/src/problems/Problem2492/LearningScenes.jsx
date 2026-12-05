// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace beat.
import { edgeExamples, componentMinimum } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

const EXAMPLE_SCENES = {
  'edge-two-cities': 'twoCities',
  'edge-dead-end': 'deadEnd',
  'edge-other-component': 'otherComponent',
  'edge-cycle': 'cycle',
  'edge-equal-distances': 'equalDistances',
  'edge-largest-distance': 'maxDistance',
  'edge-light-detour': 'cycle',
};

// A small read-only list of roads and the answer for the given graph.
function RoadExample({ graph }) {
  const best = componentMinimum(graph);
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      {graph.roads.map(([a, b, d]) => <span key={`${a}-${b}`} style={chip}>{a}–{b} · {d}</span>)}
    </div>
    <output aria-label="Answer for this example">{best === null ? 'Cities 1 and n are not connected' : `Lightest road in the component: ${best}`}</output>
  </div>;
}

// Trace beat for the implementation scenes: the state after this operation.
function StepState({ step }) {
  const { current, neighbour, edgeTo, queue = [], visited = [], best } = step;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    {current !== null && current !== undefined && <small>current city {current}{neighbour !== null && neighbour !== undefined ? ` · road to ${neighbour}` : ''}{edgeTo !== null && edgeTo !== undefined ? ` · distance ${edgeTo}` : ''}</small>}
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Queue">
      {queue.length ? queue.map((city, i) => <span key={`${city}-${i}`} style={chip}>{city}</span>) : <em>queue empty</em>}
    </div>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Visited cities">
      {visited.map(city => <span key={city} style={chip}>{city}</span>)}
    </div>
    <output aria-label="Lightest road so far">{best === null || best === undefined ? 'No road examined yet' : `Lightest so far: ${best}`}</output>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: a number of cities n and a list of roads [a, b, distance]. Output: the smallest road distance on any walk from city 1 to city n.</p>
    <RoadExample graph={run.input} />
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{String(run.result)}</output>
  </>;
  if (id === 'walk-rule') return <>
    <p>Walks may reuse roads and cities. Any city in the component can be reached and returned from, so every road in it can be counted.</p>
    <RoadExample graph={edgeExamples.cycle} />
  </>;
  if (EXAMPLE_SCENES[id]) return <>
    <p>{beat?.narration}</p>
    <RoadExample graph={edgeExamples[EXAMPLE_SCENES[id]]} />
  </>;
  if (id === 'edge-unreachable') return <p role="note">Cities 1 and n must be connected by the input. A disconnected input is rejected before the walk starts.</p>;
  if (beat?.step) return <StepState step={beat.step} />;
  return <p>{beat?.narration ?? scene.title}</p>;
}
