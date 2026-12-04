// Scene narration for the guided story. Pure JS: every beat is built from the same trace frames the walkthrough uses.
import { buildTrace, parseInput } from './algorithm.js'

// Edge inputs for the requirement scenes. Each scene narrates its own input, so the text always matches the numbers.
// Scenes without an input are text-only rules.
export const EDGE_EXAMPLES = {
  'req-single-customer': '[[3,2]]',
  'req-cook-time-counts': '[[10,4],[11,1]]',
  'req-idle-chef': '[[4,3],[10,2]]',
  'req-same-arrival': '[[7,2],[7,5],[7,1]]',
  'req-busy-queue': '[[1,10],[2,10],[3,10]]',
  'req-fractional-average': '[[1,2],[2,2]]',
}

export const EDGE_SCENE_IDS = ['req-single-customer', 'req-cook-time-counts', 'req-idle-chef', 'req-same-arrival', 'req-busy-queue', 'req-fractional-average', 'req-arrival-order', 'req-value-limits']

const DEFAULT_INPUT = '[[2,4],[3,2],[9,1]]'

// Each implementation scene draws the trace frames of one phase.
export const IMPLEMENTATION_PHASE = { 'impl-start': 'start', 'impl-cook': 'cook', 'impl-wait': 'wait', 'impl-done': 'done' }

const RULE_TEXT = {
  'req-single-customer': ['With one customer the chef is free at arrival, so nobody waits behind anyone. The wait is only the cooking time.'],
  'req-cook-time-counts': ['A customer waits from arrival until the dish is finished, so their own cooking time counts as waiting. Earlier orders also push back every later order.'],
  'req-idle-chef': ['When the chef is idle at arrival, cooking starts at the arrival and no time is lost. A gap of idle time is never filled early.'],
  'req-same-arrival': ['Customers who arrive at the same moment are served in the order they are listed. Each one waits for everyone listed before them.'],
  'req-busy-queue': ['When the chef is busy, every later customer waits behind the whole queue. Waits grow quickly even when each dish is short.'],
  'req-fractional-average': ['The answer is one total divided by the number of customers, so it can be a fraction. Divide once at the end instead of rounding each wait.'],
  'req-arrival-order': ['The customers are given in arrival order and the chef serves them in that order. The solution never reorders them, so no sort is needed.'],
  'req-value-limits': ['Arrivals are whole numbers up to 100000 and cooking times are whole numbers from 1 to 100. A single wait can therefore be as large as 100 and the total can reach the sum of many such waits.'],
}

const PROBLEM_TEXT = {
  'problem-input-output': ['The input is a list of [arrival, time] pairs in arrival order. The output is the average wait over all customers.'],
  'problem-goal': ['A customer waits from their arrival until their dish is finished. The task is the average of those waits, with one chef cooking one dish at a time.'],
}

const INTUITION_TEXT = {
  'intuition-chef-clock': ['Think of the chef as one clock that only moves forward. Each order either starts right away or waits until the clock reaches its arrival.'],
  'intuition-wait-is-finish-minus-arrival': ['A customer\'s wait is the finish time minus the arrival time. That one subtraction covers both the queue delay and the cooking time.'],
  'intuition-running-total': ['Only the chef\'s free time and the running total need to be remembered. A single pass over the list is therefore enough.'],
}

const ALTERNATIVE_TEXT = {
  'alt-minute-clock': ['One option ticks the clock minute by minute and records what the chef does each minute. It is easy to follow, but its cost grows with the length of the timeline rather than the number of customers.'],
  'alt-sorted-by-time': ['Sorting customers by cooking time would be wrong, because the chef must serve in arrival order. A shorter dish would jump the queue and change every later wait.'],
  'alt-event-queue': ['An event simulation keeps a queue of arrival and finish events. It gives the same answer, but it adds machinery the problem does not need when the input is already in arrival order.'],
}

const SELECTION_TEXT = {
  'chosen-running-clock': ['Use a single pass with a running clock. Each order starts at the later of the clock and its arrival, then the clock moves to its finish. This takes O(n) time and O(1) extra space for n customers.'],
}

const PHASE_NOTE = {
  start: ['The chef is free at time 0, so the clock and the running total both start at zero.'],
  cook: ['Cooking starts at the later of the chef\'s free time and the arrival, so the chef never starts early.', 'The finish is the start plus the cooking time, and that finish becomes the chef\'s new free time.'],
  wait: ['The wait is finish minus arrival, so it includes time spent queued behind earlier orders as well as the cooking time.'],
  done: ['The total of all waits is divided by the number of customers to give the average.'],
}

const sentence = (...parts) => parts.join(' ')

function orderBeat(o, i, total) {
  const cook = o.finish - o.start
  const arrival = o.start === o.arrival
    ? `Customer ${i + 1} arrives at ${o.arrival} and the chef is free, so cooking starts at ${o.start}.`
    : `Customer ${i + 1} arrives at ${o.arrival} but the chef is busy until ${o.start}, so cooking starts at ${o.start}.`
  return sentence(arrival, `Cooking takes ${cook} and finishes at ${o.finish}.`, `The wait is ${o.finish} minus ${o.arrival}, which is ${o.wait}.`, `The running total is ${total}.`)
}

function edgeBeats(trace, rule) {
  const beats = [{ narration: rule.join(' ') }]
  let total = 0
  const orders = trace.frames.at(-1).snapshot.orders
  orders.forEach((o, i) => {
    total += o.wait
    beats.push({ narration: orderBeat(o, i, total), step: trace.frames.filter(f => f.phase === 'wait')[i] })
  })
  const n = orders.length
  const average = Math.round((total / n) * 100) / 100
  beats.push({ narration: sentence(`All ${n} waits add up to ${total}.`, `Dividing by ${n} customers gives ${average}.`) })
  return beats
}

// Narration for one scene. Every beat is 2 to 4 sentences and reads from the scene's own trace.
export function getLearningSteps({ scene, run }) {
  const id = scene.id
  const own = EDGE_EXAMPLES[id]
  const trace = own ? buildTrace(parseInput(own)) : (run ?? buildTrace(parseInput(DEFAULT_INPUT)))

  if (IMPLEMENTATION_PHASE[id]) {
    const phase = IMPLEMENTATION_PHASE[id]
    return trace.frames.filter(f => f.phase === phase).map(step => ({
      title: scene.title,
      narration: sentence(step.message, ...(PHASE_NOTE[phase] ?? [])),
      step,
    }))
  }
  if (own) return edgeBeats(trace, RULE_TEXT[id])
  const text = RULE_TEXT[id] ?? PROBLEM_TEXT[id] ?? INTUITION_TEXT[id] ?? ALTERNATIVE_TEXT[id] ?? SELECTION_TEXT[id]
  if (text) return text.map(narration => ({ title: scene.title, narration }))
  if (id === 'walkthrough') return trace.frames.map(step => ({ title: step.message, narration: step.message, step }))
  return [{ title: scene.title, narration: scene.title }]
}
