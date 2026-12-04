// Scenes for the guided story. Edge-case scenes show their authored maze; trace scenes show the frame's distances.
import { edgeExamples, edgeRun, getLearningSteps as steps } from './learningSteps.js';
export { getLearningSteps } from './learningSteps.js';

const cell = { width: 28, height: 28, display: 'inline-grid', placeItems: 'center', fontFamily: 'monospace', border: '1px solid var(--border)', color: 'var(--text)', boxSizing: 'border-box' };

// A small maze picture. Walls are dark, the entrance is outlined, and each open cell shows its distance when known.
function MazeGrid({ maze, entrance, dist }) {
  return <div role="img" aria-label="Maze" style={{ display: 'grid', gridTemplateColumns: `repeat(${maze[0].length}, 28px)`, gap: 2, justifyContent: 'center' }}>
    {maze.flatMap((row, r) => [...row].map((ch, c) => {
      const isEntrance = entrance[0] === r && entrance[1] === c;
      const d = dist ? dist[r][c] : -1;
      return <span key={`${r}-${c}`} style={{ ...cell, background: ch === '+' ? 'var(--text-dim)' : 'var(--surface2)', outline: isEntrance ? '2px solid var(--primary)' : 'none' }}>
        {ch === '+' ? '#' : d >= 0 ? d : ''}
      </span>;
    }))}
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (beat?.step) {
    const frame = beat.step;
    const maze = run.input.maze;
    return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
      <p>{beat.narration}</p>
      <MazeGrid maze={maze} entrance={run.input.entrance} dist={frame.dist} />
      {frame.result !== undefined && <output aria-label="Nearest exit">Nearest exit: {frame.result}</output>}
    </div>;
  }
  if (id === 'input-output') return <>
    <p>{beat?.narration}</p>
    {run && <MazeGrid maze={run.input.maze} entrance={run.input.entrance} />}
  </>;
  if (id === 'expected-answer') return <>
    <p>{beat?.narration}</p>
    {run && <output aria-label="Expected answer">{run.result}</output>}
  </>;
  if (id.startsWith('edge-') || id === 'exit-rule') {
    const example = id === 'exit-rule' ? edgeExamples.fourExits : edgeRun(id).input;
    const result = id === 'exit-rule' ? edgeRun('edge-several-exits').result : edgeRun(id).result;
    return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
      <p>{beat?.narration ?? steps({ scene, run })[0].narration}</p>
      <MazeGrid maze={example.maze} entrance={example.entrance} />
      <output aria-label="Answer for this example">{result}</output>
    </div>;
  }
  return <p>{beat?.narration}</p>;
}
