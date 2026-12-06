// Scenes for the guided story. Pictures and trace beats are drawn from the same run the walkthrough uses.

// Plain-language narration for the reasoning scenes. Each entry is a list of full sentences.
const TEXT = {
  'problem-goal': [
    'You are given a history of sentences, each with a count of how often it was typed before.',
    'As the user types characters, the system offers the three hottest sentences that start with the text typed so far.',
    'A # marks the end of a sentence, which saves it and raises its count by one.',
  ],
  'intuition-prefix-ranking': [
    'Reason first: every suggestion must start with the same characters as the prefix, so the prefix is the filter.',
    'Among the sentences that pass the filter, the ranking is by count from high to low, and equal counts fall back to text order.',
    'Only the first three of that ranking are shown, so the list stays short no matter how many sentences match.',
  ],
  'intuition-save-hotness': [
    'Reason first: a # is the only action that changes a count, so it is the only moment the ranking can shift.',
    'Saving a sentence adds one to its count, and every later prefix that matches it will rank it higher.',
    'After the save, the prefix is cleared, so the next sentence starts from nothing.',
  ],
  'alt-rescan-each-time': [
    'The simplest method rescans the whole history at every typed character and keeps the matches.',
    'It is correct, and with at most ten sentences and forty characters it is easy to check by hand.',
    'A trie would find the matches faster, but the rescan shows the same ranking with less machinery.',
  ],
}

// Trace scenes, keyed by the trace phase each one draws from.
const PHASE_OF_SCENE = { 'trace-setup': 'start', 'trace-input': 'input', 'trace-save': 'save', 'trace-done': 'done' }
const PHASE_NOTE = {
  start: 'The history is stored once, and every later suggestion reads from these counts.',
  input: 'The prefix only grows while letters are typed, so each suggestion list is a filter of the same history.',
  save: 'The count of the saved sentence changes here, and later suggestions use the new count.',
  done: 'Each character produced one list, and each # produced an empty list because it returns nothing.',
}

function traceNarration(frame, phase) {
  const extra = phase === 'input' && frame.matchCount !== undefined
    ? ` ${frame.matchCount} stored sentence(s) match the prefix in total.`
    : phase === 'save' && frame.hotness
      ? ` Its count goes from ${frame.hotness.before} to ${frame.hotness.after}.`
      : ''
  return `${frame.message}${extra} ${PHASE_NOTE[phase]}`
}

export function getLearningSteps({ scene, run }) {
  if (!scene) return []
  if (TEXT[scene.id]) return [{ title: scene.title, narration: TEXT[scene.id].join(' ') }]
  const phase = PHASE_OF_SCENE[scene.id]
  if (phase) {
    if (!run?.frames) return []
    const frames = run.frames.filter(frame => frame.phase === phase)
    if (!frames.length) {
      return [{ title: scene.title, narration: 'This input has no operation of this kind, so there is nothing to show here.' }]
    }
    return frames.map(frame => ({ title: scene.title, narration: traceNarration(frame, phase), frame }))
  }
  return [{ title: scene.title, narration: `${scene.title}.` }]
}

export default function LearningScenes({ scene, beat, run }) {
  if (!scene) return null
  const frame = beat?.frame
  if (frame) {
    return <>
      <p aria-label="Typed so far">Prefix: <code>{frame.typed || '(empty)'}</code>{frame.char ? <> after <code>{frame.char}</code></> : null}</p>
      {frame.phase === 'save' && frame.hotness && (
        <p role="status">Saved <strong>{frame.typed}</strong>: count {frame.hotness.before} to {frame.hotness.after}.</p>
      )}
      {frame.phase === 'input' && (
        <>
          <p>{frame.matchCount} stored sentence(s) match. Showing the top {frame.top.length}, hottest first.</p>
          <ol aria-label="Suggestions (hottest first)">
            {frame.top.map(([sentence, count]) => <li key={sentence}><code>{sentence}</code> (count {count})</li>)}
          </ol>
          {frame.top.length === 0 && <p role="status">No stored sentence starts with this prefix.</p>}
        </>
      )}
      {frame.phase === 'done' && <p role="status">Every character has been processed. Saves made: {frame.saveCount}.</p>}
      <p>{beat.narration}</p>
    </>
  }
  return <p role="status">{beat?.narration ?? 'Enter valid input to see this scene.'}</p>
}
