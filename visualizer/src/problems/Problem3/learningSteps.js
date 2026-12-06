// Pure scene-to-beat mapping for the guided story. Kept free of JSX so the node test can import it directly.

// Authored teaching inputs for the edge-case scenes. They are not copied from any problem statement.
export const edgeExamples = {
  single: 'q',
  repeatedSame: 'vvvv',
  empty: '',
  outsideWindow: 'abba',
  caseAndSpaces: 'aA b',
  digits: '1213',
}

// Independent teaching helper: the longest run of distinct characters, found by checking every window.
export function longestDistinct(s) {
  let best = 0
  let bestText = ''
  for (let i = 0; i < s.length; i++) {
    for (let j = i; j < s.length; j++) {
      const piece = s.slice(i, j + 1)
      if (new Set(piece).size !== piece.length) break
      if (piece.length > best) { best = piece.length; bestText = piece }
    }
  }
  return { length: best, text: bestText }
}

// Trace phases that each implementation scene draws from.
const PHASE_OF_SCENE = {
  'impl-init': 'init',
  'impl-check-right': 'check_right',
  'impl-check-collision': 'check_collision',
  'impl-move-left': 'move_left',
  'impl-update-map': 'update_map',
  'impl-update-max': 'update_max',
  'impl-skip-max': 'skip_max',
  'impl-done': 'done',
}

const TEXT = {
  'input-output': 'The input is a string of characters, up to 40 of them drawn in this visual. The output is one integer: the length of the longest contiguous piece of the string that has no repeated character. Spaces and symbols are characters too.',
  'expected-answer': 'For the example string on screen, the answer is the length of its longest window with all characters distinct. Read the answer first, then check it against each step of the walkthrough.',
  'rule-no-repeat': 'A window is a contiguous piece of the string. It is valid only when no character appears twice inside it. The goal is the longest valid window, and the answer is its length, not its text.',
  'edge-single-char': 'A one-character string is its own longest window. Nothing can repeat, so the answer is 1. Every algorithm must handle this case without special treatment.',
  'edge-repeated-adjacent': 'When the same character repeats right next to itself, no window can hold both copies. Each new copy forces the left side to move forward. The answer is 1 for a string made of one repeated character.',
  'edge-empty': 'An empty string has no characters, so no window exists. The answer is 0. The algorithm still needs its starting values, but it reads nothing.',
  'edge-outside-window': 'A repeated character whose earlier copy lies before the left side is not a collision. Moving left backward would shrink a valid window for no reason. The left side only moves forward, and only when the earlier copy is inside the window.',
  'edge-case-and-spaces': 'Uppercase and lowercase letters are different characters, and a space is a character too. In this example every character is distinct, so the whole string is the answer.',
  'edge-all-distinct': 'When no character repeats, the whole string is one valid window. The answer is its full length, and the left side never moves.',
  'edge-longest-last': 'The longest window can end at the last character, so the answer is only final after the last read. The best length is updated during the scan, so the final character still counts. Stopping one character early would give a wrong answer.',
  'edge-digits-reset': 'A repeat in the middle of the string moves the left side just past the earlier copy. The window then restarts from there and can grow again. This reset is the whole idea of the sliding window.',
  'intuition-window-grows': 'Think of a window that slides across the string from left to right. It grows by one character on each step, as long as the new character is new inside the window. The window never needs to be rebuilt from scratch.',
  'intuition-last-seen': 'For each character, remember the index where it was last seen. That single number tells you whether the character is inside the current window. A lookup replaces a scan of the whole window.',
  'intuition-left-forward': 'When a character repeats inside the window, the left side jumps to one past its last index. Positions only move forward, so each character is passed over at most once. The answer is the largest window length seen during the scan.',
  'alt-brute-force': 'The simplest method tries every substring and checks whether its characters are distinct. This is correct but slow, because each start and end pair is checked from scratch. For a string of length n the checks grow quickly with n.',
  'alt-shrink-set': 'A set can track the characters inside the window. When a repeat appears, remove characters from the left one at a time until the repeat is gone. Each character enters and leaves the set once, so the scan is linear.',
  'alt-last-seen-jump': 'A map of last-seen indices lets the left side jump directly past the earlier copy in one step. No characters need to be removed one by one. Each character is read once, so the scan is linear.',
  'select-last-seen-jump': 'The chosen method is the last-seen jump. It needs one pass, one map lookup per character, and only a few integer variables. The set-based shrink is also linear, but it removes characters one at a time.',
  'walkthrough-note': 'The complete trace below replays every operation on the example string. Each frame shows the same state the algorithm holds at that point.',
}

const IMPLEMENTATION_TEXT = {
  'impl-init': 'Start with an empty map of last positions, left equal to zero and max_len equal to zero. These starting values describe the empty window before any character is read.',
  'impl-check-right': 'The right pointer reads the next character of the string. The window will try to grow to include it.',
  'impl-check-collision': 'The map is checked for this character. A collision happens only when its earlier index is at or after left, which means it lies inside the window.',
  'impl-move-left': 'Left moves to one past the earlier copy, which removes that copy from the window. The window now contains no repeat.',
  'impl-update-map': 'The current index is recorded for this character. A later repeat can then find this position.',
  'impl-update-max': 'The window from left to right has a length larger than the best so far. The best length is updated to this new value.',
  'impl-skip-max': 'The window length does not beat the best so far. The best length stays the same and the scan continues.',
  'impl-done': 'Every character has been read. The best window length is final, and it is the answer.',
}

// Trace frames for a phase, with narration built from each frame's reason and message.
function phaseBeats(scene, run) {
  const phase = PHASE_OF_SCENE[scene.id]
  const frames = run.frames.filter(frame => frame.phase === phase)
  return frames.map(step => ({ title: scene.title, narration: `${step.why ?? ''} ${step.message ?? ''}`.trim(), step }))
}

// One beat per trace frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  if (PHASE_OF_SCENE[scene.id]) {
    if (!run) return []
    const beats = phaseBeats(scene, run)
    if (beats.length) return beats
    return [{ title: scene.title, narration: `${IMPLEMENTATION_TEXT[scene.id]} This input does not reach this step, so it is skipped for this example.` }]
  }
  if (scene.source === 'algorithm-trace') {
    if (!run) return []
    return run.frames.map(step => ({ title: scene.title, narration: `${step.why ?? ''} ${step.message ?? ''}`.trim(), step }))
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? IMPLEMENTATION_TEXT[scene.id] ?? scene.title }]
}
