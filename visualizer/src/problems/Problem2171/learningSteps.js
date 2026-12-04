// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Authored teaching inputs for the edge-case scenes. They are invented here, not copied from any problem statement.
export const edgeExamples = {
  single: [7],
  equal: [3, 3, 3],
  oneSmall: [1, 5, 5],
  huge: [1, 1, 1, 20],
  pair: [2, 2, 9, 9],
  distinct: [1, 2, 3, 4],
}

// Which authored example each edge-case scene shows. Scenes without an entry are text-only.
export const EDGE_EXAMPLE = {
  'edge-single-bag': 'single',
  'edge-equal-bags': 'equal',
  'edge-one-small-bag': 'oneSmall',
  'edge-huge-bag': 'huge',
  'edge-pair-equal': 'pair',
  'edge-distinct-sizes': 'distinct',
}

// Implementation scenes draw their beats from the trace frames whose phase matches.
const IMPLEMENTATION = {
  'sort-beans': { phase: 'start', lead: 'Sorting puts the bags in size order, so each bag size can serve as the target.' },
  'try-target': { phase: 'try', lead: 'Each sorted size is tried as the target x, and the bags from that index onward keep x beans.' },
  'return-best': { phase: 'done', lead: 'When every target has been tried, the smallest removal is the answer.' },
}

const TEXT = {
  'input-output': 'The input is a JSON array of one to twelve bags, each holding from one to twenty beans. The output is the fewest beans that must be removed so every bag still holding beans has the same count.',
  'expected-answer': 'The answer is a single number of beans to remove. It is the smallest removal over every possible common size.',
  'bag-rule': 'Every bag that still holds beans must end with the same count. A bag may be emptied entirely, which removes all of its beans and leaves it out of the comparison.',
  'edge-empty-input': 'The problem needs at least one bag. The visualizer rejects an empty array before any step runs, so there is no target to try.',
  'edge-cap-twelve': 'The visualization accepts at most twelve bags, each from one to twenty beans. Those limits keep every trace short enough to inspect. The method itself does not change at the limit.',
  'sorted-targets': 'After sorting, every bag size is a possible common count. Only sizes that some bag already holds need to be tried, because a target between two sizes is never cheaper.',
  'total-and-kept': 'If the target is x and the bags that keep x beans are counted, the removal is the total minus x times that count. The total is fixed, so only the kept part changes.',
  'try-every-size': 'Trying each sorted size as the target gives one cost per bag. The smallest of those costs is the answer.',
  'try-every-value': 'One simple method tries every value from one to twenty as the target. It is correct, and its work grows with the value limit times the number of bags.',
  'try-every-bag-size': 'Trying each bag size and recounting the kept bags each time is also correct. Each recount scans every bag, so the work grows with the square of the number of bags.',
  'sorted-suffix-scan': 'Sorting once lets each target use the count of bags from its position onward. Each candidate then costs one step, so the work is dominated by the sort.',
  'chosen-strategy': 'Sort the bags, then try each sorted size as the target using the count of bags from that position onward. This is the approach the visualization follows.',
}

const EDGE = {
  'edge-single-bag': 'A single bag already has one size, so every nonempty bag matches. Nothing needs to be removed.',
  'edge-equal-bags': 'When every bag holds the same count, the condition already holds. Targeting that count keeps every bag whole.',
  'edge-one-small-bag': 'Here one small bag holds fewer beans than the rest. Emptying that bag and keeping the two bags of five is cheaper than shrinking both fives.',
  'edge-huge-bag': 'One huge bag can be kept whole when the small bags are few. Emptying the three bags of one bean costs three, which is cheaper than trimming the huge bag down to one.',
  'edge-pair-equal': 'Two bags of two and two bags of nine. Target nine keeps eighteen beans and removes four, which beats target two.',
  'edge-distinct-sizes': 'Four different sizes: one, two, three and four. Targets two and three both keep six beans and remove four, and no other target does better.',
}

// The scene text, plus the authored example's answer when the scene has one.
function edgeBeat(scene) {
  const text = EDGE[scene.id] ?? TEXT[scene.id] ?? scene.title
  const key = EDGE_EXAMPLE[scene.id]
  if (!key) return text
  const beans = edgeExamples[key]
  return `${text} For ${JSON.stringify(beans)} the answer is ${buildTrace({ beans }).result}.`
}

// One beat per frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const implementation = IMPLEMENTATION[scene.id]
  if (implementation) {
    const steps = run ? run.frames.filter(frame => (frame.kind ?? frame.phase) === implementation.phase) : []
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: `${implementation.lead} ${step.message}`, step }))
    return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
  }
  if (EDGE[scene.id] || EDGE_EXAMPLE[scene.id] || scene.id === 'edge-empty-input' || scene.id === 'edge-cap-twelve') {
    return [{ title: scene.title, narration: edgeBeat(scene) }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
