// Guided-learning scenes for Problem 249. Each picture is drawn from the trace frames of the run
// (word, index, signature, groups), so the visual matches the code line that is highlighted.
// Static concept scenes use the authored sample words below, which are not taken from the statement.
import { buildTrace, signatureOf } from './algorithm.js'

const SAMPLE_WORDS = ['ace', 'bdg', 'aa', 'ceg', 'q']
const WRAP_WORDS = ['xyz', 'zab', 'abc', 'mno']
const EDGE_WORDS = {
  'edge-single-letter': ['q', 'm', 'q'],
  'edge-wrap-match': WRAP_WORDS,
  'edge-no-match': ['ace', 'bdg', 'aa'],
}

const SCENES = [
  { id: 'input-output', title: 'Input and output', text: 'The input is a JSON array of lowercase words. The output is a list of groups, where each group holds the words that are shifts of one another. The order of groups and words inside a group does not change the grouping.' },
  { id: 'req-shift', title: 'What a shift is', text: 'A word is shifted by k when every letter moves forward k places in the alphabet. Two words belong together exactly when one can be made from the other this way. Equal lengths are required, so a shift never adds or drops letters.' },
  { id: 'req-wrap', title: 'Wrapping past z', text: 'The alphabet wraps around, so z shifted forward by one becomes a. The gap between two letters is measured modulo 26, which is why the gap from z to a is 1.' },
  { id: 'impl-start', title: 'Start with an empty map', phase: 'init', text: 'The map from signature to group starts empty, because no word has been read yet.' },
  { id: 'impl-signature', title: 'Compute the signature', phase: 'scan', text: 'For the current word, take the gap between each pair of neighbouring letters, modulo 26. Those gaps are the signature, and the same signature means the same shift pattern.' },
  { id: 'impl-place', title: 'Place the word in its group', phase: 'place', text: 'Use the signature as the key. If the key is new, a group is created; then the word is appended to the group for that key.' },
  { id: 'impl-done', title: 'Return every group', phase: 'done', text: 'Every word has been read, so each list in the map is one group. Returning the lists gives the answer.' },
  { id: 'edge-single-letter', title: 'Single letters', text: 'A single letter has no neighbours, so its signature is empty. Every single letter therefore shares one group, whatever the letter is.', sample: EDGE_WORDS['edge-single-letter'] },
  { id: 'edge-wrap-match', title: 'Matches across z to a', text: 'The words xyz and zab both have gaps of 1 and 1, so they share a signature. The wrap from z to a is what makes them match.', sample: EDGE_WORDS['edge-wrap-match'] },
  { id: 'edge-no-match', title: 'Same length, different gaps', text: 'ace and bdg have the same length, but their gaps are 2,2 and 2,3. The gaps differ, so they stay in separate groups.', sample: EDGE_WORDS['edge-no-match'] },
  { id: 'intuition-gap-key', title: 'Why the gaps are a key', text: 'Shifting every letter by the same amount keeps every gap between neighbours unchanged. Two words with equal gaps can therefore be turned into each other, which makes the gaps a valid hash key.' },
  { id: 'alt-pairwise', title: 'Compare every pair', text: 'Another method checks every pair of words for a shift. That repeats work for each pair and costs far more than one pass that builds keys. The signature method reads each letter once.' },
  { id: 'chosen-strategy', title: 'Chosen strategy', text: 'The signature map reads each letter once to build its key and appends each word to a group. It takes O(total length) time and O(total length) space.' },
]

const specFor = id => SCENES.find(scene => scene.id === id)

function gapsOf(word) {
  const gaps = []
  for (let i = 1; i < word.length; i++) gaps.push((word.charCodeAt(i) - word.charCodeAt(i - 1) + 26) % 26)
  return gaps
}

function WordTiles({ word }) {
  if (word === null || word === undefined) return <p><em>No word is being read.</em></p>
  const gaps = gapsOf(word)
  return <div aria-label={`Letters of ${word}`} style={{ display: 'flex', gap: 4, alignItems: 'center', flexWrap: 'wrap', margin: '8px 0' }}>
    {[...word].map((letter, i) => <span key={i} style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
      <span style={{ padding: '4px 10px', borderRadius: 6, border: '1px solid var(--border)', background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontFamily: 'monospace', fontWeight: 700 }}>{letter}</span>
      {i < gaps.length && <small style={{ minWidth: 30, textAlign: 'center', fontFamily: 'monospace' }}>+{gaps[i]}</small>}
    </span>)}
  </div>
}

