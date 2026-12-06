// Scenes for the guided story. Every beat is a real frame from buildTrace; nothing is invented.
import { useMemo, useState } from 'react';
import { buildTrace, parseInput, NEIGHBORS, TARGET } from './algorithm';

export const SCENES = [
  { id: 'encode', title: 'Encode the board' },
  { id: 'expand', title: 'Slide the blank' },
  { id: 'finish', title: 'Read the answer' },
];

// Large searches produce many expand frames; keep the story short by sampling them evenly.
const MAX_EXPAND_BEATS = 8;

function sampleEvenly(list, cap) {
  if (list.length <= cap) return list;
  const out = [];
  for (let i = 0; i < cap; i++) out.push(list[Math.round((i * (list.length - 1)) / (cap - 1))]);
  return out;
}

function narrate(frame) {
  if (frame.phase === 'start') {
    return {
      title: 'Encode the start board',
      narration: `Write the 2 by 3 grid row by row as the string "${frame.state}". It enters the queue at 0 moves and is marked as seen so it is never queued twice.`,
    };
  }
  if (frame.phase === 'expand') {
    const z = frame.state.indexOf('0');
    const count = frame.added.length;
    return {
      title: `Board at ${frame.dist} moves`,
      narration: `Dequeue "${frame.state}". The blank is at position ${z} and can swap with positions ${NEIGHBORS[z].join(', ')}. ${count
        ? `${count} unseen board${count > 1 ? 's' : ''} join the back of the queue at ${frame.dist + 1} moves.`
        : 'Every resulting board was seen already, so nothing new is queued.'}`,
    };
  }
  if (frame.phase === 'solved') {
    return {
      title: 'Solved board dequeued',
      narration: `"${frame.state}" comes off the queue. Breadth-first order means no later board is closer, so ${frame.dist} is the minimum move count.`,
    };
  }
  if (frame.dist >= 0) {
    return {
      title: 'Answer',
      narration: `The search is over and returns ${frame.dist} moves.`,
    };
  }
  return {
    title: 'No solution',
    narration: `The queue emptied after visiting ${frame.seen} boards without dequeuing "${TARGET}", so the answer is -1.`,
  };
}

// Pick the frames for one scene. run is the object returned by buildTrace.
export function getLearningSteps({ scene, run }) {
  const frames = Array.isArray(run?.frames) ? run.frames : [];
  let chosen;
  if (scene === 'encode') chosen = frames.filter(f => f.phase === 'start');
  else if (scene === 'expand') chosen = sampleEvenly(frames.filter(f => f.phase === 'expand'), MAX_EXPAND_BEATS);
  else if (scene === 'finish') chosen = frames.filter(f => f.phase === 'solved' || f.phase === 'done');
  else chosen = [];
  return chosen.map(frame => ({ ...narrate(frame), frame }));
}

// Draw a board string such as "123405" as two rows of three, with the blank shown as an underscore.
function BoardGrid({ state }) {
  const rows = [state.slice(0, 3), state.slice(3)];
  return <div aria-label="Board" style={{ display: 'grid', gap: 4, justifyContent: 'center' }}>
    {rows.map((row, r) => <div key={r} style={{ display: 'flex', gap: 4 }}>
      {[...row].map((ch, c) => <span key={c} style={{
        fontFamily: 'monospace', minWidth: 36, textAlign: 'center', padding: '6px 0', borderRadius: 6,
        border: '1px solid var(--border)', background: ch === '0' ? 'var(--surface)' : 'var(--surface2)',
        color: 'var(--text)', fontWeight: ch === '0' ? 400 : 700,
      }}>{ch === '0' ? '_' : ch}</span>)}
    </div>)}
  </div>;
}

export default function SlidingPuzzleScenes({ board = '[[1,2,3],[4,0,5]]' }) {
  const [sceneId, setSceneId] = useState(SCENES[0].id);
  const [index, setIndex] = useState(0);
  const { run, error } = useMemo(() => {
    try {
      return { run: buildTrace(parseInput(board)), error: null };
    } catch (e) {
      return { run: null, error: e.message };
    }
  }, [board]);
  if (error) return <p role="alert">{error}</p>;
  const beats = getLearningSteps({ scene: sceneId, run });
  const beat = beats[Math.min(index, beats.length - 1)];
  const choose = id => { setSceneId(id); setIndex(0); };

  return <section style={{ display: 'grid', gap: 10, justifyItems: 'center' }}>
    <nav aria-label="Scenes" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', justifyContent: 'center' }}>
      {SCENES.map(scene => <button key={scene.id} type="button" aria-pressed={scene.id === sceneId} onClick={() => choose(scene.id)}>{scene.title}</button>)}
    </nav>
    {beat ? <>
      <BoardGrid state={beat.frame.state} />
      <h3>{beat.title}</h3>
      <p>{beat.narration}</p>
      <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
        <button type="button" disabled={index <= 0} onClick={() => setIndex(index - 1)}>Previous</button>
        <small>{index + 1} / {beats.length}</small>
        <button type="button" disabled={index >= beats.length - 1} onClick={() => setIndex(index + 1)}>Next</button>
      </div>
    </> : <p>No beats for this scene.</p>}
  </section>;
}
