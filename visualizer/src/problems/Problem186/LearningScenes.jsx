// Guided-learning scenes for Problem 186. Every picture is drawn from the frames of the same run
// the walkthrough uses, so each tile row matches the array state at that code line.

const TEXT = {
  'input-output': 'The input is a character array holding words separated by single spaces. The output is the same array with the words in reverse order, and each word still spelled the same way. The change must happen in place.',
  'expected-answer': 'For the text "one two three" the answer is "three two one". The letters inside each word keep their order, and only the word order flips.',
  'req-in-place': 'The array is changed directly, so no second array of words is allowed. That is why the method below uses swaps only, with a constant amount of extra storage.',
  'intuition-two-reversals': 'Reversing the whole array moves the words into reverse order, but every word is now spelled backwards. Reversing each word a second time restores its spelling without changing the order.',
  'edge-one-word': 'A single word has no other word to swap with. The whole-array reversal and the per-word reversal cancel out for it, so the text comes back unchanged.',
  'edge-one-letter': 'A single character is a valid input with no spaces at all. The reversal of a one-character range does nothing, and the scan finds one word that ends at the end of the array.',
  'alt-split-and-join': 'Splitting the text into a list of words, reversing that list, and joining it again gives the right answer. It needs a new list of words, which uses extra space the problem does not allow.',
  'chosen-strategy': 'The chosen method makes two passes over the array with swaps only. Each character moves at most twice, so the time is O(n) and the extra space is O(1).',
}

// Scene id -> the trace frames that belong to that scene. Frames are the same objects the walkthrough uses.
const FRAME_FILTERS = {
  'impl-reverse-all': frame => frame.phase === 'reverseAll',
  'impl-scan': frame => frame.phase === 'scan',
  'impl-reverse-word': frame => frame.phase === 'reverseWord',
  'impl-done': frame => frame.phase === 'done',
}

const FRAME_TEXT = {
  'impl-reverse-all': 'Reverse the whole array first. The two pointers start at both ends and move inward, swapping as they go.',
  'impl-scan': 'Walk i to the next space (or the end). Each space marks the end of a word, so the word just passed is ready to be reversed.',
  'impl-reverse-word': 'Reverse the word that was just found, using the same two-pointer swaps inside its range only.',
  'impl-done': 'Every word has been reversed back to its own spelling, and the words now run in reverse order.',
}

const TITLES = {
  'input-output': 'Input and output',
  'expected-answer': 'Expected answer',
  'req-in-place': 'Change in place',
  'intuition-two-reversals': 'Why two reversals',
  'edge-one-word': 'Edge: one word',
  'edge-one-letter': 'Edge: one letter',
  'alt-split-and-join': 'Alternative: split and join',
  'chosen-strategy': 'Chosen strategy',
  'impl-reverse-all': 'Reverse all',
  'impl-scan': 'Find word boundaries',
  'impl-reverse-word': 'Reverse each word',
  'impl-done': 'Complete',
}

// Narration for one scene, one beat per frame where the scene draws a trace.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = FRAME_FILTERS[scene.id]
  if (filter) {
    return run.frames.filter(filter).map(frame => ({
      title: TITLES[scene.id] ?? scene.title,
      narration: `${FRAME_TEXT[scene.id]} ${frame.why}`,
      frame,
    }))
  }
  const text = TEXT[scene.id]
  return text ? [{ title: TITLES[scene.id] ?? scene.title, narration: text }] : []
}

// One array state: each cell shows its character and index, with pointers, the word range and the swapped cells marked.
function ArrayTiles({ frame }) {
  const inRange = index => frame.wordRange !== null && frame.wordRange !== undefined && index >= frame.wordRange[0] && index <= frame.wordRange[1]
  return <div aria-label="Character array" style={{ display: 'flex', flexWrap: 'wrap', gap: 4, margin: '8px 0' }}>
    {frame.arr.map((ch, index) => {
      const swapped = frame.swapped !== null && frame.swapped !== undefined && (index === frame.swapped[0] || index === frame.swapped[1])
      const pointer = [frame.left === index ? 'L' : '', frame.right === index ? 'R' : '', frame.i === index ? 'i' : '', frame.start === index ? 's' : ''].filter(Boolean).join(' ')
      return <span key={index} style={{
        display: 'inline-flex', flexDirection: 'column', alignItems: 'center', minWidth: 26, padding: '3px 4px',
        borderRadius: 6, border: '1px solid var(--border)', fontFamily: 'monospace',
        background: swapped ? 'var(--primary)' : inRange(index) ? 'var(--surface-muted, #f1f5f9)' : 'var(--surface)',
        color: swapped ? 'var(--on-primary, #fff)' : 'var(--text)', fontWeight: swapped ? 700 : 400,
      }}>
        <small style={{ minHeight: 12, fontSize: '0.7em' }}>{pointer || ' '}</small>
        <span>{ch === ' ' ? '␣' : ch}</span>
        <small style={{ fontSize: '0.7em', opacity: 0.7 }}>{index}</small>
      </span>
    })}
  </div>
}

// The default export draws the frame for the current beat, so the picture matches the code line being explained.
export default function LearningScenes({ scene, run }) {
  const filter = FRAME_FILTERS[scene.id]
  if (filter) {
    const frames = run.frames.filter(filter)
    if (!frames.length) return <p>This step does not run for the current input.</p>
    return <div>
      {frames.map((frame, index) => <div key={index} style={{ margin: '6px 0' }}>
        <ArrayTiles frame={frame} />
        <p style={{ margin: 0 }}>{frame.message}</p>
      </div>)}
      <p><small>L and R: swap pointers. s: word start. i: scan position. Highlighted: the swapped pair. Shaded: current word.</small></p>
    </div>
  }
  const text = TEXT[scene.id]
  if (!text) return null
  return <p>{text}</p>
}
