// Scenes for the guided story. Every picture is drawn from the trace frames of the run the walkthrough uses.
import { buildTrace } from './algorithm.js'

// Narration for each scene. Written for this visual; it does not reuse any statement text.
const SCENE_TEXT = {
  'input-output': 'The input is a list of lowercase root words and one sentence. The output is the same sentence, with each word swapped for the shortest root that begins it. A word with no matching root stays as it is.',
  'expected-answer': 'The answer is built word by word and then joined with single spaces. Each word either becomes a root or keeps its own letters, so the final sentence has the same number of words as the input.',
  'roots-set': 'Put every root in a set first. A set answers "is this exact string a root?" in one lookup, so the search below never has to scan the whole dictionary again.',
  'prefix-search': 'For one word, test its prefixes from shortest to longest. The first prefix found in the root set is the shortest matching root, so the search can stop there. A prefix that is not a root sends the search one letter further.',
  'word-result': 'When the prefix search ends, the word is replaced. If a root was found, the replacement is that root. If the prefixes ran out with no match, the word is kept unchanged.',
  'join-result': 'All words now have their replacements. Joining them with single spaces gives the sentence that the function returns.',
}

// Builds one beat per trace frame that belongs to the scene. Each beat keeps the frame it describes.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const frames = run.frames
  const text = SCENE_TEXT[scene.id]
  if (!text) return []
  if (scene.id === 'input-output' || scene.id === 'expected-answer') {
    const frame = scene.id === 'input-output' ? frames[0] : frames[frames.length - 1]
    return frame ? [{ title: scene.title, narration: text, frame }] : []
  }
  if (scene.id === 'roots-set') {
    return frames.filter(f => f.phase === 'start').map(frame => ({ title: scene.title, narration: text, frame }))
  }
  if (scene.id === 'prefix-search') {
    return frames.filter(f => f.phase === 'prefix').map(frame => ({ title: scene.title, narration: `${text} ${frame.message}`, frame }))
  }
  if (scene.id === 'word-result') {
    return frames.filter(f => f.phase === 'word').map(frame => ({ title: scene.title, narration: `${text} ${frame.message}`, frame }))
  }
  if (scene.id === 'join-result') {
    return frames.filter(f => f.phase === 'done').map(frame => ({ title: scene.title, narration: text, frame }))
  }
  return []
}

// Index of the word a frame belongs to. Word frames arrive in sentence order, so the count of earlier word frames gives it.
function wordIndexOf(frames, frame) {
  let count = 0
  for (const item of frames) {
    if (item === frame) return count
    if (item.phase === 'word') count++
  }
  return -1
}

function SentenceStrip({ words, active, outputs }) {
  return <div aria-label="Sentence words" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', margin: '8px 0' }}>
    {words.map((word, index) => {
      const done = index < outputs.length
      const style = index === active
        ? { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 }
        : { background: 'var(--surface)', color: 'var(--text)', opacity: done ? 1 : 0.6 }
      return <span key={index} style={{ padding: '4px 8px', borderRadius: 6, border: '1px solid var(--border)', fontFamily: 'monospace', ...style }}>
        {done ? outputs[index] : word}
      </span>
    })}
  </div>
}

function PrefixTable({ prefixes }) {
  if (!prefixes.length) return <p>No prefix is tested yet.</p>
  return <table>
    <thead><tr><th>prefix</th><th>is a root</th></tr></thead>
    <tbody>{prefixes.map((p, index) => <tr key={p.prefix} style={index === prefixes.length - 1 ? { fontWeight: 700 } : undefined}>
      <td><code>{p.prefix}</code></td><td>{p.isRoot ? 'yes' : 'no'}</td>
    </tr>)}</tbody>
  </table>
}

export default function LearningScenes({ scene, run }) {
  if (!run) return <p>No run is loaded.</p>
  const frames = run.frames
  const words = run.input.sentence.split(' ')
  const roots = [...new Set(run.input.dictionary)]

  if (scene.id === 'input-output' || scene.id === 'expected-answer') {
    const shown = scene.id === 'input-output' ? frames[0] : frames[frames.length - 1]
    return <>
      <p>{SCENE_TEXT[scene.id]}</p>
      <SentenceStrip words={words} active={-1} outputs={shown.output} />
      <p>Result for the current input: <output>{run.result}</output></p>
    </>
  }

  if (scene.id === 'roots-set') {
    return <>
      <p>{SCENE_TEXT[scene.id]}</p>
      <ul aria-label="Root set">{roots.map(root => <li key={root}><code>{root}</code></li>)}</ul>
    </>
  }

  if (scene.id === 'prefix-search') {
    const steps = frames.filter(f => f.phase === 'prefix')
    if (!steps.length) return <p>No prefix is tested for the current input.</p>
    return <ol>{steps.map((item, index) => <li key={index}>
      <SentenceStrip words={words} active={wordIndexOf(frames, item)} outputs={item.output} />
      <PrefixTable prefixes={item.prefixes} />
      <p>{item.message}</p>
    </li>)}</ol>
  }

  if (scene.id === 'word-result') {
    const steps = frames.filter(f => f.phase === 'word')
    if (!steps.length) return <p>No word is replaced for the current input.</p>
    return <ol>{steps.map((item, index) => <li key={index}>
      <SentenceStrip words={words} active={index} outputs={item.output} />
      <p>{item.message}</p>
    </li>)}</ol>
  }

  if (scene.id === 'join-result') {
    const last = frames[frames.length - 1]
    return <>
      <p>{SCENE_TEXT[scene.id]}</p>
      <SentenceStrip words={words} active={-1} outputs={last.output} />
      <output aria-label="Joined sentence">{last.output.join(' ')}</output>
    </>
  }

  return <p>{SCENE_TEXT[scene.id] ?? ''}</p>
}
