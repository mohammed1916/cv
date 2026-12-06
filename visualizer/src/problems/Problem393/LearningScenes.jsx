// Scenes for the guided story. Every picture is drawn from the frames of the same run the walkthrough uses.
// Each frame carries the byte, its bits, the owed count and the rule it applied, so no scene recomputes the answer.
import { buildTrace, parseInput } from './algorithm';

// Scene ids, in story order. The shared wiring reads this list; each id matches one trace phase.
export const SCENES = [
  { id: 'start', title: 'Start with nothing owed' },
  { id: 'read-byte', title: 'Read the next byte' },
  { id: 'one-byte', title: 'One-byte character' },
  { id: 'lead-byte', title: 'Lead byte sets the count' },
  { id: 'continuation', title: 'Continuation byte check' },
  { id: 'owed-down', title: 'One fewer byte owed' },
  { id: 'invalid', title: 'Broken pattern stops the check' },
  { id: 'finish', title: 'Final owed count decides' },
];

// Own sample used only when the current input never reaches a phase: three bytes forming one 3-byte character.
const SAMPLE = '[226,130,172]';

const FILTERS = {
  start: frame => frame.phase === 'start',
  'read-byte': frame => frame.phase === 'loop',
  'one-byte': frame => frame.phase === 'ascii',
  'lead-byte': frame => frame.phase === 'lead',
  continuation: frame => frame.phase === 'continuation',
  'owed-down': frame => frame.phase === 'decrement',
  invalid: frame => frame.phase === 'invalid',
  finish: frame => frame.phase === 'done',
};

const INTRO = {
  start: 'Before any byte is read, the counter of owed continuation bytes is zero.',
  'read-byte': 'The loop takes one byte and keeps its eight bits. What happens next depends on whether a character is still open.',
  'one-byte': 'A byte whose top bit is 0 is an ASCII character on its own, so nothing is owed.',
  'lead-byte': 'A lead byte starts a multi-byte character. Its leading ones tell how many bytes make up the whole character.',
  continuation: 'While bytes are owed, each one must start with the bits 10. Only the top two bits are compared.',
  'owed-down': 'A valid continuation byte uses up one owed byte, so the counter goes down by one.',
  invalid: 'A byte that breaks the pattern makes the whole input invalid, so the check stops at once.',
  finish: 'When every byte has been read, the answer is true only if nothing is still owed.',
};

const bitsOf = value => (value & 0xff).toString(2).padStart(8, '0');

// Number of bits that form the marker of this byte: 1 for a one-byte character, 2 for 10, and 1 more than the leading ones otherwise.
function markerLength(frame) {
  if (!frame.bits) return 0;
  if (frame.phase === 'continuation' || frame.phase === 'decrement') return 2;
  const ones = frame.bits.match(/^1*/)[0].length;
  return ones === 0 ? 1 : Math.min(8, ones + 1);
}

function pickFrame(run, phase) {
  const own = run.frames.find(frame => frame.phase === phase);
  if (own) return { frames: run.frames, input: run.input, frame: own, sampled: false };
  const sample = buildTrace(parseInput(SAMPLE));
  return { frames: sample.frames, input: sample.input, frame: sample.frames.find(frame => frame.phase === phase), sampled: true };
}

// One byte as eight cells. The marker bits are shaded so the rule being applied is visible.
function BitCells({ bits, marker }) {
  return <span aria-label={`bits ${bits}`} style={{ display: 'inline-flex', gap: 3, fontFamily: 'monospace', fontWeight: 700 }}>
    {[...bits].map((bit, position) => <b key={position} style={{
      width: 18, textAlign: 'center', borderRadius: 4, fontWeight: 700,
      background: position < marker ? 'var(--primary)' : 'var(--surface)',
      color: position < marker ? 'var(--on-primary, #fff)' : 'var(--text)',
      border: '1px solid var(--border)',
    }}>{bit}</b>)}
  </span>;
}

// Every byte of the input in order. Earlier bytes are marked done, the current one is highlighted.
function ByteRow({ input, current, processedUpTo }) {
  return <div aria-label="Bytes" style={{ display: 'flex', flexWrap: 'wrap', gap: 6, margin: '8px 0' }}>
    {input.map((value, index) => {
      const isCurrent = index === current;
      const isDone = index < processedUpTo;
      return <span key={index} style={{
        display: 'inline-flex', flexDirection: 'column', alignItems: 'center', padding: '4px 6px', borderRadius: 6,
        border: isCurrent ? '2px solid #f59e0b' : '1px solid var(--border)',
        background: isCurrent ? '#fef3c7' : isDone ? '#10b98122' : 'var(--surface)',
        color: isCurrent ? '#111827' : 'var(--text)', fontFamily: 'monospace', fontSize: 12,
      }}>
        <span>[{index}] {value}</span>
        <small>{bitsOf(value)}</small>
      </span>;
    })}
  </div>;
}

// The comparison the code makes, when the frame has one (the 10 check or the top-bit check).
function Compare({ compare }) {
  if (!compare) return null;
  return <p aria-label="Comparison">
    <code>{String(compare.left.label)} {String(compare.left.value)} {compare.op} {String(compare.right.label)} {String(compare.right.value)}</code>
    {' '}{compare.verdict}
  </p>;
}

function Counters({ frame }) {
  const statusText = frame.status === 'valid' ? 'Valid' : frame.status === 'invalid' ? 'Invalid' : 'Checking';
  return <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(120px,1fr))', gap: 8, margin: '8px 0' }}>
    <div><span>Continuation bytes owed</span> <strong>{frame.remaining}</strong></div>
    <div><span>Characters completed</span> <strong>{frame.characters}</strong></div>
    <div><span>Status</span> <strong>{statusText}</strong></div>
  </div>;
}

// Draws one frame: the byte row, the bits of the current byte with its marker, the comparison and the counters.
function FrameView({ input, frame, sampled }) {
  const current = frame.index;
  const processedUpTo = frame.phase === 'done' ? input.length : Math.max(0, current);
  const marker = markerLength(frame);
  return <section>
    {sampled && <p><em>Shown with a sample input, because this run does not reach this step.</em></p>}
    <ByteRow input={input} current={current} processedUpTo={processedUpTo} />
    {frame.bits && <p>Current byte bits: <BitCells bits={frame.bits} marker={marker} /></p>}
    <Compare compare={frame.compare} />
    <Counters frame={frame} />
  </section>;
}

// Narration for one story beat. The frame's own explanation is used, so the words match the code path that ran.
export function getLearningSteps({ scene, run }) {
  if (!run) return [];
  const filter = FILTERS[scene.id];
  if (!filter) return [];
  const frames = run.frames.filter(filter);
  return frames.map(frame => ({
    title: scene.title,
    narration: `${INTRO[scene.id]} ${frame.why}`,
    frame,
  }));
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id;
  if (!FILTERS[id]) return <p>{scene.title}</p>;

  const { frame, input, sampled } = pickFrame(run, phaseOf(id));
  if (!frame) return <p>This step does not run for the current input.</p>;

  return <>
    <p>{INTRO[id]}</p>
    <FrameView input={input} frame={frame} sampled={sampled} />
  </>;
}

// Each scene is one phase of the trace; the mapping is kept next to the scene list.
function phaseOf(sceneId) {
  return {
    start: 'start',
    'read-byte': 'loop',
    'one-byte': 'ascii',
    'lead-byte': 'lead',
    continuation: 'continuation',
    'owed-down': 'decrement',
    invalid: 'invalid',
    finish: 'done',
  }[sceneId];
}
