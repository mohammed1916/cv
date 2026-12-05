// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.

// Six authored teaching graphs for the edge-case scenes. They are written for this visualizer, not copied from any problem statement.
// Each entry is a { n, roads } input in the same shape the parser accepts.
export const edgeExamples = {
  twoCities: { n: 2, roads: [[1, 2, 5]] },
  deadEnd: { n: 3, roads: [[1, 3, 10], [1, 2, 2]] },
  otherComponent: { n: 4, roads: [[1, 4, 5], [2, 3, 1]] },
  cycle: { n: 4, roads: [[1, 2, 7], [2, 3, 3], [3, 4, 6], [4, 1, 9]] },
  equalDistances: { n: 3, roads: [[1, 2, 4], [2, 3, 4], [1, 3, 8]] },
  maxDistance: { n: 3, roads: [[1, 2, 9999], [2, 3, 9999]] },
}

// The lightest road in the component that contains city 1, found by a plain walk. Returns null when city n is not reachable.
export function componentMinimum({ n, roads }) {
  const adj = Array.from({ length: n + 1 }, () => [])
  roads.forEach(([a, b, d]) => { adj[a].push([b, d]); adj[b].push([a, d]) })
  const seen = new Set([1])
  const queue = [1]
  let best = Infinity
  while (queue.length) {
    const u = queue.shift()
    for (const [v, d] of adj[u]) {
      best = Math.min(best, d)
      if (!seen.has(v)) { seen.add(v); queue.push(v) }
    }
  }
  return seen.has(n) ? best : null
}

// Classify a trace frame into the beat kind used by the implementation scenes.
export function frameKind(frame) {
  if (frame.phase === 'edge') return frame.message.startsWith('City') ? 'mark' : 'road'
  return frame.phase
}

const FRAME_KINDS = {
  'build-adjacency': ['start'],
  'visit-city': ['pop'],
  'examine-road': ['road'],
  'mark-city': ['mark'],
  'return-answer': ['done'],
}

const IMPLEMENTATION_NARRATION = {
  start: 'The road lists are built before the walk begins, with every road stored in both directions. The queue starts with city 1, and city 1 is the only city marked as seen.',
  pop: 'The queue gives the next city to visit, taken from the front. Every road leaving this city will be examined before the walk moves on.',
  road: 'Each road leaving the current city is examined in turn. The running minimum only goes down, so a light road anywhere in the component settles the answer.',
  mark: 'A city not seen before is marked and added to the back of the queue. Marking it once keeps the walk finite even when roads form cycles.',
  done: 'The queue is empty, so every city reachable from city 1 has been visited. The running minimum is the answer, because city n lies in that component.',
}

const TEXT = {
  'input-output': 'The input is a number of cities n and a list of roads, each with two endpoints and a distance. The answer is the smallest road distance on any walk from city 1 to city n.',
  'expected-answer': 'For the current input, the answer is the lightest road in the component that holds city 1. The walk does not have to be short, so the answer depends on the roads, not the route length.',
  'walk-rule': 'A walk may repeat roads and cities. Because of that, you can wander to any city in the component and come back before finishing. The score counts every road the walk touches, so the lightest road in the component is always reachable.',
  'edge-unreachable': 'The statement guarantees that city 1 and city n are connected, so this input is rejected before any step runs. Without a connecting path there is no walk to score.',
  'reach-component': 'Start from city 1 and follow roads until no new city appears. Everything you reach is the component that the walk can use.',
  'component-minimum': 'The answer is the smallest distance among all roads in that component, not just the roads on one path. A road that is never on the direct route can still be walked to and counted.',
  'why-not-the-path': 'You do not need to pick one route to city n and score it. Any detour inside the component is allowed, so choosing a route would only throw away roads the walk may legally use.',
  'enumerate-paths': 'Listing every path from city 1 to city n and taking the lightest road on each is correct but slow. Paths can be exponentially many, and this approach ignores the detour rule.',
  'union-find': 'Union-find can merge cities that share a road, then report the lightest road inside the group that holds city 1. It answers the same question with a different structure.',
  'component-walk': 'A single breadth-first walk from city 1 visits each reachable city once and examines each road. It finds the component minimum directly, with no need to compare separate paths.',
  'chosen-strategy': 'Build road lists, walk the component from city 1 once, and keep the lightest distance seen. Each road is examined a constant number of times.',
}

const EDGE = {
  'edge-two-cities': 'With two cities, the only road is the whole path. The answer is its distance, and nothing else exists to compare against.',
  'edge-dead-end': 'A road off city 1 that leads nowhere still counts. The walk can go out along it and come back, so its distance is a candidate answer.',
  'edge-other-component': 'A light road that is not connected to city 1 or city n can never be walked. It is ignored, even though its distance is smaller than any road in the component.',
  'edge-cycle': 'A cycle lets the walk revisit cities, but it does not change the rule. The minimum is still the lightest road in the component, and the marking step stops the walk from repeating forever.',
  'edge-equal-distances': 'Several roads can share the same distance. Equal values do not confuse the minimum, so the answer is that shared distance.',
  'edge-largest-distance': 'Distances go up to 9999, and the minimum still works without any special case. The answer is the largest value only if every other road in the component is at least that large.',
  'edge-light-detour': 'The lightest road can sit off the direct route to city n. A detour to reach it is allowed, so the answer uses that road even though it is not on the way.',
  'edge-unreachable': TEXT['edge-unreachable'],
}

const EXAMPLE_FOR = {
  'edge-two-cities': 'twoCities',
  'edge-dead-end': 'deadEnd',
  'edge-other-component': 'otherComponent',
  'edge-cycle': 'cycle',
  'edge-equal-distances': 'equalDistances',
  'edge-largest-distance': 'maxDistance',
  'edge-light-detour': 'cycle',
}

// One beat per frame for the implementation scenes; a single text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const kinds = FRAME_KINDS[scene.id]
  if (kinds) {
    if (!run) return []
    const steps = run.frames.filter(frame => kinds.includes(frameKind(frame)))
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: `${step.message} ${IMPLEMENTATION_NARRATION[frameKind(step)]}`, step }))
    return [{ title: scene.title, narration: scene.title }]
  }
  if (EXAMPLE_FOR[scene.id]) {
    const key = EXAMPLE_FOR[scene.id]
    return [{ title: scene.title, narration: EDGE[scene.id], example: edgeExamples[key] }]
  }
  return [{ title: scene.title, narration: EDGE[scene.id] ?? TEXT[scene.id] ?? scene.title }]
}
