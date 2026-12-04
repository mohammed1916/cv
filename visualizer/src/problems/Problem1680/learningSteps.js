// Pure JS (no JSX) narration for the Problem 1680 guided story.
// Every beat is drawn from the same trace run that drives the walkthrough.

const MOD = 1000000007

// Authored inputs for the edge scenes. The visualizer examples below are drawn from this list.
export const EDGE_SCENE_INPUTS = {
  'first-number': 2,
  'three-to-four-bit': 8,
  'larger-modular-accumulation': 60,
}

export const EDGE_EXAMPLES = [
  { id: 'two-terms', label: 'Two terms', n: 2 },
  { id: 'last-three-bit', label: 'Last three-bit term', n: 7 },
  { id: 'four-bit-boundary', label: 'Four-bit boundary', n: 8 },
  { id: 'ends-on-power', label: 'Ends on a power of two', n: 16 },
  { id: 'five-terms', label: 'Five terms', n: 5 },
  { id: 'largest-n', label: 'Largest n in the visualizer', n: 60 },
]

const bits = i => i.toString(2)
const plural = (count, word) => `${count} ${word}${count === 1 ? '' : 's'}`
const frames = (run, phase) => run.frames.filter(f => f.phase === phase)
const find = (run, phase, i) => run.frames.find(f => f.phase === phase && f.snapshot.i === i)
const firstOf = (run, phase) => run.frames.find(f => f.phase === phase) ?? run.frames[0]
const lastAppend = run => frames(run, 'append').at(-1) ?? run.frames[0]

const beat = (scene, sentences, step) => ({ title: scene.title ?? scene.id, narration: sentences.join(' '), step })

