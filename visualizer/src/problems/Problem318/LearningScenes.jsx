// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
// Each letter-set picture shows the real 26-bit mask stored in the trace frame.

const LETTERS = 'abcdefghijklmnopqrstuvwxyz'

const SCENE_TEXT = {
  'input-output': 'The input is an object with a field words: a list of lowercase words. The output is the largest product of the lengths of two words that share no letter. If no such pair exists the answer is 0.',
  init: 'Start with an empty list of letter masks and a best product of 0. Nothing has been compared yet, so the best product is still 0.',
  encode: 'Each word is turned into a 26-bit mask. Bit k is set when the letter with index k appears in the word. Repeated letters do not change the mask, so a word is only its set of letters.',
  compare: 'Each pair (i, j) with i < j is checked by ANDing the two masks. A shared letter leaves a set bit, so the result is not zero and the pair is rejected. A zero result means the words are disjoint, and the product of their lengths can be a new best.',
  done: 'Every pair has been checked, so the best product is final. It is the largest product of lengths over all disjoint pairs, or 0 if none exists.',
}

const cellStyle = {
  width: 26, textAlign: 'center', fontFamily: 'monospace', borderRadius: 6, padding: '3px 0',
  border: '1px solid var(--border)',
}

// The 26 letters as a row. A set bit in mask is drawn filled; overlap bits use a second colour.
function LetterBits({ label, mask = 0, overlap = 0 }) {
  return <div aria-label={label} style={{ display: 'flex', flexWrap: 'wrap', gap: 3, margin: '6px 0' }}>
    {[...LETTERS].map((letter, bit) => {
      const set = ((mask >>> bit) & 1) === 1
      const shared = ((overlap >>> bit) & 1) === 1
      return <span key={letter} style={{
        ...cellStyle,
        fontWeight: set ? 700 : 400,
        background: shared ? 'var(--danger, #b91c1c)' : set ? 'var(--primary)' : 'var(--surface)',
        color: set || shared ? 'var(--on-primary, #fff)' : 'var(--text)',
        opacity: set ? 1 : 0.4,
      }}>{letter}</span>
    })}
  </div>
}

// The letters of a set, written out, e.g. "{a, c, e}".
const lettersOf = mask => `{${[...LETTERS].filter((_, bit) => ((mask >>> bit) & 1) === 1).join(', ')}}`

function InputOutput({ run }) {
  return <>
    <p>{SCENE_TEXT['input-output']}</p>
    <p>Words: <output>{run.input.words.join(', ')}</output></p>
    <p>Result for the current input: <output>{run.result}</output></p>
  </>
}

// Each step shows one word, its letter mask, and the words encoded so far.
function Encode({ run }) {
  const frames = run.frames.filter(frame => frame.phase === 'encode')
  return <>
    <p>{SCENE_TEXT.encode}</p>
    <ol>{frames.map((frame, k) => <li key={k}>
      <p>{frame.message}</p>
      <LetterBits label={`Mask for ${run.input.words[frame.activeWord]}`} mask={frame.masks[frame.activeWord]} />
      <p>{run.input.words[frame.activeWord]} has letters {lettersOf(frame.masks[frame.activeWord])}.</p>
    </li>)}</ol>
  </>
}

// Each pair shows both masks and their AND. Shared letters are the bits that survive the AND.
function Compare({ run }) {
  const frames = run.frames.filter(frame => frame.phase === 'compare' || frame.phase === 'accept')
  if (!frames.length) return <p>No pair is compared for this input.</p>
  return <>
    <p>{SCENE_TEXT.compare}</p>
    <ol>{frames.map((frame, k) => {
      const [i, j] = frame.pair
      const a = frame.masks[i]
      const b = frame.masks[j]
      const wi = run.input.words[i]
      const wj = run.input.words[j]
      return <li key={k}>
        <p>{frame.message}</p>
        <LetterBits label={`Mask for ${wi}`} mask={a} overlap={frame.overlap} />
        <LetterBits label={`Mask for ${wj}`} mask={b} overlap={frame.overlap} />
        <p>AND result: <output>{frame.overlap === 0 ? 'zero, disjoint' : `non-zero, shared ${lettersOf(frame.overlap)}`}</output></p>
        {frame.phase === 'accept' && <p>Product {frame.product} beats the previous best, so the best becomes {frame.best}.</p>}
      </li>
    })}</ol>
  </>
}

function Init({ run }) {
  const frame = run.frames.find(item => item.phase === 'init')
  return <>
    <p>{SCENE_TEXT.init}</p>
    <p>Starting best product: <output>{frame ? frame.best : 0}</output></p>
  </>
}

function Done({ run }) {
  return <>
    <p>{SCENE_TEXT.done}</p>
    <p>Final best product: <output>{run.result}</output></p>
  </>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id
  if (id === 'input-output') return <InputOutput run={run} />
  if (id === 'init') return <Init run={run} />
  if (id === 'encode') return <Encode run={run} />
  if (id === 'compare') return <Compare run={run} />
  if (id === 'done') return <Done run={run} />
  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}

const FRAME_SCENES = {
  init: frame => frame.phase === 'init',
  encode: frame => frame.phase === 'encode',
  compare: frame => frame.phase === 'compare' || frame.phase === 'accept',
  done: frame => frame.phase === 'done',
}

// One step per frame of the scene, with the narration written from the frame's own message.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  if (scene.id === 'input-output') return [{ title: scene.title, narration: SCENE_TEXT['input-output'] }]
  const test = FRAME_SCENES[scene.id]
  if (!test) return []
  const frames = run.frames.filter(test)
  return frames.map(frame => ({ title: scene.title, narration: `${SCENE_TEXT[scene.id]} ${frame.message}`, frame }))
}
