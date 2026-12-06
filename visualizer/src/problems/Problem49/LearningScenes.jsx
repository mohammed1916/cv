// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import GroupAnagramsScene from './GroupAnagramsScene';
import { traceFor } from './algorithm';

// Narration for every non-implementation scene. Each beat is one to three sentences.
const SCENE_TEXT = {
  'input-output': 'The input is a JSON array of lowercase words. The output is a list of groups, where each group holds words that are anagrams of one another.',
  'expected-answer': 'Every word appears in exactly one group. A word with no anagram in the input forms a group of its own. This walkthrough keeps the groups in the order their keys were first created.',
  'req-anagram': 'Two words are anagrams when they use the same letters the same number of times, in any order. stone and tones both hold one each of e, n, o, s and t, so they belong together.',
  'intuition-sorted-key': 'Sorting the letters of a word gives a key that every anagram of it shares. Sorting the letters of stone and tones both give enorst, so one key identifies their group.',
  'intuition-same-key': 'Words that produce the same key belong to the same group. The table shows each word of this run next to the key it produced and the group it ended in.',
  'impl-start': 'The map starts empty, so no key exists and no group exists yet. A key appears only when a word produces one.',
  'impl-pick': 'Words are read in input order. Each word is fully placed before the next word is read.',
  'impl-key': 'The key is built by sorting the letters of the current word. This key is the lookup used in the map.',
  'impl-existing': 'When the key is already in the map, the word joins the group that holds its earlier anagrams.',
  'impl-new-group': 'When the key is missing, an empty group is created under that key. The word is then appended to it.',
  'impl-append': 'The word is appended to the group stored under its key. That group now holds every anagram seen so far.',
  'impl-done': 'Every word has been placed. The groups in the map are the answer.',
  'edge-empty-word': 'An empty string has no letters, so its key is the empty string. Empty words are anagrams of each other and share one group.',
  'edge-single-word': 'One word forms one group that holds that word. Nothing is compared with it, so the code must not look for a neighbour.',
  'edge-no-anagrams': 'No two words have the same letters in the same counts, so each word starts its own group. The number of groups equals the number of words.',
  'edge-all-anagrams': 'Every word produces the same key, so all words land in one group. The map ends with a single key.',
  'edge-repeated-letters': 'Repeated letters matter. aab and abb use the same letters but different counts, so they stay in different groups. aab and aba match, so they share one.',
  'alt-pair-compare': 'A direct method checks every pair of words for anagram equality. With n words there are n × (n − 1) / 2 pairs, each needing its own sort, which does far more work than one map lookup per word.',
  'alt-letter-count': 'A letter-count signature counts each of the 26 letters. Equal counts mean anagrams, so the signature can replace the sorted key. This visual keeps the sorted key because it is easier to read.',
  'chosen-strategy': 'The chosen method sorts each word to get its key, then uses a hash map from key to group. Each word costs one sort and one map lookup, so the total is O(n × k log k) for n words of length k.',
};

// Implementation scenes show the trace frames that match one phase of the code.
const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'init',
  'impl-pick': frame => frame.phase === 'pick',
  'impl-key': frame => frame.phase === 'sort',
  'impl-existing': frame => frame.phase === 'existing',
  'impl-new-group': frame => frame.phase === 'new_group',
  'impl-append': frame => frame.phase === 'append',
  'impl-done': frame => frame.phase === 'done',
};

const IMPLEMENTATION_TEXT = {
  'impl-start': 'Start with an empty map, because no word has been read yet.',
  'impl-pick': 'Take the next word in input order.',
  'impl-key': 'Sort the letters of the word. The sorted letters are the key.',
  'impl-existing': 'The key is already in the map, so the word joins that group.',
  'impl-new-group': 'The key is not in the map, so create an empty group for it.',
  'impl-append': 'Append the word to the group stored under its key.',
  'impl-done': 'Every word has been placed, so the groups are the answer.',
};

