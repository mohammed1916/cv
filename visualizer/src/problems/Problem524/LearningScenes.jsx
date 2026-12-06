// Guided story scenes for Problem 524. Every beat points at a real frame from buildTrace(run.input).
const phaseTitles = {
  init: 'Read the inputs',
  sort: 'Order the candidates',
  candidate: 'Try the next candidate',
  match: 'Match a letter',
  skip: 'Give up on this candidate',
  found: 'Keep the first full match',
  none: 'No candidate fits',
}

// Narration written for this problem: each line describes what the current frame shows.
function narrate(frame) {
  switch (frame.phase) {
    case 'init':
      return `We scan s = "${frame.s}" once for each candidate, starting with the longest word.`
    case 'sort':
      return 'Longest words come first, and equal lengths are alphabetical, so the first full match is also the smallest answer.'
    case 'candidate':
      return `Now we test "${frame.word}". Its letters must appear in s in the same order, though not necessarily next to each other.`
    case 'match':
      return `We found s[${frame.sIndex}] = '${frame.compare?.left?.value ?? ''}' for the next letter, so the word has ${frame.matched} matched letter(s) so far.`
    case 'skip':
      return `The walk through s ended with ${frame.matched} letter(s) of "${frame.word}" matched, so it cannot be formed. Move to the next candidate.`
    case 'found':
      return `Every letter of "${frame.word}" was matched in order. Earlier candidates were longer or tied, and they failed, so this is the answer.`
    case 'none':
      return 'Every candidate failed, so the answer is the empty string.'
    default:
      return frame.message ?? ''
  }
}

// Returns one beat per frame in order: {title, narration, frame}.
// The scene argument is accepted for the shared story interface; the beats depend only on the run's frames.
export function getLearningSteps({ scene, run } = {}) {
  const frames = run?.frames ?? []
  return frames.map(frame => ({
    title: phaseTitles[frame.phase] ?? frame.phase,
    narration: narrate(frame),
    frame,
  }))
}

// Scene for one beat: shows the current word, the matched positions in s and the sorted list.
export default function LearningScenes({ scene, beat, run }) {
  const frame = beat?.frame ?? run?.frames?.[0]
  if (!frame) return null
  const s = run?.input?.s ?? frame.s ?? ''
  const progress = frame.phase === 'match' || frame.phase === 'found' ? frame.matched : 0
  return <div aria-label={`Learning scene for ${scene?.id ?? 'problem 524'}`} style={{ display: 'grid', gap: 10 }}>
    <p><strong>{beat?.title ?? phaseTitles[frame.phase]}</strong></p>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
      {[...s].map((ch, index) => <span key={index} style={{
        fontFamily: 'monospace', padding: '3px 6px', border: '1px solid var(--border)', borderRadius: 4,
        background: index === frame.sIndex ? 'var(--primary)' : 'var(--surface2)',
        color: index === frame.sIndex ? 'var(--on-primary, #fff)' : 'var(--text)',
      }}><small>{index}</small> {ch}</span>)}
    </div>
    <div style={{ fontFamily: 'monospace' }}>
      Candidate: {frame.word ? [...frame.word].map((ch, index) => <span key={index} style={{ fontWeight: index < progress ? 700 : 400 }}>{ch}</span>) : 'none yet'}
    </div>
    <output aria-label="Answer so far">{frame.result === null ? 'Answer: pending' : `Answer: "${frame.result}"`}</output>
  </div>
}
