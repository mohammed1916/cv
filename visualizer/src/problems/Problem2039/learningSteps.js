// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Authored teaching inputs for the edge-case scenes. They are written for this visualizer, not copied from any statement.
export const edgeExamples = {
  boundary: { edges: [[0, 1], [1, 2], [2, 3]], patience: [0, 3, 2, 2] },
  largePatience: { edges: [[0, 1], [0, 2]], patience: [0, 5, 9] },
  nearbyImpatient: { edges: [[0, 1], [0, 2], [2, 3]], patience: [0, 1, 4, 4] },
  twoServers: { edges: [[0, 1]], patience: [0, 1] },
  longChain: { edges: [[0, 1], [1, 2], [2, 3], [3, 4]], patience: [0, 2, 2, 2, 2] },
  star: { edges: [[0, 1], [0, 2], [0, 3], [0, 4]], patience: [0, 3, 3, 7, 1] },
}

// Each edge-case scene names the example it uses.
const EDGE_EXAMPLE = {
  'edge-boundary': 'boundary',
  'edge-large-patience': 'largePatience',
  'edge-nearby-impatient': 'nearbyImpatient',
  'edge-two-servers': 'twoServers',
  'edge-long-chain': 'longChain',
  'edge-star': 'star',
  'edge-master-silent': 'twoServers',
  'edge-mixed-patience': 'star',
}

const EDGE_TEXT = {
  'edge-boundary': 'A reply that returns exactly on a multiple of patience does not get one more send at that moment. The last useful send is the largest multiple of patience strictly below the round trip. Here the round trip is 6 and patience is 2, so the last send is at second 4.',
  'edge-large-patience': 'When patience is at least the round trip, the server never resends before its first reply. Its only send is at second 0, so its last arrival is just its round trip. Large patience values are therefore cheap to handle.',
  'edge-nearby-impatient': 'A server one hop away can resend often, and that can still leave a later message in transit. Its patience is small, so its sends are close together. Farther servers with larger round trips can still set the final arrival.',
  'edge-two-servers': 'With only one other server, there is one distance and one round trip to compute. The server resends at its patience interval until the reply comes back. The master, server 0, never sends and its patience is 0 by convention.',
  'edge-long-chain': 'In a chain, each server is one hop farther than the one before it. Round trips grow by 2 for each step down the chain. The farthest server usually sets the final arrival.',
  'edge-star': 'When every server is adjacent to the master, every round trip is 2. Servers with different patience values then differ only in when their last resend happens. The server with the largest last arrival decides the answer.',
  'edge-master-silent': 'Server 0 is the master, so it never sends a request and its patience value is never used. Only the other servers contribute arrival times. This is why the loop starts at server 1.',
  'edge-mixed-patience': 'Servers at the same distance can finish at different times when their patience differs. A server with a long patience sends rarely, and its last send may be early. Compare each server separately and keep the maximum arrival.',
}

const RULE_TEXT = {
  'timing-rule': 'A request travels from a server to the master, and the reply travels back, so one round trip takes twice the hop distance. A server resends every patience seconds until the first reply arrives. The network is busy until the latest message arrives, and it is idle one second after that.',
  'hop-distance': 'The master can reach each server only along links, so the hop distance comes from a breadth-first search. One hop takes one second in each direction. A server at distance d therefore needs 2 times d seconds for a full round trip.',
  'last-send': 'Sends happen at seconds 0, patience, 2 times patience, and so on. Only sends made before the reply returns matter, so the last one is the largest multiple of patience below the round trip. Adding the round trip gives that message’s arrival.',
  'idle-second': 'The answer is the latest arrival over all servers, plus one. The arrival time is the moment the final message reaches its destination. The network is idle the second after that, so the answer is one more.',
  'simulate-seconds': 'You could step through every second and track which messages are in transit. This is easy to reason about but may do far more work than the problem needs. It is useful as a check on small cases.',
  'track-messages': 'Each message could be stored as an object with its own arrival time. This gives full detail but creates many objects when patience is small. The per-server formula keeps only one number per server.',
  'per-server-formula': 'Each server needs only its distance and its patience to find its last arrival. One breadth-first search and one formula per server are enough. This is the approach the visualizer follows.',
  'chosen-strategy': 'Run a breadth-first search from the master for hop distances. For each other server, compute the round trip, the last send, and the last arrival with one formula. The answer is the largest arrival plus one.',
  'expected-answer': 'The answer is the first second with no message in transit. It is one more than the latest arrival time across all servers. For the input shown in the visual, the result is given at the end of the trace.',
  'input-output': 'The input is a JSON object with edges and patience. Edges are undirected links between servers numbered from 0, and patience gives each server’s resend interval, with patience 0 for the master. The output is the first second with no messages left in transit.',
}

const FRAME_PHASE = { start: 'start', server: 'server', last: 'last', done: 'done' }

function exampleLine(name) {
  const { result } = buildTrace(edgeExamples[name])
  return `For this example the answer is ${result}.`
}

// One beat per trace frame for the implementation scenes; a text beat when no frame matches.
export function getLearningSteps({ scene, run }) {
  const phase = FRAME_PHASE[scene.id]
  if (phase) {
    const frames = run?.frames ?? []
    const steps = frames.filter(frame => (frame.kind ?? frame.phase) === phase)
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: `${step.message} This is a step of the ${phase} phase.`, step }))
    return [{ title: scene.title, narration: `No frame in this run belongs to the ${phase} phase, so this step has nothing to show.` }]
  }
  if (EDGE_EXAMPLE[scene.id]) {
    const name = EDGE_EXAMPLE[scene.id]
    return [{ title: scene.title, narration: `${EDGE_TEXT[scene.id]} ${exampleLine(name)}` }]
  }
  return [{ title: scene.title, narration: RULE_TEXT[scene.id] ?? scene.title }]
}
