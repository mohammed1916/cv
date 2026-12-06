// Scenes for the guided story. Every picture is drawn from the trace frames the walkthrough uses,
// so each scene shows the grid state at the line of code it describes.
import WordSearchScene from './WordSearchScene';
import { parseInput, buildTrace } from './algorithm';

// Authored edge input: one B and one A, so the word needs the A cell twice. The search must refuse to reuse it.
const EDGE_INPUT = '{"board":[["A","B"]],"word":"ABA"}';

const SCENES = {
  'input-output': { title: 'Input and output', text: 'The input is a grid of letters and a word. The output is true when some path of orthogonally adjacent cells spells the word without reusing a cell, and false otherwise.' },
  'start-search': { title: 'Try every start cell', filter: f => f.phase === 'init' || f.phase === 'start_cell', text: 'The search tries each grid cell in turn as the first letter. A new start cell begins with an empty path.' },
  'match-letter': { title: 'Check the letter', filter: f => f.phase === 'check', text: 'A cell is rejected when it is off the grid, already on the path, or holds the wrong letter. Otherwise its letter matches the next letter of the word.' },
  'extend-path': { title: 'Extend the path', filter: f => f.phase === 'choose', text: 'The cell matches, so it is marked as used. Its four neighbours are then searched for the next letter.' },
  'whole-word': { title: 'The whole word matches', filter: f => f.phase === 'success' || (f.phase === 'done' && f.found === true), text: 'When the last letter matches, the current path spells the whole word, so the answer is true.' },
  'backtrack': { title: 'Backtrack and release', filter: f => f.phase === 'backtrack', text: 'If no neighbour continues the word, the cell is unmarked. Other paths may then pass through it.' },
  'not-found': { title: 'No path exists', filter: f => f.phase === 'not_found' || (f.phase === 'done' && f.found === false), text: 'Every start cell failed, so no path spells the word and the answer is false.' },
  'edge-no-reuse': { title: 'A cell cannot be reused', edge: true, filter: f => f.phase === 'choose' || f.phase === 'check' || f.phase === 'backtrack', text: 'This small board has one A and one B. The path A to B uses the A cell, so the second A must come from a cell that is still free. None is free, so the answer is false.' },
};

const edgeRun = () => {
  const parsed = parseInput(EDGE_INPUT);
  return buildTrace(parsed);
};

// One step per matching frame. Steps without a matching frame say so, rather than inventing a trace.
export function getLearningSteps({ scene, run }) {
  const spec = SCENES[scene.id];
  if (!spec) return [];
  const source = spec.edge ? edgeRun() : run;
  if (!source) return [];
  if (!spec.filter) return [{ title: scene.title ?? spec.title, narration: spec.text, frame: source.frames[0] }];
  const frames = source.frames.filter(spec.filter);
  if (!frames.length) return [{ title: scene.title ?? spec.title, narration: 'This step does not run for the current input.', frame: null }];
  return frames.map(frame => ({ title: scene.title ?? spec.title, narration: `${spec.text} ${frame.why}`, frame }));
}

// The comparison used at the check line: the grid letter against the word letter.
function Compare({ compare }) {
  if (!compare) return null;
  return <p aria-label="Letter comparison">
    <output>{compare.left.label}: {compare.left.value}</output>{' '}
    <strong>{compare.op}</strong>{' '}
    <output>{compare.right.label}: {compare.right.value}</output>. {compare.verdict}
  </p>;
}

export default function LearningScenes({ scene, run, beat }) {
  const spec = SCENES[scene.id];
  if (!spec) return <p>{scene.title}</p>;
  const source = spec.edge ? edgeRun() : run;
  if (!source) return null;

  const frame = beat?.frame ?? source.frames[0];
  const note = beat?.frame === null;

  return <div>
    <p>{spec.text}</p>
    {spec.edge && <p>Example input: the board has one row, A and B, and the word is ABA.</p>}
    {note
      ? <p>This step does not run for the current input.</p>
      : <>
        <WordSearchScene run={source} step={frame} />
        <Compare compare={frame.compare} />
        <p>{frame.message}</p>
      </>}
  </div>;
}
