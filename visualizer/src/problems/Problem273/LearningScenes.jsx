// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { buildTrace, parseInput } from './algorithm'

// Scene ids used by this story. Each one is shown as its own step in the guided walkthrough.
export const SCENE_TEXT = {
  'input-output': 'The input is one whole number from 0 to 2147483647. The output is the number written in English words, with each thousands group named and zero groups left out.',
  'group-split': 'The number is cut into groups of three digits, counted from the right. The groups are billions, millions, thousands and ones. Each group is read on its own, so the same three-digit rule is used again and again.',
  'read-group': 'Each group is found with integer division by its scale, then the remainder after dividing by 1000 keeps the last three digits. The highlighted group is the one being read in this step.',
  'skip-zero': 'A group that equals zero is not spoken. Saying its scale name would add a word that is not in the number, so the loop moves on to the next group.',
  'spell-group': 'A group that is not zero is spelled out in words and joined with its scale name, then added to the list of words. The list keeps the order from billions to ones.',
  'join-result': 'When every group has been read, the spoken words are joined with single spaces. That string is the answer.',
  'edge-zero': 'The number 0 is a special case. It has no groups to read, so the rule returns "Zero" straight away.',
  'edge-skipped-middle': 'A number with zero in the middle groups skips those groups and speaks only the groups that are not zero.',
}

const FRAME_SCENES = {
  'read-group': frame => frame.phase === 'group',
  'skip-zero': frame => frame.phase === 'skip',
  'spell-group': frame => frame.phase === 'append',
  'join-result': frame => frame.phase === 'done',
}

const FRAME_TEXT = {
  'read-group': 'Read the next group.',
  'skip-zero': 'This group is zero, so it is skipped.',
  'spell-group': 'This group is spelled and added to the words.',
  'join-result': 'Join the words with single spaces.',
}

// Authored inputs for the edge scenes. They are the author's own examples, not statement examples.
const EDGE_INPUTS = {
  'edge-zero': '0',
  'edge-skipped-middle': '1000050',
}

export const edgeExamples = [
  { sceneId: 'edge-zero', label: 'Zero', input: EDGE_INPUTS['edge-zero'] },
  { sceneId: 'edge-skipped-middle', label: 'Thousands group is zero', input: EDGE_INPUTS['edge-skipped-middle'] },
]

// Narration for each walkthrough step. Frame-driven steps add the run's own reason.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = FRAME_SCENES[scene.id]
  if (filter) {
    const frames = run.frames.filter(filter)
    return frames.map(frame => ({ title: scene.title, narration: `${FRAME_TEXT[scene.id]} ${frame.why}`, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

// The group strip. Current group is outlined, processed groups are shaded, zero groups are dashed.
function GroupStrip({ groups, currentIndex, processedThrough }) {
  return <div aria-label="Thousands groups" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', margin: '8px 0' }}>
    {groups.map((group, index) => {
      const current = index === currentIndex
      const processed = index <= processedThrough
      const skipped = processed && group.value === 0
      const spoken = processed && !skipped
      return <div key={group.name || 'ones'} style={{
        minWidth: 110, padding: 8, borderRadius: 6, textAlign: 'center', fontSize: 12,
        border: skipped ? '1px dashed var(--border)' : '1px solid var(--border)',
        outline: current ? '3px solid #f59e0b' : 'none', outlineOffset: 1,
        background: spoken ? 'var(--primary)' : 'var(--surface)',
        color: spoken ? 'var(--on-primary, #fff)' : 'var(--text)',
        opacity: skipped ? 0.6 : 1,
      }}>
        <div>{group.name || 'Ones'}</div>
        <div style={{ fontFamily: 'monospace', fontSize: 20, fontWeight: 700 }}>{group.digits}</div>
        <div>{!processed ? 'waiting' : skipped ? 'skipped (0)' : group.text}</div>
      </div>
    })}
  </div>
}

// Words built so far, taken from the frame so the picture matches the step.
function WordsSoFar({ words }) {
  return <p><span>Words so far:</span> <output>{words?.length ? words.join(' ') : 'none yet'}</output></p>
}

// Processed-through index for a frame: every group up to the current one has been read.
function processedFor(frame, run) {
  if (frame.phase === 'done') return run.groups.length - 1
  return frame.groupIndex ?? -1
}

function FrameList({ run, frames, label }) {
  if (!frames.length) return <p><em>{label} does not run for this input.</em></p>
  return <ol>{frames.map((frame, index) => <li key={index}>
    <p>{frame.why}</p>
    <GroupStrip groups={run.groups} currentIndex={frame.groupIndex} processedThrough={processedFor(frame, run)} />
    <WordsSoFar words={frame.words} />
  </li>)}</ol>
}

function Outcome({ run }) {
  return <>
    <GroupStrip groups={run.groups} currentIndex={-1} processedThrough={run.groups.length - 1} />
    <p>Result for the current input: <output>{run.result}</output></p>
  </>
}

function EdgeExample({ scene }) {
  const example = edgeExamples.find(item => item.sceneId === scene.id)
  if (!example) return null
  const sample = buildTrace(parseInput(example.input))
  const last = sample.frames[sample.frames.length - 1]
  return <section aria-label="Edge example">
    <p><strong>{example.label}</strong>: {example.input}</p>
    <GroupStrip groups={sample.groups} currentIndex={-1} processedThrough={sample.groups.length - 1} />
    <p>Result for this example: <output>{sample.result}</output></p>
    {last?.why && <p>{last.why}</p>}
  </section>
}

// The default export draws the scene for one walkthrough step, from the run that the walkthrough uses.
export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (FRAME_SCENES[id]) {
    const frames = run.frames.filter(FRAME_SCENES[id])
    return <>
      <p>{SCENE_TEXT[id]}</p>
      <FrameList run={run} frames={frames} label={scene.title} />
    </>
  }

  if (id.startsWith('edge-')) return <>
    <p>{SCENE_TEXT[id]}</p>
    <EdgeExample scene={scene} />
  </>

  if (id === 'input-output' || id === 'group-split') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Outcome run={run} />
  </>

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}
