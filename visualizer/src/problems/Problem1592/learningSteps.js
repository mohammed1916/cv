// Guided-story beats for Problem 1592. Pure JS: every number comes from the same run the walkthrough uses.

// One authored input per edge scene. None is copied from a problem statement, and none repeats the
// legacy examples in algorithm.js.
export const EDGE_EXAMPLES = [
  { sceneId: 'single-word', label: 'One word, padded', input: '  kettle  ' },
  { sceneId: 'no-spaces', label: 'No spaces at all', input: 'lamp' },
  { sceneId: 'leading-trailing', label: 'Spaces at both ends', input: ' ant bee' },
  { sceneId: 'remainder-last', label: 'One spare space', input: 'x  y  z ' },
  { sceneId: 'many-gaps', label: 'Gaps are words minus one', input: 'jay   kiwi  fig  ' },
  { sceneId: 'words-unchanged', label: 'Words stay in order', input: 'hi  there  you' },
]

const IMPLEMENTATION_WHY = {
  scan: 'Each character is classified before any word is placed.',
  share: 'This division is the only arithmetic in the solution.',
  build: 'Words are placed in order, with the same gap between each pair.',
  done: 'The output has the same length as the input, so no character was lost.',
}

const quoted = text => JSON.stringify(text)

function requirementBeat(id, run) {
  const { input, words, spaces, gap, extra, result } = run
  const gaps = words.length - 1
  switch (id) {
    case 'single-word':
      return words.length === 1
        ? `A single word has no gap next to it, so there is nothing to share. Every space in ${quoted(input)} trails the word. The result is ${quoted(result)}.`
        : `This input has ${words.length} words, so the single-word case does not apply. The gaps are shared instead.`
    case 'no-spaces':
      return spaces === 0
        ? `The input has no spaces, so there is nothing to redistribute. The result is the input unchanged: ${quoted(result)}.`
        : `This input has ${spaces} spaces, so the no-space case does not apply.`
    case 'leading-trailing':
      return `Spaces before the first word and after the last word count as spaces too. They are pooled with the spaces between words, then shared out. This input has ${spaces} spaces in total, counting both ends.`
    case 'remainder-last':
      return words.length > 1
        ? `When the spaces do not divide evenly, the extra spaces go after the last word. Here ${spaces} spaces over ${gaps} gaps gives ${gap} each with ${extra} left over. The result is ${quoted(result)}.`
        : `With one word there are no gaps, so no remainder is split. All spaces go to the end instead.`
    case 'many-gaps':
      return words.length > 1
        ? `Count gaps as words minus one, not as words. This text has ${words.length} words, so the division uses ${gaps} gaps. Each gap then gets ${gap} spaces.`
        : `With one word the gap count is zero, so the division is never done. The gap rule is skipped.`
    case 'words-unchanged':
      return `Only the spaces move; the words and their letters stay as they are. The words, in order, are ${quoted(words)}. Each must appear in the output in that same order.`
    case 'length-kept':
      return `The output must have exactly as many characters as the input. Moving spaces from the middle to the ends keeps the total count. Here the output has length ${result.length}, matching the input length ${input.length}.`
    case 'input-rules':
      return `The text has between 1 and 100 characters and uses only lowercase letters and spaces. It must contain at least one letter, so at least one word exists. Inputs outside these rules are rejected before the trace starts.`
    default:
      return null
  }
}

function textBeat(id, run) {
  const { input, words, spaces, gap, extra, result } = run
  const gaps = words.length - 1
  const TEXT = {
    'input-output': `The input is one line of lowercase letters and spaces that holds at least one word. The output keeps the same words in the same order, with the spaces redistributed. This text has ${words.length} words and ${spaces} spaces.`,
    goal: `The goal is to make the gaps between words as equal as possible. Any spaces that do not divide evenly go at the end of the line. The total number of characters stays the same, and the answer here is ${quoted(result)}.`,
    'count-first': 'Words and spaces can be handled separately. Count the spaces across the whole text, then take the words in order. The spaces you counted are exactly the total you must place.',
    'share-gaps': words.length > 1
      ? `Once you know the total spaces, divide them by the number of gaps. Here ${spaces} divided by ${gaps} gives ${gap} for each gap. Every gap then has the same size.`
      : 'With one word there are no gaps to divide by, so the division is skipped.',
    'remainder-end': words.length > 1
      ? `Division may leave a remainder, which is spaces that cannot form another equal gap. Put the remainder after the last word, so the earlier gaps stay equal. Here the remainder is ${extra}.`
      : `With one word, the whole count of ${spaces} spaces trails that word, which is the same rule.`,
    'round-robin': 'One option hands out spaces one at a time to each gap in turn, then starts again. The gaps end up within one space of each other. The leftover spaces land in the first gaps, though, so this order breaks the rule that leftovers go at the end. It is set aside.',
    'fractional-positions': 'Another option places each word at a computed fractional position across the full length, then rounds it. Rounding makes the gap sizes hard to guarantee exactly. The division-based plan needs no rounding at all. It is set aside.',
    'leftover-first-gap': 'A third option gives every gap the floor of the division, then adds the leftover to the first gap. That first gap ends up larger than the rest. The rule wants the leftover at the end, so this option is set aside.',
    'chosen-approach': 'The chosen approach counts the spaces, splits the words, and joins them with the floor gap. The leftover spaces are appended at the end. It makes one pass over the text plus one join, and it meets the rule for every valid input.',
  }
  return TEXT[id] ?? null
}

// Every non-execution scene yields at least one beat. Implementation scenes yield one beat per trace frame of their phase.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  if (['scan', 'share', 'build', 'done'].includes(scene.id)) {
    return run.frames
      .filter(frame => frame.phase === scene.id)
      .map(frame => ({
        title: scene.title,
        narration: `${frame.message} ${IMPLEMENTATION_WHY[scene.id]}`,
        step: frame,
      }))
  }
  const narration = requirementBeat(scene.id, run) ?? textBeat(scene.id, run)
  if (narration == null) return []
  return [{ title: scene.title, narration }]
}