// Authored boundary inputs. Each one is tied to an edge scene and written for this site.
const EDGE_EXAMPLES = {
  'edge-empty-word': { label: 'Empty words', words: ['', 'a', ''] },
  'edge-single-word': { label: 'One word', words: ['q'] },
  'edge-no-anagrams': { label: 'No anagrams', words: ['ab', 'cd', 'ef'] },
  'edge-all-anagrams': { label: 'All anagrams', words: ['abc', 'cab', 'bca'] },
  'edge-repeated-letters': { label: 'Repeated letters', words: ['aab', 'abb', 'aba'] },
};

// Used when the real run never reaches a phase. It shows the same mechanic on an authored sample.
const SAMPLE_WORDS = ['ab', 'ba', 'c'];

function sourceFor(run, test, fallback = SAMPLE_WORDS) {
  const own = run.frames.filter(test);
  if (own.length) return { input: run.input, frames: own };
  const sample = traceFor(JSON.stringify(fallback));
  return { input: sample.input, frames: sample.frames.filter(test) };
}

const sameLetters = (a, b) => [...a].sort().join('') === [...b].sort().join('');

const signature = word => {
  const counts = new Array(26).fill(0);
  for (const ch of word) counts[ch.charCodeAt(0) - 97] += 1;
  return counts.map((count, i) => (count ? `${String.fromCharCode(97 + i)}${count}` : '')).filter(Boolean).join(' ') || '(empty)';
};

const shown = word => (word === '' ? '(empty)' : word);

// Shows the letters of a word in order, then the same letters after sorting.
function SortedKey({ run }) {
  const { frames } = sourceFor(run, frame => frame.phase === 'sort', ['stone', 'tones']);
  const frame = frames[0];
  const sorted = [...frame.word].sort();
  return <div aria-label="Sorting one word" style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
    <span>{[...frame.word].map((letter, i) => <code key={i} style={{ padding: '2px 6px', margin: 2, border: '1px solid var(--border)', borderRadius: 4 }}>{letter}</code>)}</span>
    <span aria-hidden="true">→ sorted →</span>
    <strong>{sorted.map((letter, i) => <code key={i} style={{ padding: '2px 6px', margin: 2, borderRadius: 4, background: 'var(--primary)', color: 'var(--on-primary, #fff)' }}>{letter}</code>)}</strong>
    <p style={{ width: '100%', margin: 0 }}>The key for "{frame.word}" is "{frame.key}". Any anagram of "{frame.word}" sorts to the same key.</p>
  </div>;
}

// One row per word: the key it produced and the group that key ended in.
function KeyTable({ run }) {
  const last = run.frames[run.frames.length - 1];
  if (!run.input.length) return <p>There are no words, so there are no keys.</p>;
  return <table aria-label="Words, keys and groups">
    <thead><tr><th>Word</th><th>Key</th><th>Group</th></tr></thead>
    <tbody>{run.input.map((word, i) => {
      const key = last.keys[i];
      const group = last.groups.findIndex(entry => entry.key === key) + 1;
      return <tr key={i}><td>{shown(word)}</td><td><code>"{key}"</code></td><td>{group}</td></tr>;
    })}</tbody>
  </table>;
}

// Each pair is checked by comparing sorted letters. The count of pairs grows quadratically.
function PairCheck({ run }) {
  const words = run.input.length >= 2 ? run.input : SAMPLE_WORDS;
  const pairs = [];
  for (let i = 0; i < words.length; i++) for (let j = i + 1; j < words.length; j++) pairs.push({ i, j, same: sameLetters(words[i], words[j]) });
  return <>
    <ul>{pairs.map(pair => <li key={`${pair.i}-${pair.j}`}>
      "{shown(words[pair.i])}" and "{shown(words[pair.j])}": {pair.same ? 'anagrams' : 'not anagrams'}
    </li>)}</ul>
    <p>{words.length} words give {pairs.length} pairs to check. The map method needs only one lookup per word.</p>
  </>;
}

