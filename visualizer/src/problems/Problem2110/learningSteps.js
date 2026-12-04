// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.

// Authored teaching inputs. None of them is copied from a problem statement.
export const edgeExamples = {
  single: [7],
  fullRun: [9, 8, 7, 6],
  equal: [5, 5, 5],
  gapAndRise: [10, 8, 7, 8],
  restart: [4, 3, 9, 8, 7],
  extreme: [100, 99, 1],
}

// The run length ending on each day, and the number of periods those runs add up to.
export function runsFor(prices) {
  const runs = []
  prices.forEach((price, i) => {
    runs.push(i > 0 && prices[i - 1] - price === 1 ? runs[i - 1] + 1 : 1)
  })
  return { runs, total: runs.reduce((sum, run) => sum + run, 0) }
}

// Each edge-case scene shows one authored example and the sentence that explains it.
export const EDGE_SCENES = {
  'edge-one-day': { example: 'single', text: 'A single day is always a period on its own. It has no earlier price to compare with, so it adds exactly one period.' },
  'edge-full-run': { example: 'fullRun', text: 'When every day drops by exactly one, the whole list is one run. A run of length m contributes m periods, so the run lengths add up to a triangular number.' },
  'edge-equal-prices': { example: 'equal', text: 'Equal neighbours differ by zero, which is not exactly one, so every day restarts. Each day then forms only a singleton period.' },
  'edge-rise-breaks': { example: 'gapAndRise', text: 'A rise makes the difference negative, so the chain breaks and a new run starts on that day. Here the rise from 7 to 8 restarts the run at length one.' },
  'edge-gap-two': { example: 'gapAndRise', text: 'A drop of two or more is not exactly one, so the chain also breaks. The drop from 10 to 8 restarts the run, and the drop from 8 to 7 extends it again.' },
  'edge-restart-run': { example: 'restart', text: 'After a break, a new run begins at length one and can grow again. Here the run restarts at 9 and then grows to lengths 2 and 3.' },
  'edge-extreme-values': { example: 'extreme', text: 'Prices can be far apart, such as 100 and 1, but only a difference of exactly one matters. The large gap restarts the run, while 100 to 99 still extends it.' },
  'edge-input-bounds': { example: 'fullRun', text: 'The input holds between 1 and 40 prices, so one pass over the list is always short. The longest possible run covers all 40 days and adds 820 periods.' },
}

const TEXT = {
  'input-output': 'The input is a list of prices, one per day, given as a JSON array of 1 to 40 integers from 1 to 100. The output is the number of periods where each price is exactly one lower than the day before. Every single day also counts as a period.',
  'period-rule': 'A period is a contiguous stretch of days in which each price is exactly one lower than the price before it. Every single day is also a period, even though it has no comparison. The answer counts every such stretch.',
  'run-length': 'Look at one day and ask how many periods end on it. Each of those periods is a smooth-descent stretch that stops at today. Counting them is the same as measuring how long the current chain of drops is.',
  'extend-or-restart': 'Compare today with yesterday. If today is exactly one lower, every chain that ended yesterday grows by one and today joins it. Otherwise nothing carries over, so the run starts again at length one.',
  'add-each-day': 'The answer is the sum, over all days, of the run length ending on that day. Each day’s run is either the previous run plus one or a reset to one, so a single running number is enough.',
  'check-every-period': 'Try every contiguous stretch and check whether each neighbour is exactly one lower. This is direct and easy to trust. Checking each stretch step by step grows with the cube of the number of prices.',
  'extend-from-each-start': 'Start a period at each day and extend it while each next price is exactly one lower. Each start is handled separately, so the work grows with the square of the number of prices.',
  'running-length': 'Carry one running run length from day to day. Each day needs only one comparison with yesterday, so the whole list is handled in a single pass.',
  'chosen-strategy': 'Use the running run length from the intuition: one pass, one comparison per day, and one running total. This is the linear method, and the visualization traces exactly this approach.',
}

const IMPLEMENTATION = {
  start: { text: 'The first day starts the first run at length one. It has no earlier price, so the run cannot grow yet.', fallback: 'The first day always starts a run, so this step runs once for any input.' },
  extend: { text: 'The price fell by exactly one, so the run that ended yesterday grows by one.', fallback: 'No day in this input drops by exactly one, so no run grows.' },
  restart: { text: 'The chain breaks, so the run starts again at length one.', fallback: 'Every day continues a run in this input, so no restart happens.' },
  done: { text: 'Every day has been added to the total, so the total is the answer.', fallback: 'The total is the answer once every day has been added.' },
}

function exampleNote(prices) {
  const { runs, total } = runsFor(prices)
  return `For ${JSON.stringify(prices)} the run lengths are ${runs.join(', ')}, so the answer is ${total}.`
}

// One beat per trace frame for the implementation scenes; a text beat when no frame matches.
// Edge-case, intuition, alternative and selection scenes return one text beat each.
export function getLearningSteps({ scene, run }) {
  const id = scene.id
  if (IMPLEMENTATION[id]) {
    const { text, fallback } = IMPLEMENTATION[id]
    const steps = run ? run.frames.filter(frame => frame.phase === id) : []
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: `${text} ${step.message}`, step }))
    return [{ title: scene.title, narration: fallback }]
  }
  if (EDGE_SCENES[id]) {
    const { example, text } = EDGE_SCENES[id]
    return [{ title: scene.title, narration: `${text} ${exampleNote(edgeExamples[example])}` }]
  }
  if (id === 'expected-answer') {
    const narration = run
      ? `For this input the answer is ${run.result}, the sum of the run lengths ${runsFor(run.input.prices).runs.join(', ')}. Each run adds its length to the total.`
      : 'The answer is the sum of the run length ending on each day. Each run adds its length to the total.'
    return [{ title: scene.title, narration }]
  }
  return [{ title: scene.title, narration: TEXT[id] ?? scene.title }]
}
