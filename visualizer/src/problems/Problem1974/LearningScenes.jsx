// Scenes for the guided story. Every picture comes from the same trace the walkthrough uses.
import { buildTrace } from './algorithm';
import { EDGE_SCENES } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const LETTERS = Array.from({ length: 26 }, (_, i) => String.fromCharCode(97 + i));

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

// The 26-letter dial with the pointer and the next target highlighted.
function Dial({ pointer, target }) {
  return <div aria-label="Typewriter dial" style={{ display: 'flex', flexWrap: 'wrap', gap: 4, justifyContent: 'center', maxWidth: 360 }}>
    {LETTERS.map((ch, i) => <span key={ch} style={{
      ...chip, width: 26, textAlign: 'center', padding: '2px 0',
      background: i === pointer ? 'var(--primary)' : i === target ? 'color-mix(in srgb, var(--primary) 30%, var(--surface2))' : 'var(--surface2)',
    }}>{ch}</span>)}
  </div>;
}

// Each letter of a word with the moves its shorter arc costs.
function WordCosts({ word }) {
  const { frames, result } = buildTrace({ word });
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      {frames.filter(frame => frame.phase === 'move').map((frame, i) => <span key={i} style={chip}>{frame.letter}: {frame.moves} move{frame.moves === 1 ? '' : 's'} + 1</span>)}
    </div>
    <output aria-label="Answer for this example">{`Total: ${result} seconds`}</output>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: a word of lowercase letters. Output: the number of seconds.</p>
    <Dial pointer={0} target={-1} />
    <WordCosts word={run.input.word} />
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current word, the answer is:</p>
    <output aria-label="Expected answer">{`${run.result} seconds`}</output>
  </>;
  if (EDGE_SCENES[id]) {
    const spec = EDGE_SCENES[id];
    if (spec.rejected) return <p role="note">{spec.note}</p>;
    return <>
      <p>Example word: <strong>{spec.word}</strong></p>
      <WordCosts word={spec.word} />
    </>;
  }
  if (id === 'pointer-state') return <>
    <p>The pointer starts on a and moves to each new letter.</p>
    <Dial pointer={0} target={12} />
  </>;
  if (id === 'shorter-arc') return <>
    <p>From a to n, the arc is 13 steps either way.</p>
    <Dial pointer={0} target={13} />
  </>;
  if (id === 'chosen-strategy') return <>
    <p>Per letter: shorter arc plus one press. One pointer, one pass.</p>
    <output aria-label="Formula">min(gap, 26 - gap) + 1</output>
  </>;
  if (id === 'move' || id === 'done') {
    if (!beat?.step) return null;
    const { pointer, target, letter, moves, seconds } = beat.step;
    if (id === 'done') return <output aria-label="Result">{`Total: ${seconds} seconds`}</output>;
    return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
      <Dial pointer={pointer} target={target} />
      <small>{`${letter}: ${moves} move${moves === 1 ? '' : 's'}, running total ${seconds}`}</small>
    </div>;
  }
  return null;
}

