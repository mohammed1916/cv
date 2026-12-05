// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Six authored teaching inputs for the edge-case scenes. They are written for this lesson, not copied from any problem statement.
export const edgeExamples = {
  noLamps: { n: 3, lights: [], requirement: [0, 0, 0] },
  wideLamp: { n: 4, lights: [[3, 5]], requirement: [2, 1, 1, 1] },
  zeroRadius: { n: 3, lights: [[1, 0]], requirement: [0, 1, 0] },
  singleHouse: { n: 1, lights: [[0, 0]], requirement: [1] },
  stacked: { n: 3, lights: [[1, 0], [1, 0], [2, 1]], requirement: [0, 2, 2] },
  unmet: { n: 3, lights: [[0, 0], [2, 0]], requirement: [1, 2, 1] },
}

// Each edge-case scene names one authored example and the point it teaches.
const EDGE = {
  'edge-no-lamps': { example: 'noLamps', text: 'With no lamps, every house has brightness zero. Only houses whose requirement is zero meet it, so the count is the number of zero requirements.' },
  'edge-zero-requirement': { example: 'noLamps', text: 'A requirement of zero is always met, even when no lamp reaches the house. Those houses count without any light at all.' },
  'edge-clipped-radius': { example: 'wideLamp', text: 'The lamp at house 3 has a range of 5, which reaches far past the left end of the street. Its light is clipped to houses 0 through 3, so only real houses are updated.' },
  'edge-zero-radius': { example: 'zeroRadius', text: 'A lamp with range zero lights only the house it stands on. Its start and end are the same house, so the two marks sit on either side of that one cell.' },
  'edge-single-house': { example: 'singleHouse', text: 'With one house, the only lamp lights it because it stands on that house. The single brightness value is compared once with the requirement.' },
  'edge-stacked-lamps': { example: 'stacked', text: 'Two lamps on house 1 each add one to its brightness, so house 1 reaches 3 with the wider lamp. Lamps add together and never cancel.' },
  'edge-unmet-requirement': { example: 'unmet', text: 'House 1 is not lit at all, so its brightness is zero while its requirement is two. A house is counted only when its brightness is at least its requirement.' },
  'edge-lamp-at-end': { example: 'stacked', text: 'The lamp at house 2 with range 1 would reach house 3, which does not exist. Its right side is clipped at the last house, so the -1 mark lands just past the street.' },
}

const TEXT = {
  'input-output': 'The input is an object with n, a list of lamps, and a requirement for each house. Each lamp is a pair [position, range] that lights every house within range of it, and houses are numbered 0 to n minus 1. The output is the number of houses whose brightness is at least their requirement.',
  'expected-answer': 'For the current input, the visualizer computes the brightness of every house and compares it with the requirement. The answer is a single count.',
  'brightness-rule': 'A house is lit by a lamp when its position lies within the lamp’s range, and the range is clipped to the street. Brightness is the number of lamps lighting that house. A house counts only when its brightness is at least its requirement.',
  'marks-not-cells': 'Filling every lit house for every lamp repeats work when ranges overlap. Instead, record two marks per lamp: plus one where its light starts and minus one just after it ends.',
  'prefix-running-sum': 'Adding the marks from left to right gives each house’s brightness. The running sum turns the plus and minus marks into the number of lamps lighting that house.',
  'compare-requirement': 'Once a house has its brightness, the check is a single comparison with its requirement. Count each house where the brightness is at least the requirement.',
  'per-lamp-fill': 'The direct method fills every lit house into a brightness array, one lamp at a time. Wide lamps repeat work over the same houses, so the cost grows with lamps times street length.',
  'per-house-scan': 'Another method asks, for each house, how many lamps reach it. That check repeats across all lamps, which is also lamps times street length work.',
  'difference-array': 'The difference array does the same job with two marks per lamp and one sweep over the street. The work is about the street length plus the number of lamps.',
  'chosen-strategy': 'Use the difference array with a prefix sum. One pass places the marks and one pass sweeps them, so the work is linear in the street length plus the lamp count.',
  'impl-setup': 'Create a difference array with one extra cell past the street end. That extra cell gives a lamp’s minus mark a place just after its last house.',
  'impl-mark': 'For each lamp, clip its start and end to the street, then add one at the start and subtract one just after the end. Each lamp costs exactly two updates.',
  'impl-sweep': 'Walk the houses from left to right, adding each mark to a running brightness. Then compare that brightness with the house’s requirement.',
  'impl-result': 'Return the number of houses whose brightness met the requirement. Every house was visited exactly once during the sweep.',
}

const PHASE_WHY = {
  setup: 'Start the difference array before any lamp is read.',
  mark: 'Clip this lamp to the street and place its two marks.',
  sweep: 'Add the mark at this house to the running brightness, then compare.',
  done: 'Every house has been checked, so the count is final.',
}

const PHASE_FOR_SCENE = { 'impl-setup': 'setup', 'impl-mark': 'mark', 'impl-sweep': 'sweep', 'impl-result': 'done' }

const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length

// One beat per frame for the implementation scenes and the walkthrough; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  if (scene.source === 'algorithm-trace') {
    if (!run) return []
    return run.frames.map(step => ({ title: step.phase, narration: `${PHASE_WHY[step.phase]} ${step.message}`, step }))
  }
  const phase = PHASE_FOR_SCENE[scene.id]
  if (phase) {
    if (!run) return []
    const steps = run.frames.filter(frame => frame.phase === phase)
    return steps.map(step => ({ title: scene.title, narration: `${TEXT[scene.id]} ${step.message}`, step }))
  }
  if (EDGE[scene.id]) {
    const example = edgeExamples[EDGE[scene.id].example]
    return [{ title: scene.title, narration: EDGE[scene.id].text, example, result: buildTrace(example).result }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}

export { TEXT, EDGE, sentences }
