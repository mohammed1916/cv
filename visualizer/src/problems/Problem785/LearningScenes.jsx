import { buildTrace, parseInput } from './algorithm'

// Learning scenes for Is Graph Bipartite. Each scene selects real frames from buildTrace.
export const SCENES = [
  { id: 'setup', title: 'Start uncoloured' },
  { id: 'seed', title: 'Seed a component' },
  { id: 'spread', title: 'Colour neighbours' },
  { id: 'verdict', title: 'Conflict or finish' },
]

const MAX_BEATS = 12
const DEFAULT_GRAPH = '[[1,2,3],[0,2],[0,1,3],[0,2]]'
const phasesFor = {
  setup: ['start'],
  seed: ['seed'],
  spread: ['color', 'ok'],
  verdict: ['conflict', 'done'],
}

const name = c => (c === 0 ? 'colour 0' : c === 1 ? 'colour 1' : 'no colour')

function narrate(frame, run) {
  const { phase, u, v, color, queue } = frame
  switch (phase) {
    case 'start':
      return { title: 'Nothing coloured yet', narration: `All ${run.input.length} nodes are uncoloured. The rule is that every edge must join two different colours.` }
    case 'seed':
      return { title: `Seed node ${u}`, narration: `Node ${u} is the first uncoloured node in its component. It takes colour 0, and the queue starts as [${queue.join(', ')}].` }
    case 'color':
      return { title: `Colour node ${v}`, narration: `Node ${v} was uncoloured, so it takes the opposite of node ${u}. It joins the queue behind the nodes already waiting.` }
    case 'ok':
      return { title: `Edge ${u}-${v} is fine`, narration: `Node ${v} already has ${name(color[v])}, which differs from node ${u}. Nothing changes for this edge.` }
    case 'conflict':
      return { title: `Clash on edge ${u}-${v}`, narration: `Nodes ${u} and ${v} share ${name(color[u])}. Two nodes that must differ are equal, which means an odd cycle, so the answer is false.` }
    case 'done':
      return !run.result
        ? { title: 'Not bipartite', narration: 'The search stopped at a clash, so no two-group split exists.' }
        : { title: 'Bipartite', narration: 'Every edge joins two different colours, so the nodes split into two groups. The answer is true.' }
    default:
      return { title: 'Step', narration: frame.message }
  }
}

// Evenly sample beats when a scene has more than MAX_BEATS frames; the first and last are kept.
function sample(frames) {
  if (frames.length <= MAX_BEATS) return frames
  const picked = []
  for (let i = 0; i < MAX_BEATS; i++) picked.push(frames[Math.round(i * (frames.length - 1) / (MAX_BEATS - 1))])
  return picked
}

export function getLearningSteps({ scene, run }) {
  const id = phasesFor[scene?.id] ? scene.id : SCENES[0].id
  const wanted = phasesFor[id]
  let frames = run.frames.filter(f => wanted.includes(f.phase))
  if (frames.length === 0) frames = run.frames.slice(-1)
  return sample(frames).map(frame => ({ ...narrate(frame, run), frame }))
}

export default function IsGraphBipartiteScenes({ sceneId = SCENES[0].id, graph = DEFAULT_GRAPH, beat = 0 }) {
  const run = buildTrace(parseInput(graph))
  const steps = getLearningSteps({ scene: { id: sceneId }, run })
  const current = steps[Math.min(beat, steps.length - 1)]
  const colours = current.frame.color
  return (
    <section aria-label="Bipartite learning scene">
      <h3>{current.title}</h3>
      <p>{current.narration}</p>
      <ol aria-label="Node colours">
        {colours.map((c, i) => <li key={i}>Node {i}: {c === -1 ? 'uncoloured' : c === 0 ? 'A' : 'B'}</li>)}
      </ol>
      <p>Beat {Math.min(beat, steps.length - 1) + 1} of {steps.length}</p>
    </section>
  )
}