function GroupList({ groups, current, newWord }) {
  if (!groups.length) return <p><em>The map is empty.</em></p>
  return <ul aria-label="Groups so far" style={{ listStyle: 'none', padding: 0, margin: '8px 0' }}>
    {groups.map(group => {
      const hot = current !== null && group.signature === current
      return <li key={group.signature || 'empty'} style={{ display: 'flex', gap: 8, alignItems: 'center', padding: 6, marginBottom: 4, borderRadius: 6, border: hot ? '2px solid var(--primary)' : '1px solid var(--border)', flexWrap: 'wrap' }}>
        <code>[{group.signature || 'empty'}]</code>
        {group.members.map((member, i) => <b key={`${i}-${member}`} style={{ padding: '2px 8px', borderRadius: 4, background: hot && member === newWord && i === group.members.length - 1 ? 'var(--primary)' : 'var(--surface)', color: hot && member === newWord && i === group.members.length - 1 ? 'var(--on-primary, #fff)' : 'var(--text)' }}>{member}</b>)}
      </li>
    })}
  </ul>
}

function Caption({ children }) {
  return <p style={{ fontSize: '0.9em', margin: '6px 0' }}>{children}</p>
}

// Draws one trace frame: the word being read, its gaps, and the groups as they stand at that frame.
function FrameView({ frame, total }) {
  const isPlace = frame.phase === 'place'
  return <div aria-label="Trace state">
    <WordTiles word={frame.word} />
    {frame.signature !== null && frame.signature !== undefined && <Caption>Signature: <code>{frame.signature || '(empty, single letter)'}</code></Caption>}
    <GroupList groups={frame.groups} current={frame.signature} newWord={isPlace ? frame.word : null} />
    <Caption>{frame.index !== null ? `Word ${frame.index + 1} of ${total}.` : `${total} word(s) in the input.`}</Caption>
  </div>
}

// Static picture of two words side by side, with their gaps shown so the match is visible.
function PairView({ words }) {
  return <div aria-label="Compared words" style={{ display: 'grid', gap: 6 }}>
    {words.map(word => <div key={word}><code>{word}</code><WordTiles word={word} /></div>)}
    <Caption>Signatures: {words.map(word => <code key={word} style={{ marginRight: 8 }}>{word} → {signatureOf(word) || 'empty'}</code>)}</Caption>
  </div>
}

// Shows the whole alphabet as a ring so the wrap from z to a is visible.
function AlphabetWrap() {
  const letters = 'abcdefghijklmnopqrstuvwxyz'.split('')
  return <div aria-label="Alphabet ring" style={{ display: 'flex', flexWrap: 'wrap', gap: 3, margin: '8px 0' }}>
    {letters.map(letter => {
      const hot = letter === 'z' || letter === 'a'
      return <span key={letter} style={{ width: 26, textAlign: 'center', fontFamily: 'monospace', borderRadius: 6, padding: '3px 0', border: '1px solid var(--border)', background: hot ? 'var(--primary)' : 'var(--surface)', color: hot ? 'var(--on-primary, #fff)' : 'var(--text)', fontWeight: hot ? 700 : 400 }}>{letter}</span>
    })}
  </div>
}

export function getLearningSteps({ scene, run }) {
  const spec = specFor(scene.id)
  if (!spec) return []
  if (spec.sample) {
    const sample = buildTrace(spec.sample)
    return [{ title: spec.title, narration: spec.text, run: sample, frame: sample.frames[sample.frames.length - 1] }]
  }
  if (spec.phase) {
    const source = run && run.frames.some(frame => frame.phase === spec.phase) ? run : buildTrace(SAMPLE_WORDS)
    const note = source === run ? '' : ' This sample run shows the step, because the current input does not reach it.'
    const frames = source.frames.filter(frame => frame.phase === spec.phase)
    return frames.map(frame => ({ title: spec.title, narration: `${spec.text} ${frame.message}${note}`, run: source, frame }))
  }
  return [{ title: spec.title, narration: spec.text, run: run ?? null, frame: null }]
}

export default function LearningScenes({ scene, run, beat }) {
  const spec = specFor(scene.id)
  if (!spec) return null
  const source = beat?.run ?? run
  const frame = beat?.frame ?? null
  const total = source?.input?.length ?? 0

  if (spec.phase || spec.sample) {
    return frame ? <FrameView frame={frame} total={total} /> : <p><em>No step for this input.</em></p>
  }
  if (scene.id === 'req-shift') return <PairView words={['abc', 'bcd']} />
  if (scene.id === 'req-wrap') return <><AlphabetWrap /><PairView words={['xyz', 'zab']} /></>
  if (scene.id === 'intuition-gap-key') return <PairView words={['bcd', 'xyz']} />
  if (scene.id === 'input-output' && source) return <GroupList groups={source.result.map(members => ({ signature: '', members }))} current={null} newWord={null} />
  if (scene.id === 'chosen-strategy' && source) return <FrameView frame={source.frames[source.frames.length - 1]} total={total} />
  return null
}
