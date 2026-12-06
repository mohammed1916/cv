// Scenes for the guided story. Each picture is drawn from the keypad, the trace frames or an authored input.
import { KEYPAD, buildTrace } from './algorithm';
import { edgeExamples, combinationsFor } from './learningSteps';
export { getLearningSteps } from './learningSteps';

// Authored teaching inputs for the rejection scenes. They are not taken from any problem statement.
const rejectedExamples = { tooLong: '23456', invalid: '20' };

const tile = { fontFamily: 'monospace', minWidth: 28, textAlign: 'center', padding: '4px 6px', borderRadius: 6, border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)' };
const hot = { ...tile, background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 };
const muted = { ...tile, background: 'var(--surface2)', color: 'var(--text-muted, var(--text))' };
const row = { display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center', alignItems: 'center' };
const column = { display: 'grid', gap: 4, justifyItems: 'center', padding: 6, border: '1px solid var(--border)', borderRadius: 8 };

// Each digit as a column, with the letters it offers. The chosen letter and the focused digit are highlighted.
function DigitColumns({ digits, chosen = [], at = -1 }) {
  if (!digits) return <em>no digits</em>;
  return <div style={row} aria-label="Digits and their letters">
    {[...digits].map((digit, index) => <div key={index} style={{ ...column, borderColor: index === at ? 'var(--primary)' : 'var(--border)' }}>
      <strong>{digit}</strong>
      {[...KEYPAD[digit]].map(letter => <span key={letter} style={letter === chosen[index] ? hot : tile}>{letter}</span>)}
    </div>)}
  </div>;
}

// The current path, one slot per digit. Empty slots are shown as dots.
function PathSlots({ path, length }) {
  return <div style={row} aria-label="Path slots">
    {Array.from({ length }, (_, index) => <span key={index} style={path[index] !== undefined ? hot : muted}>{path[index] ?? '·'}</span>)}
  </div>;
}

// A list of finished strings, with an optional newest item highlighted.
function ChipList({ items, newest = -1, empty = 'none yet' }) {
  if (!items.length) return <em>{empty}</em>;
  return <div style={row} aria-label="Strings">
    {items.map((text, index) => <span key={`${index}-${text}`} style={index === newest ? hot : tile}>{text || '∅'}</span>)}
  </div>;
}

// Every combination, with one letter per digit. Works for the full answer of any example.
function CombinationBoard({ digits, combos }) {
  const list = combos ?? combinationsFor(digits);
  if (!list.length) return <output aria-label="Answer for this example">empty list []</output>;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={row} aria-label="Digits of this example">{[...digits].map((digit, index) => <span key={index} style={muted}>{digit}</span>)}</div>
    <div style={{ ...row, maxWidth: 560 }} aria-label="Combinations, one letter per digit">
      {list.map(text => <span key={text} style={{ ...row, gap: 2, padding: 3, border: '1px solid var(--border)', borderRadius: 6 }}>
        {[...text].map((letter, index) => <span key={index} style={tile}>{letter}</span>)}
      </span>)}
    </div>
    <output aria-label="Answer for this example">{list.length} combination{list.length === 1 ? '' : 's'}</output>
  </div>;
}

// The input characters, with the ones the rules reject highlighted.
function RejectedInput({ text, rejected, note }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={row} aria-label="Rejected input">
      {[...text].map((char, index) => <span key={index} style={rejected(char, index) ? hot : tile}>{char}</span>)}
    </div>
    <small>{note}</small>
  </div>;
}

// Every level of the search: the prefixes that exist after each digit.
function levelsFor(digits) {
  const levels = [['']];
  for (const digit of digits) {
    levels.push(levels[levels.length - 1].flatMap(prefix => [...KEYPAD[digit]].map(letter => prefix + letter)));
  }
  return levels;
}

function LevelBoard({ digits }) {
  return <div style={row} aria-label="Prefixes level by level">
    {levelsFor(digits).map((level, depth) => <div key={depth} style={{ ...column, minWidth: 70 }}>
      <small>after {depth} digit{depth === 1 ? '' : 's'}</small>
      {level.map(prefix => <span key={prefix} style={depth === digits.length ? hot : tile}>{prefix || '∅'}</span>)}
    </div>)}
  </div>;
}

// Each branch gets its own copy of the prefix, shown as nested cards.
function CopyBranch({ digits, depth = 0, prefix = '' }) {
  return <div style={{ ...column, borderStyle: 'solid' }} aria-label={`Copy of "${prefix}"`}>
    <small>copy "{prefix || '∅'}"</small>
    {depth < digits.length
      ? <div style={row}>{[...KEYPAD[digits[depth]]].map(letter => <CopyBranch key={letter} digits={digits} depth={depth + 1} prefix={prefix + letter} />)}</div>
      : <span style={hot}>{prefix}</span>}
  </div>;
}

// One loop per digit, nested. The innermost body holds a finished combination.
function LoopBox({ digits, depth = 0, prefix = '' }) {
  if (depth === digits.length) return <span style={hot}>{prefix}</span>;
  const digit = digits[depth];
  return <div style={{ ...column, borderStyle: 'dashed' }}>
    <small>loop {depth + 1}: each letter of {digit}</small>
    <div style={row}>{[...KEYPAD[digit]].map(letter => <LoopBox key={letter} digits={digits} depth={depth + 1} prefix={prefix + letter} />)}</div>
  </div>;
}

// Frames that add or remove a letter, in search order, drawn as the path after each one.
function PathTrail({ digits, phases }) {
  const frames = buildTrace(digits).frames.filter(frame => phases.includes(frame.phase));
  if (!frames.length) return <em>no steps</em>;
  return <ol aria-label="Path after each step" style={{ ...row, listStyle: 'none', padding: 0 }}>
    {frames.map((frame, index) => <li key={index} style={{ ...column, minWidth: 64 }}>
      <small>{frame.phase === 'unchoose' ? 'undo' : 'add'}</small>
      <span style={frame.phase === 'unchoose' ? muted : hot}>{frame.path.join('') || '∅'}</span>
    </li>)}
  </ol>;
}

// Trace beat: the state after this operation, drawn from the frame and the run input.
function StepState({ step, run }) {
  const digits = run.input ?? '';
  const latest = step.phase === 'record' ? step.res.length - 1 : -1;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <DigitColumns digits={digits} chosen={step.path} at={step.i < digits.length ? step.i : -1} />
    <PathSlots path={step.path} length={digits.length} />
    <div aria-label="Recorded combinations" style={{ display: 'grid', gap: 4, justifyItems: 'center' }}>
      <small>Recorded combinations</small>
      <ChipList items={step.res} newest={latest} empty="none recorded yet" />
    </div>
    {step.compare && <output aria-label="Comparison">{step.compare.left.label} {step.compare.left.value} {step.compare.op} {step.compare.right.label} {step.compare.right.value}</output>}
  </div>;
}

// Compares the two alternatives with numbers taken from the level board.
function StrategyComparison({ digits }) {
  const levels = levelsFor(digits);
  const widest = Math.max(...levels.map(level => level.length));
  return <table aria-label="Strategy comparison" style={{ borderCollapse: 'collapse' }}>
    <thead><tr><th scope="col">Approach</th><th scope="col">Most stored at once</th></tr></thead>
    <tbody>
      <tr><td>Keep every prefix level by level</td><td>{widest} prefixes</td></tr>
      <tr><td>Backtrack with one shared path</td><td>1 path of {digits.length} letters</td></tr>
    </tbody>
  </table>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (beat?.step) return <StepState step={beat.step} run={run} />;
  if (id === 'input-output') return <>
    <p>Input: digits from 2 to 9, at most four. Output: a list of letter strings.</p>
    <DigitColumns digits={run.input} />
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <CombinationBoard digits={run.input} combos={run.result} />
  </>;
  if (id === 'one-letter-rule') return <>
    <p>Each digit adds exactly one letter to every combination.</p>
    <CombinationBoard digits={edgeExamples.repeated} />
  </>;
  if (id === 'edge-empty') return <CombinationBoard digits={edgeExamples.empty} />;
  if (id === 'edge-single-three-letter') return <CombinationBoard digits={edgeExamples.threeLetter} />;
  if (id === 'edge-single-four-letter') return <CombinationBoard digits={edgeExamples.fourLetter} />;
  if (id === 'edge-two-digits') return <CombinationBoard digits={edgeExamples.pair} />;
  if (id === 'edge-four-digits') return <CombinationBoard digits={edgeExamples.fullLength} />;
  if (id === 'edge-repeated-digit') return <CombinationBoard digits={edgeExamples.repeated} />;
  if (id === 'edge-digit-too-long') return <RejectedInput text={rejectedExamples.tooLong} rejected={(_, index) => index >= 4}
    note="Characters past the fourth one are rejected before the search starts." />;
  if (id === 'edge-invalid-digit') return <RejectedInput text={rejectedExamples.invalid} rejected={char => !/[2-9]/.test(char)}
    note="Digits 0 and 1 have no letters, so they are rejected before the search starts." />;
  if (id === 'digit-picks-letters') return <DigitColumns digits={edgeExamples.pair} at={0} />;
  if (id === 'path-as-prefix') return <PathTrail digits={edgeExamples.pair} phases={['choose']} />;
  if (id === 'undo-to-try-next') return <PathTrail digits={edgeExamples.pair} phases={['choose', 'unchoose']} />;
  if (id === 'extend-level-by-level') return <LevelBoard digits={edgeExamples.pair} />;
  if (id === 'nested-loops') return <LoopBox digits={edgeExamples.pair} />;
  if (id === 'copy-on-extend') return <CopyBranch digits={edgeExamples.pair} />;
  if (id === 'chosen-strategy') return <StrategyComparison digits={edgeExamples.pair} />;
  return null;
}
