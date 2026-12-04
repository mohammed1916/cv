// Pure JavaScript: the narration for every guided scene. Implementation beats come from the trace frames.

// Authored edge inputs, one per edge scene. Each also appears in the examples list in algorithm.js.
export const edgeExamples = {
  'four-tail': '"7-2-9-6"',
  'three-tail': '"3-14-159"',
  'two-tail': '"6 5 0 3 1"',
  'minimum-digits': '"30"',
  'separator-runs': '"--4 - 8 -- 1"',
  'no-singleton': '"1-2-3-4-5-6-7"',
}

const IMPLEMENTATION = ['clean', 'triples', 'tail', 'done']

const SCENE_TEXT = {
  'input-output': [
    'The input is a phone number string made of digits, spaces and dashes.',
    'The output is the same digits regrouped into blocks of two or three, joined by dashes.',
  ],
  'expected-output': [
    'The digits keep their order, and nothing is added or removed.',
    'Only the placement of the dashes changes.',
  ],
  'separators-removed': [
    'Spaces and dashes are only separators, so they are dropped before any grouping.',
    'Block sizes count digits only, so a dash in the input never decides where a block ends.',
  ],
  'block-size-limit': [
    'Every block holds two or three digits.',
    'A block never holds more than three, and it never holds a single digit.',
  ],
  'no-singleton': [
    'The cutting loop stops once four or fewer digits remain, so the leftover is 2, 3 or 4 digits.',
    'A leftover of one digit is impossible, so no lone block can appear at the end.',
  ],
  'four-tail': [
    'Four leftover digits are split into two blocks of two, never a block of three and a single.',
    'The first pair takes the first two digits and the second pair takes the last two.',
  ],
  'three-tail': [
    'Three leftover digits form one block of three.',
    'Nothing is split, because a block of three is already allowed.',
  ],
  'two-tail': [
    'Two leftover digits stay together as one block of two.',
    'They are not split, since a block of one would break the rule.',
  ],
  'minimum-digits': [
    'The input always has at least two digits, so the result is never empty.',
    'Two digits are a single block, and the loop and tail rules leave them alone.',
  ],
  'separator-runs': [
    'Several spaces or dashes in a row all disappear, so they cannot create empty blocks.',
    'A separator at the start or the end is also dropped, and it never reaches the output.',
  ],
  'greedy-idea': [
    'Read the digits from the front and cut off a block of three each time.',
    'Each cut leaves the rest in the same order, so the loop is simple to repeat.',
  ],
  'why-triples': [
    'Blocks of three are the largest allowed, so cutting them first uses the fewest blocks.',
    'The loop only cuts while more than four digits remain, which keeps a tail that can still be split.',
  ],
  'tail-rule': [
    'Only the final two to four digits need special handling.',
    'Four becomes two pairs, while three and two each stay as one block.',
  ],
  'cut-from-back': [
    'Take triples from the end instead, while more than four digits remain.',
    'The leftover then sits at the front, and it must still be 2, 3 or 4 digits to avoid a lone digit.',
  ],
  'insert-then-fix': [
    'Insert a dash after every three digits, then repair the last blocks if one ends with a single digit.',
    'This works, but it moves characters around more than the grouping needs.',
  ],
  'chunk-then-repair': [
    'Chunk the digits into triples from the front, then fix a final single digit.',
    'A repair moves one digit from the previous triple, which is the same idea as the tail rule written after the fact.',
  ],
  'chosen-approach': [
    'The chosen method cuts triples from the front while more than four digits remain, then handles the tail.',
    'It takes one pass to clean, one pass to cut and one join, so the work is O(n).',
  ],
}

const FRAME_TEXT = {
  clean: [
    'Start by removing every space and dash from the input.',
    'The rest of the algorithm only ever sees these digits.',
  ],
  triples: [
    'While more than four digits remain, the first three are cut off as one block.',
    'The loop repeats until four or fewer digits are left.',
  ],
  tail: [
    'Only the leftover digits are handled now, and there are two to four of them.',
    'This step decides the last block or blocks.',
  ],
  done: [
    'All blocks are complete, and they are joined in order with dashes.',
    'That joined string is the answer.',
  ],
}

const sceneTitle = scene => scene.title || scene.id

// Each scene yields at least one beat. The text stays in 2 to 4 sentences.
export function getLearningSteps({ scene, run } = {}) {
  const id = scene?.id
  if (IMPLEMENTATION.includes(id)) {
    const frames = (run?.frames ?? []).filter(frame => frame.phase === id)
    if (!frames.length) {
      return [{ title: sceneTitle(scene), narration: 'This phase does not run for the current input. The next scene shows the phase that does. Use Next to continue.', step: null }]
    }
    return frames.map(step => ({
      title: sceneTitle(scene),
      narration: [...FRAME_TEXT[id], step.message].join(' '),
      step,
    }))
  }
  const lines = SCENE_TEXT[id]
  if (!lines) return [{ title: sceneTitle(scene), narration: scene?.description || 'This step describes the next part of the method.', step: null }]
  const extra = run ? (id === 'expected-output' || id === 'input-output' ? ` For this input the digits ${run.digits} become ${run.result}.` : '') : ''
  return [{ title: sceneTitle(scene), narration: `${lines.join(' ')}${extra}`, step: null }]
}
