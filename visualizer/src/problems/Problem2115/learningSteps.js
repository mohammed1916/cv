// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.

// Authored teaching inputs for the edge-case scenes. None of them is copied from a problem statement.
export const edgeExamples = {
  single: { recipes: ['tea'], ingredients: [['water', 'leaf']], supplies: ['water', 'leaf', 'sugar'] },
  cycle: { recipes: ['a', 'b'], ingredients: [['b'], ['a']], supplies: ['x'] },
  branch: { recipes: ['soup', 'stock', 'salad'], ingredients: [['stock', 'salt'], ['bone'], ['lettuce']], supplies: ['salt', 'lettuce'] },
  fanout: { recipes: ['r1', 'r2', 'r3'], ingredients: [['egg'], ['egg'], ['egg']], supplies: ['egg'] },
  chain: { recipes: ['dough', 'loaf'], ingredients: [['flour', 'flour'], ['dough', 'flour']], supplies: ['flour'] },
  none: { recipes: ['x1'], ingredients: [['y1']], supplies: ['z1'] },
}

// Each edge-case scene names the authored input it teaches with.
export const edgeScenes = {
  'edge-single-recipe': 'single',
  'edge-cycle': 'cycle',
  'edge-missing-branch': 'branch',
  'edge-one-supply-many': 'fanout',
  'edge-recipe-as-ingredient': 'chain',
  'edge-repeated-ingredient': 'chain',
  'edge-unused-supply': 'single',
  'edge-nothing-makeable': 'none',
}

// Trace phase -> the implementation scene that shows it.
const IMPLEMENTATION = {
  'build-map': { phases: ['map'], fallback: 'The map is built from the input, so there is no separate step to show.' },
  'process-item': { phases: ['pop'], fallback: 'No item is processed, because the queue starts empty.' },
  'unlock-recipe': { phases: ['unlock'], fallback: 'No recipe unlocks for this input, so this step does not run.' },
  'return-result': { phases: ['done'], fallback: 'The result is returned after the queue empties.' },
}

// Why each phase happens, spoken before the frame's own message.
const WHY = {
  map: 'Before any item is processed, each recipe records how many of its ingredients are still missing.',
  pop: 'The queue holds items that are in stock, and each one is checked against the recipes that use it.',
  unlock: 'When a recipe count reaches zero, every ingredient is in stock, so the recipe can be made.',
  done: 'The queue is empty, so no further recipe can unlock and the collected list is the answer.',
}

const TEXT = {
  'expected-answer': 'For the current input, the answer lists every recipe that can eventually be made. A recipe that is not in the list is blocked by at least one missing ingredient.',
  'rule-ingredients': 'A recipe can be made only when every ingredient it lists is in stock. An ingredient is in stock if it is a supply or a recipe that has already been made. Missing even one ingredient keeps the recipe out of the answer.',
  'available-events': 'Think of each ingredient becoming available as an event. Supplies are available from the start, and each made recipe creates a new event. The process is a chain of these events rather than one pass over the list.',
  'unmet-count': 'Each recipe keeps a count of the ingredients it still lacks. Each time one of its ingredients becomes available, the count goes down by one. When the count reaches zero, the recipe can be made.',
  'reverse-links': 'To update counts quickly, each ingredient keeps a list of the recipes that use it. That reverse link says exactly which counts to decrease when the ingredient arrives. Nothing else needs to be scanned.',
  'repeat-scan': 'A simple approach scans all recipes again and again. Each pass makes any recipe whose ingredients are all in stock. The scan stops when a full pass makes nothing new, which is correct but may repeat work many times.',
  'depth-first': 'Another approach asks, for each recipe, whether all its ingredients can be made, recursing into recipes that are themselves ingredients. A visited mark stops cycles from looping forever. It is correct but needs care to avoid revisiting work.',
  'queue-counts': 'The queue approach keeps a count per recipe and a queue of items in stock. Each item is processed once, and each link from an item to a recipe is used once. The total work grows with the number of names and links.',
  'chosen-strategy': 'Use the queue with unmet counts and reverse links. It processes every item once and every ingredient link once, so no recipe is rechecked from scratch. Its answer matches the other approaches and stays easy to follow.',
}

const EDGE = {
  'edge-single-recipe': 'With one recipe, the only question is whether all its ingredients are supplies. Tea needs water and leaf, and both are supplied, so tea is made. The answer is a list with one name.',
  'edge-cycle': 'Two recipes that need each other can never start, because each waits for the other to be made first. Neither has a supply that unlocks it. Both counts stay above zero, so the answer is empty.',
  'edge-missing-branch': 'A missing raw ingredient blocks only the recipes that depend on it. Bone is not supplied, so stock never unlocks and soup waits forever. Salad uses only supplied items, so salad is still made.',
  'edge-one-supply-many': 'One supply can unlock several recipes at once. Egg is listed by three recipes, and each of their counts drops when egg is processed. All three recipes appear in the answer.',
  'edge-recipe-as-ingredient': 'A made recipe becomes an ingredient for later recipes. Dough is made from flour, and loaf uses dough, so loaf is unlocked only after dough joins the stock.',
  'edge-repeated-ingredient': 'An ingredient listed twice counts twice. Dough lists flour two times, so its count starts at two, and both entries are decremented when flour is processed. The recipe is made only after both uses are satisfied.',
  'edge-unused-supply': 'A supply that no recipe lists is simply never used. Sugar sits in stock without unlocking anything, so it does not add a name to the answer.',
  'edge-nothing-makeable': 'If no supply leads to any recipe, the queue empties straight away and nothing is added. The answer is an empty list, which is a valid output rather than an error.',
}

// One beat per frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const implementation = IMPLEMENTATION[scene.id]
  if (implementation) {
    if (!run) return [{ title: scene.title, narration: implementation.fallback }]
    const steps = run.frames.filter(frame => implementation.phases.includes(frame.kind) || implementation.phases.includes(frame.phase))
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: `${WHY[step.phase] ?? ''} ${step.message}`.trim(), step }))
    return [{ title: scene.title, narration: implementation.fallback }]
  }
  if (scene.id === 'input-output') {
    const input = run?.input
    const count = input ? input.recipes.length : 0
    return [{ title: scene.title, narration: `The input is a JSON object with three lists: recipes, the ingredients each recipe needs, and the starting supplies. The output is the list of recipe names that can eventually be made, in any order. The current input has ${count} recipe${count === 1 ? '' : 's'}.` }]
  }
  if (scene.id === 'expected-answer') {
    const result = run?.result ?? []
    const answer = result.length ? result.join(', ') : 'no recipe'
    return [{ title: scene.title, narration: `${TEXT['expected-answer']} For the current input, the answer is: ${answer}.` }]
  }
  const narration = EDGE[scene.id] ?? TEXT[scene.id] ?? scene.title
  return [{ title: scene.title, narration }]
}
