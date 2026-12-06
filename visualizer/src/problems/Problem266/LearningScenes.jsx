// Scenes for the guided story. Every picture is drawn from frames of the same run the walkthrough uses.
import { buildTrace, parseInput } from './algorithm.js'

// Used only when the learner's run never reaches a scene's frame (for example, no letter repeats).
const SAMPLE_TEXT = 'aabbc'

const SCENE_TEXT = {
  'start': 'The set of odd letters starts empty. Each letter we read will either join this set or leave it, so the set always records which letters have an odd count so far.',
  'read-letter': 'Read the next letter and update its count. Its count decides the next move: an odd count means the letter belongs in the set, and an even count means it has to leave.',
  'toggle-remove': 'This letter now has an even count, so it leaves the odd set. Removing it is what keeps the set a record of odd counts only.',
  'toggle-add': 'This letter now has an odd count, so it joins the odd set. Adding it is what records that this letter is currently unpaired.',
  'verdict': 'The loop has read every letter. A palindrome arrangement needs at most one letter with an odd count, which can sit in the centre, so the answer is whether the set has at most one letter.',
}

const SCENE_FRAME = {
  'start': frame => frame.phase === 'init',
  'read-letter': frame => frame.index >= 0,
  'toggle-remove': frame => frame.phase === 'remove',
  'toggle-add': frame => frame.phase === 'add',
  'verdict': frame => frame.phase === 'done',
}

const SCENE_TITLE = {
  'start': 'Start with an empty odd set',
  'read-letter': 'Read a letter and count it',
  'toggle-remove': 'Remove a letter with an even count',
  'toggle-add': 'Add a letter with an odd count',
  'verdict': 'Check the odd set',
}

const traceFor = text => buildTrace(parseInput(text))

// Finds the first matching frame in the run. If the run never reaches it, uses the sample run instead.
function pickFrame(run, test) {
  const own = run.frames.find(test)
  if (own) return { frames: run.frames, letters: run.input, frame: own }
  const sample = traceFor(SAMPLE_TEXT)
  return { frames: sample.frames, letters: sample.input, frame: sample.frames.find(test) }
}

function Tiles({ letters, index }) {
  if (!letters.length) return <p><em>empty string: nothing is read</em></p>
  return <div aria-label="String" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0' }}>
    {[...letters].map((char, i) => {
      const current = i === index
      const seen = i < index
      return <span key={i} style={{
        minWidth: 30, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6,
        border: '1px solid var(--border)', fontWeight: current ? 700 : 400,
        background: current ? 'var(--primary)' : seen ? 'var(--surface-muted, var(--surface))' : 'var(--surface)',
        color: current ? 'var(--on-primary, #fff)' : 'var(--text)', opacity: i > index ? 0.5 : 1,
      }}>{char}</span>
    })}
  </div>
}

function ParityBank({ counts, odd, highlight }) {
  const letters = Object.keys(counts).sort()
  if (!letters.length) return <p><em>no letters counted yet</em></p>
  const oddSet = new Set(odd)
  return <div aria-label="Letter counts" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', margin: '8px 0' }}>
    {letters.map(letter => {
      const isOdd = oddSet.has(letter)
      const hot = letter === highlight
      return <span key={letter} style={{
        padding: '4px 8px', borderRadius: 6, fontSize: 12, fontFamily: 'monospace',
        border: `1px solid ${isOdd ? '#f97316' : '#0ea5e9'}`,
        background: hot ? 'var(--primary)' : isOdd ? '#ffedd5' : '#f0f9ff',
        color: hot ? 'var(--on-primary, #fff)' : '#0f172a', fontWeight: isOdd || hot ? 700 : 400,
      }}>{letter}: {counts[letter]} {isOdd ? '(odd, in set)' : '(even, not in set)'}</span>
    })}
  </div>
}

function OddSetSize({ odd, allowed = 1 }) {
  return <p aria-label="Odd set size">Odd set holds <output>{odd.length}</output> letter(s){allowed !== null ? `; a palindrome needs at most ${allowed}.` : '.'}</p>
}

export default function LearningScenes({ scene, run }) {
  if (!run || !SCENE_FRAME[scene.id]) return null
  const { frame, letters } = pickFrame(run, SCENE_FRAME[scene.id])
  if (!frame) return null
  const usingSample = letters !== run.input
  const toggled = frame.char ?? null

  return <section aria-label={SCENE_TITLE[scene.id]} style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
    {usingSample && <p><small>Shown on a sample string because this input does not reach this step.</small></p>}
    <Tiles letters={letters} index={frame.index} />
    <ParityBank counts={frame.counts} odd={frame.odd} highlight={toggled} />
    <OddSetSize odd={frame.odd} allowed={scene.id === 'verdict' ? 1 : null} />
    {scene.id === 'verdict' && frame.compare && <p>
      <output>{frame.compare.left.value}</output> {frame.compare.op} <output>{frame.compare.right.value}</output>: {frame.compare.verdict}
    </p>}
    {frame.message && <p>{frame.message}</p>}
  </section>
}

// Narration beats for each scene. Frame-based scenes give one beat per matching frame of the run.
export function getLearningSteps({ scene, run }) {
  if (!run || !SCENE_FRAME[scene.id]) return []
  const frames = run.frames.filter(SCENE_FRAME[scene.id])
  if (!frames.length) return []
  return frames.map(frame => ({
    title: scene.title || SCENE_TITLE[scene.id],
    narration: `${SCENE_TEXT[scene.id]} ${frame.why || ''}`.trim(),
    frame,
  }))
}
