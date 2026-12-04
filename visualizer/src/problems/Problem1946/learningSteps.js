// Pure teaching logic for the guided story. No JSX here: scenes are built from authored examples and the same trace the walkthrough uses.
import { buildTrace } from './algorithm.js'

const identity = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]

// Authored examples (not taken from any statement). Each one isolates a behaviour the edge scenes describe.
export const edgeExamples = {
  noRaise: { num: '9081', change: identity },
  single: { num: '0', change: [5, 1, 2, 3, 4, 5, 6, 7, 8, 9] },
  zeroStart: { num: '0470', change: [6, 1, 2, 3, 8, 5, 6, 7, 8, 9] },
  stopDecrease: { num: '3427', change: [0, 1, 2, 3, 9, 5, 6, 1, 8, 9] },
  equalMapping: { num: '1313', change: [0, 2, 2, 3, 4, 5, 6, 7, 8, 9] },
  longest: { num: '208190420713', change: [4, 9, 1, 6, 0, 3, 8, 2, 5, 7] },
}

export const expectedAnswers = {
  noRaise: '9081',
  single: '5',
  zeroStart: '6876',
  stopDecrease: '3927',
  equalMapping: '2323',
  longest: '248190420713',
}

const beat = (title, narration, step) => (step ? { title, narration, step } : { title, narration })

// The digit at a position and its image under the map, read from the run's input.
function pair(run, i) {
  const digit = Number(run.input.num[i])
  return { digit, image: run.input.change[digit] }
}

// One beat per trace frame of a phase: each beat is one operation, narrated from its own frame.
function frameBeats(run, phase) {
  return run.frames.filter(frame => frame.phase === phase).map(frame => {
    if (phase === 'find') {
      const { digit, image } = pair(run, frame.i)
      const verdict = image > digit
        ? `The map raises ${digit} to ${image}, so the block starts here and the scan stops.`
        : `The map gives ${image}, which does not raise ${digit}, so the scan moves on.`
      return beat(`Scan position ${frame.i}`, `We read the digit at position ${frame.i} and look up its image. ${verdict}`, frame)
    }
    if (phase === 'mutate') {
      const { digit, image } = pair(run, frame.i)
      if (image < digit) return beat(`Stop at position ${frame.i}`, `Digit ${digit} would drop to ${image}. The block ends before this position. Later improvements are ignored.`, frame)
      return beat(`Replace position ${frame.i}`, `Position ${frame.i} is inside the block, so digit ${digit} becomes ${image}. The block keeps going because the map does not lower it.`, frame)
    }
    return beat('Result', `The block is finished and the number is ${frame.result}. ${frame.mutated.length} digit(s) were changed.`, frame)
  })
}

const requirementBeats = {
  'req-one-block': () => [beat('One block only', 'We may change at most one contiguous block of digits. Every digit in the block uses the same map, and the block cannot be split.')],
  'req-digit-map': () => [beat('Digits map one by one', 'Each digit d is replaced by change[d], which is a digit from 0 to 9. The map can raise, keep, or lower a digit.')],
  'edge-no-raise': () => {
    const { noRaise } = edgeExamples
    return [beat('Edge: no digit can improve', `For ${noRaise.num}, no digit is raised by the map, so the answer is the input ${expectedAnswers.noRaise}. Changing nothing is allowed.`)]
  },
  'edge-stop-decrease': () => [beat('Edge: stop before a decrease', `For ${edgeExamples.stopDecrease.num}, the block begins at the raised 4. The next digit 2 is kept, and digit 7 would drop, so the block stops. The later changes are ignored, and the answer is ${expectedAnswers.stopDecrease}.`)],
  'edge-zero-start': () => [beat('Edge: mutation begins with a zero', `For ${edgeExamples.zeroStart.num}, the first digit 0 maps to 6, which is a raise. The block starts at position 0 and keeps going, so the answer is ${expectedAnswers.zeroStart}.`)],
  'edge-equal-mapping': () => [beat('Edge: equal mapping keeps the block', `For ${edgeExamples.equalMapping.num}, the digit 3 maps to itself. An equal mapping does not lower a digit, so the block continues and the answer is ${expectedAnswers.equalMapping}.`)],
  'edge-single-digit': () => [beat('Edge: single digit', `For a single digit ${edgeExamples.single.num}, the map gives ${expectedAnswers.single}. One position is enough to form the block.`)],
  'edge-longest': () => [beat('Edge: longest allowed number', `For ${edgeExamples.longest.num}, the zero at position 1 maps to 4, so the block starts there. The digit 8 at position 2 maps to 5, which is a drop, so the block stops and the answer is ${expectedAnswers.longest}.`)],
}

const intuitionBeats = {
  'intuition-first-raise': run => [beat('Start at the first raise', `Only the first raised digit can benefit most, because it is the leftmost digit that the map increases. The input has ${run.input.num.length} digit(s).`)],
  'intuition-keep-going': () => [beat('Keep going while no digit drops', 'After the block starts, every digit it touches should be mapped to a value that is not smaller. Equal mappings are harmless, so they do not end the block.')],
  'intuition-stop-at-drop': () => [beat('A drop ends the block for good', 'A digit that the map lowers would make the number smaller at a high position. Continuing past it cannot repair that loss, so the block stops there.')],
}

const alternativeBeats = {
  'alt-brute-blocks': () => [beat('Try every block', 'Try every contiguous block, apply the map inside it, and keep the largest number. This is correct, but it checks O(n²) blocks and each costs O(n).')],
  'alt-start-each-position': () => [beat('Extend from every start', 'Start at each position and extend while the map does not lower a digit. This is O(n²) in the worst case and reuses the same stopping rule.')],
  'alt-map-every-digit': () => [beat('Map every digit', 'Mapping every digit independently breaks the one-block rule. A drop in the middle could be skipped, which is not allowed, so this shortcut is wrong.')],
}

const selectionBeats = {
  'chosen-strategy': () => [beat('Greedy from the first raise', 'Scan for the first raised digit, then mutate forward until a digit would drop. This is one pass after the start, so it runs in O(n) time.')],
}

const implementationBeats = {
  find: run => frameBeats(run, 'find'),
  mutate: run => {
    const beats = frameBeats(run, 'mutate')
    return beats.length ? beats : [beat('No block to mutate', 'No position was raised by the map, so this stage does nothing and the input is returned.')]
  },
  done: run => frameBeats(run, 'done'),
}

export function getLearningSteps({ scene, run }) {
  const id = scene.id
  if (id === 'input-output') return [beat('Input and output', `Input: a digit string num and a map change of ten digits. Output: the largest number after one block is mutated. The current input is ${run.input.num}.`)]
  if (id === 'expected-answer') return [beat('Expected answer', `For the current input, the answer is ${run.result}. Read the walkthrough to see each operation that produces it.`)]
  if (requirementBeats[id]) return requirementBeats[id](run)
  if (intuitionBeats[id]) return intuitionBeats[id](run)
  if (alternativeBeats[id]) return alternativeBeats[id](run)
  if (selectionBeats[id]) return selectionBeats[id](run)
  if (implementationBeats[id]) return implementationBeats[id](run)
  return []
}
