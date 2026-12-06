// Scenes for the guided story. Each picture reuses the normal-view graph (EvaluateDivisionScene)
// and draws one trace frame from the same run the walkthrough uses.
import EvaluateDivisionScene from './EvaluateDivisionScene';
import { buildTrace, parseInput } from './algorithm';

// Authored sample used only when the current input never reaches a step.
// It has a successful query, a visited-neighbour skip, a dead end, an unknown name and a disconnected pair.
const SAMPLE = JSON.stringify({
  equations: [['m', 'n'], ['n', 'k'], ['p', 'k'], ['r', 's']],
  values: [2, 3, 0.5, 4],
  queries: [['m', 'p'], ['m', 's'], ['m', 'zz9'], ['r', 's']],
});

// Scene IDs in story order. The shared story wiring selects scenes by these IDs.
export const SCENE_IDS = [
  'input-output',
  'build-edges',
  'unknown-variable',
  'search-start',
  'visit-mark',
  'skip-visited',
  'follow-edge',
  'dead-end',
  'goal-reached',
  'store-result',
  'final-output',
];

const AUTHORED = {
  'input-output': 'The input gives equations as name pairs with one value each, then queries as name pairs. Each answer is the ratio of the query names, or -1 when the equations cannot determine it.',
  'build-edges': 'One equation a / b = v gives two directed edges, a to b with weight v and b to a with weight 1 / v.',
  'unknown-variable': 'A name that never appears in any equation has no edges, so its answer is -1.',
  'search-start': 'The search starts at the numerator with running product 1, because a value divided by itself is 1.',
  'visit-mark': 'The current name is marked visited, so the search cannot loop back to it.',
  'skip-visited': 'A neighbour that is already visited is skipped, because every path through it has already been explored.',
  'follow-edge': 'Following an edge multiplies the running product by its weight, which converts the ratio into the next name.',
  'dead-end': 'When no neighbour leads to the denominator, this branch returns -1 and the search backs up.',
  'goal-reached': 'The search has arrived at the denominator, so the running product is the answer for this query.',
  'store-result': 'The answer is appended to the results, and the next query starts with a fresh search and an empty visited set.',
  'final-output': 'After every query is answered, the results are returned in the same order as the queries.',
};

// Which trace frame each scene draws.
const MATCH = {
  'build-edges': frame => frame.phase === 'build_edge',
  'unknown-variable': frame => frame.phase === 'query_invalid',
  'search-start': frame => frame.phase === 'dfs_start',
  'visit-mark': frame => frame.phase === 'dfs_visit',
  'skip-visited': frame => frame.phase === 'dfs_skip',
  'follow-edge': frame => frame.phase === 'dfs_edge',
  'dead-end': frame => frame.phase === 'dfs_back',
  'goal-reached': frame => frame.phase === 'dfs_end',
  'store-result': frame => frame.phase === 'query_end',
  'final-output': frame => frame.phase === 'done',
};

let sampleCache = null;
function sampleRun() {
  if (!sampleCache) sampleCache = buildTrace(parseInput(SAMPLE));
  return sampleCache;
}

// Returns the first frame matching the test in the current run, or in the authored sample when the run lacks it.
function pickFrame(run, test) {
  const own = run?.frames?.find(test);
  if (own) return { frame: own, source: run, fallback: false };
  const sample = sampleRun();
  return { frame: sample.frames.find(test), source: sample, fallback: true };
}

function QueryTable({ queries, results }) {
  return <ul aria-label="Queries and answers">
    {queries.map(([num, den], index) => <li key={index}>
      {num} / {den} = <output>{results[index] === -1 ? '-1' : String(Math.round(results[index] * 1e6) / 1e6)}</output>
    </li>)}
  </ul>;
}

export function getLearningSteps({ scene, run }) {
  if (!run) return [];
  const text = AUTHORED[scene.id];
  if (!text) return [];
  if (scene.id === 'input-output' || scene.id === 'final-output') {
    return [{ title: scene.title, narration: text }];
  }
  const { frame } = pickFrame(run, MATCH[scene.id]);
  return [{ title: scene.title, narration: frame ? `${text} ${frame.message}` : text, frame }];
}

function Picture({ id, run }) {
  const { frame, source, fallback } = pickFrame(run, MATCH[id]);
  if (!frame) return <p>This step does not run for the current input.</p>;
  return <>
    {fallback && <p><em>This picture uses an authored sample, because the current input never reaches this step.</em></p>}
    <EvaluateDivisionScene run={source} step={frame} />
    <p>{frame.message}</p>
  </>;
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id;
  const text = AUTHORED[id] ?? scene.title;

  if (id === 'input-output' || id === 'final-output') {
    const source = run?.result ? run : sampleRun();
    return <>
      <p>{text}</p>
      <QueryTable queries={source.input.queries} results={source.result} />
    </>;
  }

  if (id === 'build-edges') {
    const { frame, source, fallback } = pickFrame(run, MATCH[id]);
    return <>
      <p>{text}</p>
      {fallback && <p><em>This picture uses an authored sample.</em></p>}
      {frame && <>
        <EvaluateDivisionScene run={source} step={frame} />
        <p>{frame.message}</p>
      </>}
    </>;
  }

  if (MATCH[id]) return <>
    <p>{text}</p>
    <Picture id={id} run={run} />
  </>;

  return <p>{text}</p>;
}