// Counts of each letter for the first few words. Anagrams end with identical counts.
function CountSignature({ run }) {
  const words = (run.input.length ? run.input : SAMPLE_WORDS).slice(0, 4);
  return <ul>{words.map((word, i) => <li key={i}>
    "{shown(word)}" → <code>{signature(word)}</code>
  </li>)}</ul>;
}

function EdgeExample({ id }) {
  const example = EDGE_EXAMPLES[id];
  const sample = traceFor(JSON.stringify(example.words));
  const last = sample.frames[sample.frames.length - 1];
  return <section aria-label="Edge example">
    <p><strong>{example.label}</strong>: {example.words.map(shown).join(', ')}</p>
    <GroupAnagramsScene run={{ input: sample.input }} step={last} />
    <p>Result for this example: <output>{JSON.stringify(sample.result)}</output></p>
  </section>;
}

// One scene per implementation phase. Every matching frame of the run is shown with its own group map.
function ImplementationScene({ id, run }) {
  const { input, frames } = sourceFor(run, IMPLEMENTATION_FILTERS[id]);
  if (!frames.length) return <p>This step does not run for the current input.</p>;
  return <ol>{frames.map((frame, index) => <li key={index}>
    <p>{frame.message}</p>
    <p>{frame.why}</p>
    {frame.compare && <p>{frame.compare.left.label}: <output>{frame.compare.left.value}</output>. {frame.compare.verdict}</p>}
    <GroupAnagramsScene run={{ input }} step={frame} />
  </li>)}</ol>;
}

// Narration for each beat. Implementation scenes add the frame's own message, so each beat is tied to one frame.
export function getLearningSteps({ scene, run }) {
  if (!run) return [];
  const filter = IMPLEMENTATION_FILTERS[scene.id];
  if (filter) {
    const frames = run.frames.filter(filter);
    return frames.map(frame => ({ title: scene.title, narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.message}`, frame }));
  }
  const text = SCENE_TEXT[scene.id] ?? (EDGE_EXAMPLES[scene.id] && `${EDGE_EXAMPLES[scene.id].label}: ${SCENE_TEXT[scene.id]}`);
  return text ? [{ title: scene.title, narration: text }] : [];
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id;

  if (IMPLEMENTATION_FILTERS[id]) return <>
    <p>{SCENE_TEXT[id]}</p>
    <ImplementationScene id={id} run={run} />
  </>;

  if (EDGE_EXAMPLES[id]) return <>
    <p>{SCENE_TEXT[id]}</p>
    <EdgeExample id={id} />
  </>;

  if (id === 'input-output' || id === 'expected-answer' || id === 'chosen-strategy') return <>
    <p>{SCENE_TEXT[id]}</p>
    {run.frames.length > 0 && <GroupAnagramsScene run={run} step={run.frames[run.frames.length - 1]} />}
    <p>Result: <output>{JSON.stringify(run.result)}</output></p>
  </>;

  if (id === 'req-anagram') return <>
    <p>{SCENE_TEXT[id]}</p>
    <CountSignature run={{ input: ['stone', 'tones', 'notes'] }} />
  </>;

  if (id === 'intuition-sorted-key') return <>
    <p>{SCENE_TEXT[id]}</p>
    <SortedKey run={run} />
  </>;

  if (id === 'intuition-same-key') return <>
    <p>{SCENE_TEXT[id]}</p>
    <KeyTable run={run} />
  </>;

  if (id === 'alt-pair-compare') return <>
    <p>{SCENE_TEXT[id]}</p>
    <PairCheck run={run} />
  </>;

  if (id === 'alt-letter-count') return <>
    <p>{SCENE_TEXT[id]}</p>
    <CountSignature run={run} />
  </>;

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>;
}
