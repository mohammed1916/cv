// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Authored teaching inputs for the edge-case scenes. They are written for this visualizer, not copied from any problem statement.
export const edgeExamples = {
  single: { tires: [[2, 3]], changeTime: 7, numLaps: 1 },
  oneTire: { tires: [[3, 2]], changeTime: 4, numLaps: 4 },
  equal: { tires: [[2, 2], [2, 2]], changeTime: 1, numLaps: 3 },
  cheapChange: { tires: [[4, 3]], changeTime: 1, numLaps: 4 },
  expensiveChange: { tires: [[1, 3], [2, 2]], changeTime: 10, numLaps: 3 },
  mixed: { tires: [[1, 3], [3, 2]], changeTime: 3, numLaps: 6 },
}

// Which authored example each edge-case scene shows.
export const sceneExamples = {
  'edge-one-lap': 'single',
  'edge-one-tire': 'oneTire',
  'edge-equal-tires': 'equal',
  'edge-tie-break': 'equal',
  'edge-cheap-change': 'cheapChange',
  'edge-expensive-change': 'expensiveChange',
  'edge-mixed-tires': 'mixed',
  'edge-six-laps': 'mixed',
}

// Trace phases that each implementation scene draws from.
const PHASE_SCENES = {
  'stint-costs': ['costs'],
  'lap-table': ['dp'],
  result: ['done'],
}

// One sentence per trace phase, spoken before the frame's own message.
const PHASE_WHY = {
  costs: 'Each tire multiplies its lap time by a fixed factor, so the stint cost is the running total of its first laps.',
  dp: 'The lap table tries every last stint and adds one change charge for it, so the entry is the best time for those laps.',
  done: 'The last entry of the lap table covers every lap, so it is the answer.',
}

const TEXT = {
  'input-output': 'The input is a list of tires, each given as [first lap time, growth factor], plus a change time and a number of laps. The output is the least total time to finish every lap.',
  'expected-answer': 'Each lap is run on some tire, and a change costs the change time. The answer is the smallest total over every way to split the laps into stints.',
  'race-rule': 'A stint is a run of consecutive laps on one tire. Each lap on a tire takes longer than the one before, because the time is multiplied by the growth factor. Changing to a new tire costs the change time, but the first stint is free.',
  'split-into-stints': 'Any race can be cut into stints of consecutive laps. The question becomes where to cut and which tire to use for each piece.',
  'fresh-tire-cost': 'A fresh tire starts at its first lap time, so a short stint is cheap. The cheapest stint of each length can be found once and reused.',
  'change-charge': 'Every stint after the first starts with a change, and each change adds the same fixed time. More stints therefore cost more change charges.',
  'lap-table-idea': 'Build the answer for the first laps, then extend it. The best time for i laps uses the best time for fewer laps plus one final stint.',
  'brute-force-splits': 'Trying every cut of the laps is correct but grows quickly with the number of laps. Most of those cuts repeat the same sub-problems.',
  'one-tire-greedy': 'Staying on one tire until it is slow and then changing looks sensible. It can miss a cheaper split where a short stint on another tire wins.',
  'dp-by-last-stint': 'Let the best time for i laps be the minimum over the length of the last stint. Each length is one small lookup, so the table stays short.',
  'chosen-strategy': 'Precompute the cheapest stint of each length across all tires, then fill the lap table with the last-stint rule. The stint length is capped at the lap limit.',
}

const EDGE = {
  'edge-one-lap': 'With one lap there is only one stint, so no change happens. The answer is that single lap on the best tire.',
  'edge-one-tire': 'With one tire type, every stint uses the same tire. The choice is only where to change, and the change charge decides how many stints are worth it.',
  'edge-equal-tires': 'Two identical tires give the same stint costs, so the choice between them does not change the answer.',
  'edge-tie-break': 'When two tires tie for a stint, either one gives the same time. The table keeps the first minimum it finds and the total is unchanged.',
  'edge-cheap-change': 'A small change time makes many short fresh stints worth it. The lap table will split the race into several stints.',
  'edge-expensive-change': 'A large change time makes changing tires costly. A single longer stint is then cheaper than several short ones.',
  'edge-mixed-tires': 'One tire is fast at first and another grows more slowly. The best split uses whichever tire is cheaper for each stint length.',
  'edge-six-laps': 'Six laps is the largest race the visualizer accepts. The lap table still has one entry per lap, so the same rule applies to every row.',
}

function exampleAnswer(key) {
  return buildTrace(edgeExamples[key]).result
}

// Narration for one scene. Implementation scenes return one beat per matching trace frame.
export function getLearningSteps({ scene, run }) {
  const phases = PHASE_SCENES[scene.id]
  if (phases) {
    const steps = run ? run.frames.filter(frame => phases.includes(frame.phase)) : []
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: `${PHASE_WHY[step.phase] ?? ''} ${step.message}`.trim(), step }))
    return [{ title: scene.title, narration: scene.title }]
  }
  if (sceneExamples[scene.id]) {
    const key = sceneExamples[scene.id]
    return [{ title: scene.title, narration: `${EDGE[scene.id]} For this example the answer is ${exampleAnswer(key)}.` }]
  }
  return [{ title: scene.title, narration: EDGE[scene.id] ?? TEXT[scene.id] ?? scene.title }]
}
