// Guided-learning scenes for Problem 269. Every picture is drawn from frames produced by buildTrace,
// the same trace the step workspace uses. Sample inputs below are our own, not statement examples.
import { buildTrace } from './algorithm.js'

const SAMPLE_EDGES = ['xq', 'xr', 'pq']   // x before p, q before r (from the pair checks)
const SAMPLE_CYCLE = ['ab', 'ba']          // a before b, b before a: no order
const SAMPLE_PREFIX = ['mq', 'm']          // longer word before its own prefix: no order

const SAMPLE_RUNS = {
  edges: buildTrace(SAMPLE_EDGES),
  cycle: buildTrace(SAMPLE_CYCLE),
  prefix: buildTrace(SAMPLE_PREFIX),
}

// Scene IDs understood by getLearningSteps. Each one names a single teaching point.
export const SCENE_IDS = [
  'input-words', 'req-first-difference', 'req-prefix-conflict',
  'impl-collect', 'impl-edge', 'impl-queue', 'impl-emit', 'impl-relax', 'impl-done',
  'edge-cycle', 'chosen-strategy',
]

const SCENE_TEXT = {
  'input-words': 'The input is a list of lowercase words, already sorted under an unknown alphabet. We compare neighbours only, because sorted neighbours imply a sorted whole list.',
  'req-first-difference': 'Two neighbouring words fix the order of only one pair of letters: the first position where they differ. Letters after that position say nothing, so the scan of that pair stops there.',
  'req-prefix-conflict': 'If the first word is longer and starts with the second, no alphabet can sort them. A word cannot come before its own prefix, so the answer is an empty string.',
  'chosen-strategy': 'Build a directed graph of letter orderings, then run Kahn topological sort. Letters with no unmet predecessor are placed first. If some letter is never placed, the orderings contain a cycle.',
  'edge-cycle': 'Orderings a before b and b before a contradict each other. Kahn sort then never frees either letter, so the placed count stays short and the answer is empty.',
}

const IMPLEMENTATION_TEXT = {
  'impl-collect': 'Create a node for every letter that appears, each with in-degree 0. The in-degree counts predecessors that still have to be placed.',
  'impl-edge': 'Compare the pair at the first differing position. Add the edge left to right once, and raise the in-degree of right by 1.',
  'impl-queue': 'Letters with in-degree 0 have no unmet predecessor, so they can be placed. Put them in the queue in first-seen order.',
  'impl-emit': 'Dequeue a letter and append it to the order. Nothing unplaced has to come before it, so the order stays valid so far.',
  'impl-relax': 'The placed letter no longer blocks its successors. Lower each successor in-degree by 1; a successor that reaches 0 joins the queue.',
  'impl-done': 'The queue is empty. If every letter was placed, the order is the answer; otherwise a cycle blocks the rest and the answer is empty.',
}

const PHASE_FOR_SCENE = {
  'impl-collect': 'init',
  'impl-edge': 'edge',
  'impl-queue': 'queue',
  'impl-emit': 'emit',
  'impl-relax': 'relax',
  'impl-done': 'done',
}

function sceneFrames(scene, run) {
  const id = scene.id
  if (id === 'req-prefix-conflict') {
    const own = run?.frames?.some(f => f.phase === 'invalid')
    return own ? run.frames.filter(f => f.phase === 'invalid' || f.phase === 'done') : SAMPLE_RUNS.prefix.frames.filter(f => f.phase === 'invalid' || f.phase === 'done')
  }
  if (id === 'edge-cycle') {
    return SAMPLE_RUNS.cycle.frames.filter(f => f.phase === 'done' || f.phase === 'relax')
  }
  const phase = PHASE_FOR_SCENE[id]
  if (!phase) return []
  const own = (run?.frames ?? []).filter(f => f.phase === phase)
  if (own.length) return own
  return SAMPLE_RUNS.edges.frames.filter(f => f.phase === phase)
}

// Returns the narration steps for one scene. Each step carries the trace frame it draws.
export function getLearningSteps({ scene, run }) {
  if (!scene) return []
  const text = SCENE_TEXT[scene.id]
  const implText = IMPLEMENTATION_TEXT[scene.id]
  if (implText) {
    return sceneFrames(scene, run).map(frame => ({ title: scene.title, narration: `${implText} ${frame.message}`, frame }))
  }
  if (scene.id === 'req-prefix-conflict' || scene.id === 'edge-cycle') {
    return sceneFrames(scene, run).map(frame => ({ title: scene.title, narration: `${text} ${frame.message}`, frame }))
  }
  return text ? [{ title: scene.title, narration: text }] : []
}

const CHIP = { display: 'inline-block', padding: '4px 8px', margin: 2, borderRadius: 6, border: '1px solid var(--border)', fontFamily: 'monospace', background: 'var(--surface)', color: 'var(--text)' }
const HOT = { ...CHIP, background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 }
const READY = { ...CHIP, background: '#dcfce7', borderColor: '#22c55e', color: '#0f172a' }

function WordRow({ words, pairAt }) {
  return <div aria-label="Words" style={{ margin: '8px 0' }}>
    {words.map((word, index) => <span key={index} style={pairAt !== null && (index === pairAt || index === pairAt + 1) ? HOT : CHIP}>{word}</span>)}
  </div>
}

function LetterRow({ letters, indegree, current }) {
  if (!letters.length) return <p><em>no letters yet</em></p>
  return <div aria-label="Letters and in-degree" style={{ margin: '8px 0' }}>
    {letters.map(letter => {
      const style = current === letter ? HOT : indegree[letter] === 0 ? READY : CHIP
      return <span key={letter} style={style}>{letter} · {indegree[letter]}</span>
    })}
    <small style={{ display: 'block' }}>Letter · in-degree (unmet predecessors)</small>
  </div>
}

function EdgeRow({ edges }) {
  return <div aria-label="Ordering edges" style={{ margin: '8px 0' }}>
    {edges.length ? edges.map(([from, to]) => <span key={`${from}${to}`} style={CHIP}>{from} → {to}</span>) : <em>no ordering edges yet</em>}
  </div>
}

// One scene is a pane that shows the trace frames for that scene in order.
export default function LearningScenes({ scene, run }) {
  const steps = getLearningSteps({ scene, run })
  if (!steps.length) return <p>No trace frame for this scene in the current input.</p>
  const words = run?.input ?? []
  return <div className="p269-learning" style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
    {scene.id === 'input-words' && <WordRow words={words} pairAt={null} />}
    {steps.map((step, index) => {
      const frame = step.frame
      return <figure key={index} style={{ margin: 0 }}>
        {frame && <>
          <WordRow words={words} pairAt={frame.pairAt ?? null} />
          <LetterRow letters={frame.letters} indegree={frame.indegree} current={frame.current} />
          <EdgeRow edges={frame.edges} />
          <p style={{ margin: '4px 0', fontSize: 12 }}>Queue: [{frame.queue.join(', ')}] · Order so far: "{frame.order}"</p>
        </>}
        <figcaption>{step.narration}</figcaption>
      </figure>
    })}
  </div>
}