// Each scene returns one or more beats: { title, narration, step }.
const SCENES = {
  'input-output': (run, scene) => [beat(scene, [
    `The input is one whole number n, and this run uses n = ${run.input}.`,
    'The output is the binary forms of 1 through n written end to end and read as one binary number.',
    `That number is reduced modulo ${MOD}, so the answer is always below the modulus.`,
  ], run.frames[0])],

  'expected-answer': (run, scene) => [beat(scene, [
    `For this run the final value is ${run.result}.`,
    'Each term is placed after the bits already on the tape, so the earliest number ends up in the highest bits.',
    'Because every step keeps only the remainder, the stored value stays below the modulus at every moment.',
  ], run.frames.at(-1))],

  'first-number': (run, scene) => {
    const f = find(run, 'append', 1) ?? run.frames[0]
    return [beat(scene, [
      'The first term is 1, which is binary 1.',
      'Nothing is on the tape before it, so the result starts at 0 and the append places 1 alone.',
      `After this step the result is ${f.snapshot.result} and the width is ${plural(f.snapshot.width, 'bit')}.`,
    ], f)]
  },

  'three-to-four-bit': (run, scene) => {
    const grow = find(run, 'grow', 8)
    if (!grow) {
      return [beat(scene, [
        `This run stops at n = ${run.input}, before the term 8 starts the four-bit block.`,
        `The widest term here has ${plural(bits(run.input).length, 'bit')}, so the four-bit switch does not happen in this run.`,
        'Set n to 8 or more to watch the width move from three bits to four bits.',
      ], run.frames.at(-1))]
    }
    const appended = find(run, 'append', 8)
    return [beat(scene, [
      'Term 7 is binary 111, the last three-bit term.',
      'Term 8 is binary 1000, a power of two with four bits, so the width grows from 3 to 4 here.',
      `Appending 8 shifts the running value left by 4 bits and adds 8 into the low bits, leaving ${appended.snapshot.result}.`,
    ], appended)]
  },

  'larger-modular-accumulation': (run, scene) => {
    const last = lastAppend(run)
    return [beat(scene, [
      'Each append multiplies the running value by a power of two and adds the term, so the true value grows very fast.',
      `Once it passes ${MOD}, the solver keeps only the remainder, which is the same remainder the full binary string would give.`,
      `For n = ${run.input} the stored result is ${last.snapshot.result}, which is never as large as the true concatenation.`,
    ], last)]
  },

  'no-leading-zeros': (run, scene) => {
    const f = run.frames.find(x => x.phase === 'append' && x.snapshot.i >= 2) ?? firstOf(run, 'append')
    return [beat(scene, [
      'Each term is written in its usual binary form, with no leading zeros.',
      'So 2 is 10 in two bits and 3 is 11 in two bits, and the width is the bit length of the term itself.',
      'That is why the width counter only needs to step when a new bit length begins.',
    ], f)]
  },

  'width-at-powers-of-two': (run, scene) => {
    const count = frames(run, 'grow').length
    return [beat(scene, [
      'A number is one bit longer than the number before it exactly when it is a power of two.',
      `Up to n = ${run.input} there ${count === 1 ? 'is' : 'are'} ${plural(count, 'width step')}, and each one is marked on the walkthrough.`,
      'Between two powers of two the width stays the same, so those terms need no change to the width.',
    ], firstOf(run, 'grow'))]
  },

  'order-is-fixed': (run, scene) => [beat(scene, [
    'Terms are appended in the order 1, 2, 3 up to n, and that order cannot change.',
    'Each later term sits in the low bits, so earlier terms are pushed further left as more arrive.',
    'Appending the same terms in a different order would place different bits in the high positions and give a different number.',
  ], find(run, 'append', 2) ?? run.frames[0])],

  'shift-not-decimal': (run, scene) => [beat(scene, [
    'A binary join moves the earlier bits left by the width of the new term, which is a shift of bits, not of decimal digits.',
    'For example, appending 5 (binary 101) shifts the running value left by 3 bits, because 5 has three bits.',
    'Multiplying by ten is the decimal shortcut, and it gives the wrong answer for a binary join.',
  ], find(run, 'append', 5) ?? run.frames[0])],

  'input-range': (run, scene) => [beat(scene, [
    'The visualizer accepts one whole number n from 1 to 60, so every frame stays readable on the tape.',
    `This run records one append frame for each of the ${run.input} terms, plus a width frame at each power of two.`,
    'At this size the powers of two are easy to count, so the width changes are easy to follow.',
  ], run.frames[0])],

  'two-operations': (run, scene) => [beat(scene, [
    'Appending a term does two things: the running value shifts left by the term width, then the term is added into the freed low bits.',
    'Shifting left by w bits multiplies by 2 to the power w, which makes room for exactly w bits.',
    'Adding the term then fills those low bits, because the term fits in w bits.',
  ], find(run, 'append', 3) ?? run.frames[0])],

  'modulo-keeps-remainder': (run, scene) => [beat(scene, [
    'The answer only needs the remainder, so reducing the running value after each step is allowed.',
    'Shifting and adding commute with taking a remainder, so reducing early gives the same final remainder as reducing at the end.',
    'For this visualizer range the widest shift is 6 bits, so every intermediate value fits safely in a JavaScript number.',
  ], lastAppend(run))],

  'counter-width': (run, scene) => [beat(scene, [
    'Instead of measuring the text of the whole string, the algorithm keeps one counter for the width.',
    'The counter goes up only when the current number is a power of two, because that is when its bit length grows by one.',
    'So the whole method needs one number for the width, one for the result, and one loop variable.',
  ], firstOf(run, 'grow'))],

  'build-string': (run, scene) => [beat(scene, [
    'The direct method writes every binary term into one long string, then reads that string as a binary number.',
    'It is correct for small n, but the string length grows with the total number of bits, so memory grows with n.',
    'The counter method avoids building the string at all.',
  ], run.frames.at(-1))],

  'bit-length-each-step': (run, scene) => [beat(scene, [
    'Another method computes the bit length of each term separately before shifting.',
    'That gives the same shifts as the counter, but it repeats the length calculation for every term.',
    'The counter avoids that repeated work, because the width changes only at powers of two.',
  ], firstOf(run, 'grow'))],

  'grouped-by-width': (run, scene) => [beat(scene, [
    'A third method groups terms by width: all terms with w bits form one block, and each one shifts by w.',
    'That block view is correct, but it needs a loop over widths on top of the loop over terms.',
    'The single loop with a counter reaches the same result with less bookkeeping.',
  ], run.frames.at(-1))],

  'chosen-approach': (run, scene) => [beat(scene, [
    'The chosen approach is a single loop with a width counter and a shift-and-add step.',
    'It writes each term in the order 1 to n, raises the width only at powers of two, and reduces modulo the prime at each step.',
    'It uses constant extra space and one update per term, which matches the frames in the walkthrough.',
  ], run.frames.at(-1))],
}

// Implementation scenes: one scene per trace phase. Each beat is one frame of that phase.
const PHASE_SCENES = {
  'phase-start': {
    phase: 'start',
    sentences: (f) => [f.message, 'The result begins at 0, and the width begins at 0 bits.', 'No term is on the tape yet.'],
  },
  'phase-grow': {
    phase: 'grow',
    sentences: (f) => [f.message, `The width counter now reads ${plural(f.snapshot.width, 'bit')}, because i is a power of two.`, 'The width changes only in this frame, so the other terms keep the same width.'],
  },
  'phase-append': {
    phase: 'append',
    sentences: (f) => [f.message, `Shift the result left by ${plural(f.snapshot.width, 'bit')}, add the term, and reduce modulo the prime.`, `The result is ${f.snapshot.result} after this step, which is the remainder of the join up to term ${f.snapshot.i}.`],
  },
  'phase-done': {
    phase: 'done',
    sentences: (f) => [f.message, 'The loop has visited every term, so the stored value is the answer.', 'Return this remainder as the final answer.'],
  },
}

export function getLearningSteps({ scene, run }) {
  if (!run || !run.frames?.length || !scene) return []
  const phaseScene = PHASE_SCENES[scene.id]
  if (phaseScene) {
    const matches = frames(run, phaseScene.phase)
    if (matches.length) return matches.map(f => beat(scene, phaseScene.sentences(f), f))
    return [beat(scene, [`This run has no ${phaseScene.phase} frame.`, 'The walkthrough skips this step for this input.'], run.frames[0])]
  }
  const build = SCENES[scene.id]
  return build ? build(run, scene) : []
}
