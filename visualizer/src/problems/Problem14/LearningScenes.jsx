// Scenes for the guided story. Every picture is drawn from run data (run.input, run.frames) or from an authored
// example that buildTrace runs through the real solver. Implementation scenes draw from the trace beat.
import { buildTrace, parseInput } from './algorithm';
import { edgeExamples } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const cell = { display: 'inline-block', minWidth: 22, padding: '2px 4px', textAlign: 'center', fontFamily: 'monospace', border: '1px solid var(--border)', borderRadius: 4, background: 'var(--surface2)', color: 'var(--text)' };
const SHADE = 'color-mix(in srgb, var(--primary) 28%, transparent)';
const STOP = 'color-mix(in srgb, #c0392b 28%, transparent)';

// Words drawn as letter rows, used for the plain input.
function WordRows({ words }) {
  return <div style={{ display: 'grid', gap: 6, justifyItems: 'start' }} aria-label="Words">
    {words.map((word, row) => <div key={row} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
      <small style={{ width: 64, fontFamily: 'monospace', color: 'var(--text-dim)' }}>strs[{row}]</small>
      {word.length === 0 && <em>empty</em>}
      {[...word].map((letter, index) => <span key={index} style={cell}>{letter}</span>)}
    </div>)}
  </div>;
}

// Words as rows with one cell per column. Shaded cells form the shared prefix, the outlined column is the one being
// read, and the red column is where the scan stops. Past the end of a short word the cell is a dashed gap.
function ColumnGrid({ words, labels, shared = 0, active = -1, activeRow = -1, stop = -1 }) {
  const width = Math.max(1, ...words.map(word => word.length));
  return <div aria-label="Column grid" style={{ display: 'grid', gap: 4, justifyItems: 'start', overflowX: 'auto' }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
      <small style={{ width: 92, color: 'var(--text-dim)' }}>column</small>
      {Array.from({ length: width }, (_, index) => <small key={index} style={{ minWidth: 26, textAlign: 'center', fontFamily: 'monospace', fontWeight: index === active ? 700 : 400, color: 'var(--text-dim)' }}>{index}</small>)}
    </div>
    {words.map((word, row) => <div key={row} style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
      <small style={{ width: 92, fontFamily: 'monospace', color: 'var(--text-dim)', fontWeight: row === activeRow ? 700 : 400 }}>{labels?.[row] ?? `strs[${row}]`}</small>
      {Array.from({ length: width }, (_, index) => {
        const inWord = index < word.length;
        return <span key={index} style={{
          ...cell, minWidth: 26,
          background: index === stop ? STOP : inWord && index < shared ? SHADE : cell.background,
          border: index === active ? '2px solid var(--text)' : inWord ? cell.border : '1px dashed var(--border)',
        }}>{inWord ? word[index] : ''}</span>;
      })}
      {word.length === 0 && <em>empty</em>}
    </div>)}
  </div>;
}

// One box per column: the letters of every word at that column, shaded when they all agree. Columns past the stop are dimmed.
function ColumnStrip({ words, stop = -1 }) {
  const width = Math.max(1, ...words.map(word => word.length));
  return <div aria-label="Columns" style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
    {Array.from({ length: width }, (_, index) => {
      const letters = words.map(word => word[index] ?? '');
      const agree = letters.every(letter => letter !== '' && letter === letters[0]);
      const excluded = stop >= 0 && index > stop;
      return <div key={index} style={{
        padding: '4px 6px', borderRadius: 6, fontFamily: 'monospace', textAlign: 'center', minWidth: 64,
        border: index === stop ? '2px solid var(--text)' : '1px solid var(--border)',
        background: agree && !excluded ? SHADE : 'var(--surface)', opacity: excluded ? 0.45 : 1,
      }}>
        <div>column {index}</div>
        <div>{letters.map(letter => letter || '-').join(' ')}</div>
        <small>{agree ? 'all agree' : 'not shared'}</small>
      </div>;
    })}
  </div>;
}

// The confirmed prefix after each grown column, starting from the empty prefix.
function PrefixLadder({ prefixes }) {
  return <ol aria-label="Confirmed prefix over time" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', listStyle: 'none', padding: 0 }}>
    {prefixes.map((prefix, index) => <li key={index} style={{ ...cell, background: SHADE }}>"{prefix}" ({prefix.length})</li>)}
  </ol>;
}

function commonPrefix(a, b) {
  let k = 0;
  while (k < a.length && k < b.length && a[k] === b[k]) k++;
  return a.slice(0, k);
}

// The running answer of the pairwise approach after each word is compared in turn.
function PairwiseChain({ words }) {
  const running = [words[0] ?? ''];
  for (const word of words.slice(1)) running.push(commonPrefix(running[running.length - 1], word));
  return <ol aria-label="Pairwise running prefix" style={{ display: 'grid', gap: 6, listStyle: 'none', padding: 0, justifyItems: 'start' }}>
    <li><small>strs[0] starts the running answer: "{running[0]}"</small></li>
    {words.slice(1).map((word, index) => <li key={index} style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
      <small style={{ fontFamily: 'monospace' }}>with strs[{index + 1}] = "{word}"</small>
      <output>running prefix: "{running[index + 1]}"</output>
    </li>)}
  </ol>;
}

// A trie of the words, drawn as nested lists. Letters on the walk that spells the answer are shaded.
function buildTrie(words) {
  const root = { children: {}, end: false };
  for (const word of words) {
    let node = root;
    for (const letter of word) {
      if (!node.children[letter]) node.children[letter] = { children: {}, end: false };
      node = node.children[letter];
    }
    node.end = true;
  }
  return root;
}

function TrieList({ node, depth = 1, shared }) {
  return <ul style={{ margin: 0, paddingLeft: 18, listStyle: 'none' }}>
    {Object.entries(node.children).map(([letter, child]) => <li key={letter}>
      <span style={{ ...cell, background: depth <= shared ? SHADE : cell.background }}>{letter}</span>
      {child.end && <small> word ends here</small>}
      <TrieList node={child} depth={depth + 1} shared={shared} />
    </li>)}
  </ul>;
}

// The first column where the scan stops, or -1 when every column of the first word is shared.
function stopColumn(frames) {
  const stop = frames.find(frame => frame.phase === 'mismatch' || frame.phase === 'out_of_bounds');
  return stop ? stop.col : -1;
}

// Trace beat for the implementation scenes: the state after this operation.
function StepState({ step, words }) {
  const stop = step.phase === 'mismatch' || step.phase === 'out_of_bounds' ? step.col ?? -1 : -1;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'start' }}>
    <p><strong>{step.message}</strong></p>
    <ColumnGrid words={words} shared={step.prefix?.length ?? 0} active={step.col ?? -1} activeRow={step.row ?? -1} stop={stop} />
    {step.rowChar != null && <small>Candidate '{step.ch}' is compared with '{step.rowChar}'.</small>}
    <output aria-label="Confirmed prefix">{step.prefix ? `Confirmed prefix: "${step.prefix}"` : 'Confirmed prefix: empty so far'}</output>
  </div>;
}

