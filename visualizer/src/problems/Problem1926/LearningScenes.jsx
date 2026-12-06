// Scenes for the guided story. Edge-case scenes show their authored maze; trace scenes show the frame's distances.
import { edgeExamples, edgeRun, getLearningSteps as steps } from './learningSteps.js';
export { getLearningSteps } from './learningSteps.js';

const cell = { width: 28, height: 28, display: 'inline-grid', placeItems: 'center', fontFamily: 'monospace', border: '1px solid var(--border)', color: 'var(--text)', boxSizing: 'border-box' };

// A small maze picture. Walls are dark, the entrance is outlined, and each open cell shows its distance when known.
// When a frame is given, the cell being expanded is filled, the neighbour under test is outlined, and reached border cells are tinted.
function MazeGrid({ maze, entrance, dist, current, neighbour }) {
  const same = (p, r, c) => Array.isArray(p) && p[0] === r && p[1] === c
  return <div role="img" aria-label="Maze" style={{ display: 'grid', gridTemplateColumns: `repeat(${maze[0].length}, 28px)`, gap: 2, justifyContent: 'center' }}>
    {maze.flatMap((row, r) => [...row].map((ch, c) => {
      const isEntrance = entrance[0] === r && entrance[1] === c
      const isCurrent = same(current, r, c)
      const isNeighbour = same(neighbour, r, c)
      const border = r === 0 || c === 0 || r === maze.length - 1 || c === row.length - 1
      const d = dist ? dist[r][c] : -1
      const background = ch === '+' ? 'var(--text-dim)' : isCurrent ? 'var(--primary)' : border && d >= 0 ? 'var(--surface)' : 'var(--surface2)'
      return <span key={`${r}-${c}`} style={{ ...cell, background, color: isCurrent ? 'var(--on-primary, #fff)' : cell.color, fontWeight: isCurrent ? 700 : 400, outline: isEntrance ? '2px solid var(--primary)' : isNeighbour ? '2px dashed var(--primary)' : 'none' }}>
        {ch === '+' ? '#' : d >= 0 ? d : ''}
      </span>;
    }))}
  </div>;
}

// The queue, front on the left. Cells here are waiting to be expanded, in order of distance.
function QueueChips({ frontier }) {
  if (!frontier) return null
  if (!frontier.length) return <small>queue is empty</small>
  return <div aria-label="Queue" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', alignItems: 'center' }}>
    <span>Queue (front on left):</span>
    {frontier.map(([r, c], index) => <span key={index} className="guided-learning__piece" style={{ fontFamily: 'monospace' }}>({r},{c})</span>)}
  </div>
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (beat?.step) {
    const frame = beat.step;
    const maze = run.input.maze;
    return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
      <p>{beat.narration}</p>
      <MazeGrid maze={maze} entrance={run.input.entrance} dist={frame.dist} current={frame.current} neighbour={frame.neighbour} />
      {frame.phase !== 'done' && <QueueChips frontier={frame.frontier} />}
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
