// Guided-story beats for 1702. Pure JS: every beat is drawn from the same trace the walkthrough uses,
// except the edge scenes, which trace their own authored input.
import { buildTrace, parseInput } from './algorithm.js'

// Authored edge inputs (JSON text, as the input box expects). Each edge scene owns one of them.
export const edgeExamples = {
  'edge-all-ones': '"1111"',
  'edge-single-zero': '"0"',
  'edge-all-zeros': '"000"',
  'edge-zero-first': '"0100"',
  'edge-leading-ones': '"110010"',
}

const IMPLEMENTATION_PHASE = { 'impl-scan': 'scan', 'impl-count': 'count', 'impl-place': 'place', 'impl-done': 'done' }

export function edgeRun(sceneId) {
  const text = edgeExamples[sceneId]
  return text ? buildTrace(parseInput(text)) : null
}

const single = (scene, narration, step) => [{ title: scene.title, narration, ...(step ? { step } : {}) }]

// Beats for requirement, edge and framing scenes. `run` is the current input, or the edge input for edge scenes.
function textBeats(scene, run) {
  const input = run.input
  const result = run.result
  const zeros = input.split('').filter(c => c === '0').length
  switch (scene.id) {
    case 'problem-input':
      return single(scene, `The input is one string of 0s and 1s, here "${input}" with ${input.length} characters. Each move rewrites two neighbouring characters. The goal is the largest string you can reach from it.`)
    case 'problem-goal':
      return single(scene, 'Strings are compared from the left, the way words are sorted. The first position where two strings differ decides the order. So a one in an earlier position always beats anything further right.')
    case 'req-goal':
      return single(scene, 'Both strings in a comparison have the same length, so the first differing character decides it. A zero placed early costs more than a zero placed late. The work is to push zeros as far right as the moves allow.')
    case 'req-moves':
      return single(scene, 'Move one turns a 00 pair into 10, so two zeros merge into one. Move two turns a 10 pair into 01, so a one slides right past a zero. Nothing else is allowed, so every reachable string comes from these two moves.')
    case 'req-length':
      return single(scene, 'Each move replaces two characters with two characters. The length of the string never changes. Only the number and positions of its zeros change.')
    case 'req-prefix':
      return single(scene, 'A move that touches a leading one would put a zero in front of it, which makes the string smaller. So the ones before the first zero stay exactly where they are. The answer begins with that same run of ones.')
    case 'req-merge':
      return single(scene, 'Repeated move-one steps merge zeros until only one zero is left. Move two lets a one slide right past that zero. So the single zero can be placed further right than its starting point.')
    case 'edge-all-ones':
      return single(scene, `"${input}" has no zero, so neither move can start. The result is the same string, ${result}. With nothing to change, the answer is the input itself.`)
    case 'edge-single-zero':
      return single(scene, `"${input}" holds exactly one zero and nothing to merge it with. Move two needs a 10 pair, and a lone zero has no one to its left to swap with. So the result is ${result}, unchanged.`)
    case 'edge-all-zeros':
      return single(scene, `"${input}" has ${zeros} zeros, and each 00 pair can merge into a single 10. Merging them leaves one zero, which the moves can push right. The largest reachable string is ${result}, with that single zero at index ${result.indexOf('0')}.`)
    case 'edge-zero-first':
      return single(scene, `"${input}" starts with a zero, so there is no leading run of ones. The three zeros gather into one, and it moves to index ${result.indexOf('0')}. The result is ${result}, with every other character a one.`)
    case 'edge-leading-ones':
      return single(scene, `"${input}" keeps its leading run of ones, which is ${input.indexOf('0')} characters long. The zeros after that run merge and move right. The result is ${result}.`)
    case 'intuition-prefix':
      return single(scene, 'Scan from the left until the first zero. Every one before that zero is already as large as it can be, so it is kept. The improvement starts at the first zero.')
    case 'intuition-merge':
      return single(scene, 'Two neighbouring zeros can become a one and a zero, so the zero count drops by one. Repeating this leaves a single zero. The merge is what lets the remaining zero move far to the right.')
    case 'intuition-place':
      return single(scene, `The lone zero should sit as far right as possible. Its position is the first zero index plus the zero count minus one, which is ${run.frames.find(f => f.phase === 'place')?.index ?? 'the same as the result'} for this input. Every character before it is a one, and every character after it is a one too.`)
    case 'alt-search':
      return single(scene, 'A safe approach explores every string the two moves can reach and keeps the largest one. It is correct because it checks everything. The number of reachable strings grows quickly with length, so it is only a reference for small inputs.')
    case 'alt-simulate':
      return single(scene, 'Another idea is to apply moves greedily, always picking one that makes the string larger. The trouble is knowing when to stop, because a greedy move can block a better later move. Without a proof, the simulation is easy to get wrong.')
    case 'alt-count':
      return single(scene, 'Count the zeros once and find the first zero, then write the answer by formula. This needs one scan and one count, so it runs in linear time with no list of states. It is the approach the solver uses.')
    case 'select-formula':
      return single(scene, 'Choose the formula: find the first zero, count all zeros, and place the lone zero at first + zeros - 1. It is one pass over the input and needs no search. The brute-force search stays only as a reference in the tests.')
    default:
      return single(scene, scene.title)
  }
}

// Each implementation scene narrates the trace frames of one phase. A missing frame gets a plain fallback.
function implementationBeats(scene, run) {
  const phase = IMPLEMENTATION_PHASE[scene.id]
  const frames = run.frames.filter(f => f.phase === phase)
  if (!frames.length) return single(scene, 'This step is not needed for the current input.')
  return frames.map(step => {
    let narration
    if (phase === 'scan') narration = step.index < 0
      ? `${step.message} Nothing can change, so the input is returned as it is.`
      : `${step.message} Every character before that index is a one, so it stays a one.`
    else if (phase === 'count') narration = `${step.message} Each of these zeros can merge into one, so only the total is needed.`
    else if (phase === 'place') narration = `${step.message} The zeros before it have merged into it, and every position after it is a one.`
    else narration = `${step.message} The result has the same length as the input, ${run.result.length} characters.`
    return { title: scene.title, narration, step }
  })
}

// Scenes shown by the story. Returns one or more beats; the scene's own title is used when nothing else fits.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  if (IMPLEMENTATION_PHASE[scene.id]) return implementationBeats(scene, run)
  if (edgeExamples[scene.id]) return textBeats(scene, edgeRun(scene.id))
  return textBeats(scene, run)
}
