import { buildTrace } from './algorithm.js'
import { EDGE_SCENES } from './learningSteps.js'

export { getLearningSteps } from './learningSteps.js'

const IMPLEMENTATION = ['start', 'pull', 'compare', 'done']

function ChunkRow({ label, chunks, activeChunk }) {
  return <div>
    <strong>{label}</strong>
    <div className="guided-learning__pieces">
      {chunks.map((chunk, index) => <span key={index} className="guided-learning__piece" data-tone={index === activeChunk ? 'current' : undefined}>
        {chunk}
      </span>)}
    </div>
  </div>
}

// Scenes show their own teaching input when they have one, and the live run otherwise.
export default function LearningScenes({ scene, run }) {
  const input = EDGE_SCENES[scene.id] ?? run?.input
  if (!input) return null
  const trace = EDGE_SCENES[scene.id] ? buildTrace(input) : run

  if (IMPLEMENTATION.includes(scene.id)) {
    const frames = trace.frames.filter(frame => frame.phase === scene.id)
    return <>
      <ChunkRow label="word1" chunks={input.word1} activeChunk={frames.at(-1)?.snapshot.left?.chunk} />
      <ChunkRow label="word2" chunks={input.word2} activeChunk={frames.at(-1)?.snapshot.right?.chunk} />
      <ul>{frames.map((frame, index) => <li key={index}>{frame.message}</li>)}</ul>
    </>
  }
  return <>
    <ChunkRow label="word1" chunks={input.word1} />
    <ChunkRow label="word2" chunks={input.word2} />
    <p role="status">Answer: {String(trace.result)}</p>
  </>
}
