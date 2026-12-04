// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Authored teaching inputs. None is copied from a LeetCode statement. Six entries at most.
export const edgeExamples = {
  single: { plantTime: [1], growTime: [1] },
  growthOutlasts: { plantTime: [1, 1], growTime: [10, 1] },
  equalGrowth: { plantTime: [4, 1, 2], growTime: [3, 3, 3] },
  shortPlantLongGrow: { plantTime: [9, 1], growTime: [1, 8] },
  tieFinish: { plantTime: [2, 3], growTime: [4, 1] },
  identical: { plantTime: [2, 2, 2], growTime: [4, 4, 4] },
}

// Trace phases that feed each implementation scene.
const PHASES = {
  'sort-by-growth': ['sort'],
  'plant-seed': ['plant'],
  'return-result': ['done'],
}

const TEXT = {
  'input-output': 'The input is two arrays of the same length: plant time and growth time for each seed. The output is the earliest day on which every seed has bloomed. The visualizer accepts one to twelve seeds with whole-number times from one to fifty.',
  'expected-answer': 'For the current input, the answer is the largest finish day over all seeds. Each seed finishes at its planting day plus its growth time. The answer below comes from the trace.',
  'planting-rule': 'Only one seed can be planted at a time, so planting times add up. Growth does not use the planting resource, so a seed keeps growing while the next seed is planted. Each seed blooms after its planting finishes plus its growth time.',
  'edge-single-seed': 'With one seed, nothing overlaps. The answer is its planting time plus its growth time.',
  'edge-equal-growth': 'When every seed grows for the same time, the last planted seed finishes last whatever the order. The total planting time sets the answer. Any planting order gives the same result here.',
  'edge-short-plant': 'A seed with a very short planting task can still have the longest growth. Planting it first lets its long growth overlap the later, longer planting.',
  'edge-growth-outlasts': 'Growth can run longer than all the remaining planting. The seed with the longest growth must still start early, or its bloom is late.',
  'edge-tie-finish': 'Two seeds can bloom on the same day. The answer is that shared day, and nothing later than it can appear.',
  'edge-identical-seeds': 'Identical seeds plant one after another and grow for the same time. The last seed to be planted sets the latest bloom.',
  'edge-long-plant-last': 'A long planting task can be the last one planted. Its growth then starts late, and the answer is set by its finish plus growth.',
  'edge-input-limits': 'The two arrays must match in length, and every time must be a whole number from one to fifty. Inputs outside these limits are rejected before the trace runs.',
  'longest-growth-first': 'Growth overlaps with planting, so the seed that needs the longest growth should start first. Starting it early lets its growth run while the other seeds are planted.',
  'overlap-growth': 'While a seed grows, the planting resource is free for the next seed. Counting only planting time for the total and growth time per seed gives the bloom day.',
  'track-latest-bloom': 'The answer is the latest bloom seen so far. Each planted seed updates that maximum once, so no second pass is needed.',
  'every-order': 'Trying every planting order finds the best answer, but the number of orders grows factorially. That is too slow for large inputs.',
  'shortest-plant-first': 'Planting the shortest task first looks tidy, but it can delay a long-growing seed to the end. The growth tail then decides the answer.',
  'plant-as-given': 'Planting in the input order ignores growth time entirely. A long-growing seed placed late can finish after everything else.',
  'chosen-strategy': 'Sort the seeds by growth time, longest first, and plant in that order. Keep a running planting total and the latest bloom. This gives the answer in one sorted pass.',
  'sort-by-growth': 'The sort puts the longest-growing seeds first. Ties keep their input order.',
  'plant-seed': 'Each seed is planted at the running total. Its bloom is that finish day plus its growth time, and the latest bloom is kept.',
  'return-result': 'After every seed is planted, the latest bloom is the answer. It is the earliest day that all flowers have bloomed.',
}

// One beat per frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const phases = PHASES[scene.id]
  if (phases) {
    if (!run) return []
    const steps = run.frames.filter(frame => phases.includes(frame.kind) || phases.includes(frame.phase))
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: `${step.why ?? ''} ${step.message}`.trim(), step }))
    return [{ title: scene.title, narration: 'This input produces no frame for this phase, so the scene shows its description only. The rest of the trace still applies.' }]
  }
  if (scene.id === 'expected-answer' && run) {
    return [{ title: scene.title, narration: `${TEXT[scene.id]} For this input the answer is ${run.result} days.` }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}

// Schedule rows for a fixed example, from the same trace the visualizer uses.
export function exampleSchedule(input) {
  const trace = buildTrace(input)
  return { rows: trace.frames[trace.frames.length - 1].rows, result: trace.result }
}