// An authored example run through the real solver, with its shared columns and stop column drawn.
function ExampleAnswer({ words, label }) {
  const { result, frames } = buildTrace({ strs: words });
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'start' }}>
    <ColumnGrid words={words} shared={result.length} stop={stopColumn(frames)} />
    <output aria-label={label}>{result ? `Longest common prefix: "${result}"` : 'Longest common prefix: "" (empty)'}</output>
  </div>;
}

// Each authored sample goes through the real parser, so the verdict shown is the one the visualizer gives.
const MALFORMED_SAMPLES = ['{"strs": ["Harbor"]}', '{"strs": []}', '{"strs": ["harbor", "harness"]}'];

function MalformedCheck({ raw }) {
  let verdict;
  try {
    parseInput(raw);
    verdict = 'accepted';
  } catch (error) {
    verdict = `rejected: ${error.message}`;
  }
  return <li><code>{raw}</code> {verdict}</li>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (beat?.step) return <StepState step={beat.step} words={run.input.strs} />;
  const words = run.input.strs;
  const stop = stopColumn(run.frames);
  const totalCharacters = words.reduce((sum, word) => sum + word.length, 0);
  const comparisons = run.frames.filter(frame => frame.phase === 'compare_char' || frame.phase === 'mismatch').length;

  if (id === 'input-output') return <>
    <p>Input: a JSON object with a strs array of lowercase words. Output: the longest prefix that every word starts with.</p>
    <WordRows words={words} />
  </>;
  if (id === 'expected-answer') return <>
    <p>For the words in this run, the answer is:</p>
    <ColumnGrid words={words} shared={run.result.length} stop={stop} />
    <output aria-label="Expected answer">{run.result ? `"${run.result}"` : '"" (empty)'}</output>
  </>;
  if (id === 'prefix-rule') return <>
    <p>The prefix must start at the first letter of every word. The outlined column is the first column to test, and it joins the prefix only when every word holds the same letter there.</p>
    <ColumnGrid words={words} active={0} activeRow={0} />
  </>;
  if (id === 'edge-single-word') return <>
    <p>One word is its own longest common prefix.</p>
    <ExampleAnswer words={edgeExamples.single} label="Answer for one word" />
  </>;
  if (id === 'edge-no-shared-start') return <>
    <p>The first letters differ, so no column is shared at all.</p>
    <ExampleAnswer words={edgeExamples.noSharedStart} label="Answer with no shared start" />
  </>;
  if (id === 'edge-empty-member') return <>
    <p>An empty string forces the answer to stop before column zero.</p>
    <ExampleAnswer words={edgeExamples.emptyMember} label="Answer with an empty string" />
  </>;
  if (id === 'edge-prefix-is-word') return <>
    <p>The shortest word is a prefix of the others, so the whole short word is the answer.</p>
    <ExampleAnswer words={edgeExamples.prefixIsWord} label="Answer when a word is the prefix" />
  </>;
  if (id === 'edge-identical-words') return <>
    <p>When every word matches, the scan reaches the end of the first word.</p>
    <ExampleAnswer words={edgeExamples.identical} label="Answer for identical words" />
  </>;
  if (id === 'edge-diverge-late') return <>
    <p>The words share three letters, then differ at column three.</p>
    <ExampleAnswer words={edgeExamples.divergeLate} label="Answer for late divergence" />
  </>;
  if (id === 'edge-shortest-limit') return <>
    <p>A shorter word has no letter past its end, so the scan must stop at its length.</p>
    <ExampleAnswer words={edgeExamples.prefixIsWord} label="Answer limited by the shortest word" />
  </>;
  if (id === 'edge-malformed-input') return <>
    <p role="note">Uppercase letters, words longer than 200 characters, and lists outside 1 to 200 words are rejected before any step runs.</p>
    <ul aria-label="Malformed input checks" style={{ margin: 0, paddingLeft: 18 }}>
      {MALFORMED_SAMPLES.map(raw => <MalformedCheck key={raw} raw={raw} />)}
    </ul>
  </>;
  if (id === 'column-view') return <>
    <p>Instead of comparing whole words, read the words down one column at a time. Column zero is the first letter of each word, column one is the second, and so on.</p>
    <ColumnStrip words={words} />
  </>;
  if (id === 'stop-at-first-failure') return <>
    <p>Once one column fails, every later column is also excluded, because the prefix must be unbroken from the start.</p>
    <ColumnStrip words={words} stop={stop} />
    <output aria-label="Stop column">{stop >= 0 ? `The scan stops at column ${stop}.` : 'No column fails, so every column is shared.'}</output>
  </>;
  if (id === 'prefix-shrinks') return <>
    <p>The candidate starts as the whole first word and can only shrink, never grow past a column that failed earlier.</p>
    <PrefixLadder prefixes={['', ...run.frames.filter(frame => frame.phase === 'col_complete').map(frame => frame.prefix)]} />
  </>;
  if (id === 'pairwise-reduce') return <>
    <p>Another option finds the common prefix of the first two words, then compares that result with the third word, and so on.</p>
    <PairwiseChain words={words} />
  </>;
  if (id === 'sorted-endpoints') {
    const sorted = [...words].sort();
    const last = sorted.length - 1;
    const endpoints = commonPrefix(sorted[0], sorted[last]);
    return <>
      <p>Sorting puts the first and last words at the ends. Their shared prefix is the answer for the whole list.</p>
      <ColumnGrid words={sorted} labels={sorted.map((_, index) => `sorted[${index}]`)} shared={endpoints.length} activeRow={0} />
      <output aria-label="Shared prefix of the endpoints">{`Endpoints "${sorted[0]}" and "${sorted[last]}" share "${endpoints}".`}</output>
    </>;
  }
  if (id === 'trie-walk') {
    const root = buildTrie(words);
    return <>
      <p>A trie stores each word letter by letter. The shaded letters are the walk from the root that spells the answer.</p>
      <small>root</small>
      {root.end && <small> an empty word ends at the root</small>}
      <TrieList node={root} shared={run.result.length} />
    </>;
  }
  if (id === 'chosen-strategy') return <>
    <p>The visualizer uses the column scan. It stops at the first column that fails, so each character is compared at most once.</p>
    <ColumnGrid words={words} shared={run.result.length} stop={stop} />
    <output aria-label="Comparisons">{`The scan makes ${comparisons} character comparison(s) for ${totalCharacters} character(s) in the list.`}</output>
  </>;
  return null;
}
