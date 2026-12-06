// Guided-story scenes for Problem 540. Every beat is built from a real trace frame produced by buildTrace in algorithm.js,
// so the picture always matches the state the solver reached on the run's own array.
import { phases } from './algorithm';

const labelFor = Object.fromEntries(phases.map(phase => [phase.id, phase.label]));

const cell = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

// Beats for the guided story: one per trace frame, in order. Frames without a run yield no beats.
export function getLearningSteps({ scene, run }) {
  const frames = run?.frames ?? [];
  return frames.map(frame => ({
    title: labelFor[frame.phase] ?? scene?.title ?? 'Step',
    narration: [frame.why, frame.message].filter(Boolean).join(' '),
    frame,
  }));
}

// Draws one frame: the array with the search window, the probed pair, and the verdict when the pair is compared.
export default function LearningScene({ scene, run, frame }) {
  const nums = run?.input ?? [];
  if (!nums.length) return <p>No valid input.</p>;
  const current = frame ?? run.frames?.[run.frames.length - 1];
  if (!current) return <p>{scene?.title ?? 'No frame to show.'}</p>;
  const pair = current.mid === null || current.mid === undefined ? [] : [current.mid, current.mid + 1];
  const inWindow = index => current.answer === null && index >= current.lo && index <= current.hi;

  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{current.message}</strong></p>
    <div aria-label="Array with search window" style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      {nums.map((value, index) => {
        const focus = pair.includes(index);
        const style = {
          ...cell,
          opacity: inWindow(index) || current.answer !== null ? 1 : 0.35,
          borderColor: focus ? 'var(--primary)' : 'var(--border)',
          fontWeight: focus ? 700 : 400,
        };
        return <span key={index} style={{ ...style, display: 'inline-grid', justifyItems: 'center', minWidth: 36 }}>
          <small>{index}</small>
          <strong>{value}</strong>
          <small>{[index === current.lo && 'lo', index === current.hi && 'hi', index === current.mid && 'mid'].filter(Boolean).join(' ')}</small>
        </span>;
      })}
    </div>
    {current.compare && <output aria-label="Pair comparison">
      {`nums[${current.mid}] ${current.compare.op} nums[${current.mid + 1}]: ${current.compare.verdict}`}
    </output>}
    {current.answer !== null && current.answer !== undefined && <output aria-label="Answer">Single element: {current.answer}</output>}
    <p>{current.why}</p>
  </div>;
}
