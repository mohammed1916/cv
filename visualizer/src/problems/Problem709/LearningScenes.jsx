// Guided-story scenes for To Lower Case. Every picture is drawn from a frame of buildTrace,
// so the highlighted character, its code and the output built so far match the solver exactly.
import { buildTrace } from './algorithm.js'

// Scene ids. storyGuide.json lists phases but no scenes, so the ids are declared here and exported.
// The storyGuide phase ids (start, inspect, update, done) are also accepted as scene ids below.
export const SCENES = [
  { id: 'problem-goal', title: 'What changes and what stays' },
  { id: 'intuition-codes', title: 'Capital letters sit in one block of codes' },
  { id: 'build-start', title: 'Start with an empty output' },
  { id: 'build-shift', title: 'A capital letter moves 32 codes up' },
  { id: 'build-keep', title: 'Any other character is copied' },
  { id: 'done', title: 'Return the finished text' },
  { id: 'edge-boundaries', title: 'Characters right next to A and Z' },
  { id: 'edge-no-letters', title: 'Text with no capital letters' },
]

const SCENE_TITLES = Object.fromEntries(SCENES.map(scene => [scene.id, scene.title]))

const TEXT = {
  'problem-goal': 'We receive a piece of text. Every capital English letter must become its small form, and every other character, such as digits, spaces, punctuation and letters that are already small, must come out exactly as it went in.',
  'intuition-codes': 'Reason first: each character is stored as a number. The capitals A to Z use the consecutive codes 65 to 90, and the small letters a to z use 97 to 122, the same order exactly 32 higher. So one range check decides whether a character is a capital, and adding 32 turns it into its small partner. Nothing else needs to move.',
}

// Authored edge inputs (not from the problem statement). Each expected result is checked against the solver.
const EDGE_CASES = {
  // @ is code 64 and [ is code 91: the neighbours just outside the capital block.
  'edge-boundaries': { input: '@AZ[', answer: '@az[' },
  'edge-no-letters': { input: 'ok 7?', answer: 'ok 7?' },
}

function sceneTitle(scene) {
  return SCENE_TITLES[scene.id] ?? scene.title ?? scene.id
}

function charName(ch) {
  return ch === ' ' ? 'the space' : `"${ch}"`
}

// Narration for one frame, built only from fields the trace records.
function narrate(frame, input) {
  if (frame.phase === 'start') return `The output starts empty. We will read all ${input.length} character(s) from left to right and decide for each one whether it is a capital letter.`
  if (frame.phase === 'done') return `Every character has been read, so the loop ends and the output "${frame.result}" is returned.`
  const { left } = frame.compare
  const code = left.value
  if (frame.phase === 'shift') return `Position ${frame.index}: ${charName(frame.from)} has code ${code}, inside the capital range 65 to 90. Adding 32 gives ${code + 32}, which is "${frame.to}", so "${frame.to}" is appended. Output so far: "${frame.out}".`
  const side = code < 65 ? 'below 65' : 'above 90'
  return `Position ${frame.index}: ${charName(frame.from)} has code ${code}, which is ${side}, so it is not a capital letter and is appended unchanged. Output so far: "${frame.out}".`
}

function beatsFor(frames, title, input) {
  return frames.map(frame => ({ title, narration: narrate(frame, input), frame }))
}

// Pure beat list. Frames always come from buildTrace: the current run, or a checked authored edge input.
export function getLearningSteps({ scene, run }) {
  const id = scene?.id
  const title = sceneTitle(scene ?? {})
  if (TEXT[id]) return [{ title, narration: TEXT[id], frame: null }]
  if (EDGE_CASES[id]) {
    const { input, answer } = EDGE_CASES[id]
    const trace = buildTrace(input)
    if (trace.result !== answer) throw new Error(`Edge scene ${id} expects ${answer}, solver gives ${trace.result}`)
    return beatsFor(trace.frames, title, input).map(beat => ({ ...beat, run: trace }))
  }
  const frames = run?.frames ?? []
  const input = run?.input ?? ''
  const pick = (...phases) => beatsFor(frames.filter(f => phases.includes(f.phase)), title, input)
  if (id === 'build-start' || id === 'start') return pick('start')
  if (id === 'build-shift' || id === 'update') return pick('shift')
  if (id === 'build-keep') return pick('keep')
  if (id === 'inspect') return pick('shift', 'keep')
  if (id === 'done') return pick('done')
  // Unknown scene id: show the whole walk so the scene is never empty.
  return beatsFor(frames, title, input)
}

const box = { fontFamily: 'monospace', minWidth: 30, padding: '3px 6px', border: '1px solid var(--border, #ccc)', borderRadius: 6, display: 'inline-grid', justifyItems: 'center', background: 'var(--surface2, #f5f5f5)', color: 'var(--text, inherit)' }
const focus = { background: 'var(--primary, #0891b2)', color: 'var(--on-primary, #fff)', borderColor: 'var(--primary, #0891b2)', fontWeight: 700 }
const done = { opacity: 0.6 }

const shown = ch => (ch === ' ' ? '␠' : ch)

// The input characters with their codes; the frame's current character is highlighted, read ones are dimmed.
function CharStrip({ input, frame }) {
  return <div aria-label="Input characters with their codes" style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
    {[...input].map((ch, i) => {
      const code = ch.charCodeAt(0)
      const capital = code >= 65 && code <= 90
      const active = frame && frame.phase !== 'done' && frame.index === i
      const read = frame && (frame.phase === 'done' || i < frame.index)
      return <span key={i} style={{ ...box, ...(read ? done : {}), ...(active ? focus : {}) }}>
        <small>{i}</small>
        <strong>{shown(ch)}</strong>
        <small>{code}{capital ? ' A–Z' : ''}</small>
      </span>
    })}
  </div>
}

// The range check for the current character: where its code falls relative to the 65–90 block.
function RangeCheck({ frame }) {
  if (!frame?.compare) return null
  const code = frame.compare.left.value
  return <p>
    Code <strong>{code}</strong>: {frame.phase === 'shift'
      ? <>65 ≤ {code} ≤ 90, shift to <strong>{code + 32}</strong> = "{frame.to}"</>
      : <>{code < 65 ? `${code} < 65` : `${code} > 90`}, copy "{shown(frame.from)}" as it is</>}
  </p>
}

function BeatView({ beat, input }) {
  const { frame } = beat
  return <li style={{ marginBottom: 12 }}>
    <p><strong>{frame?.message}</strong></p>
    <CharStrip input={input} frame={frame} />
    <RangeCheck frame={frame} />
    <p>Output so far: <output><code>{frame?.out ? frame.out.replace(/ /g, '␠') : '(empty)'}</code></output></p>
    <p>{beat.narration}</p>
  </li>
}

export default function LearningScenes({ scene, run }) {
  const beats = getLearningSteps({ scene, run })
  if (!beats.length) return <p>{run ? 'This step does not occur for the current input.' : 'No valid input.'}</p>
  const pictured = beats.filter(beat => beat.frame)
  if (!pictured.length) return <>{beats.map((beat, index) => <p key={index}>{beat.narration}</p>)}</>
  return <>
    <h3>{beats[0].title}</h3>
    {beats[0].run && <p><em>This scene uses a separate authored input so the case can be seen on its own.</em></p>}
    <ol>{pictured.map((beat, index) => <BeatView key={index} beat={beat} input={(beat.run ?? run).input} />)}</ol>
  </>
}
