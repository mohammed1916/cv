// Guided-story scenes for Problem 68. Every picture is drawn from one trace frame of the run the
// walkthrough uses (or from an authored sample when the run never reaches that case).
import { buildTrace, parseInput } from './algorithm.js'

const SAMPLE_EDGE = '{"words":["alpha","beta","gamma"],"maxWidth":6}'

// Scene id -> the frames it shows. Each matching frame becomes one beat in the story.
const SCENE_FILTERS = {
  'impl-init': frame => frame.phase === 'init',
  'req-fit': frame => frame.phase === 'close_line' && frame.compare != null,
  'impl-pack': frame => frame.phase === 'pack_word',
  'impl-justify': frame => frame.phase === 'justify' && !frame.last && frame.gaps.length > 0,
  'edge-single-word': frame => frame.phase === 'justify' && !frame.last && frame.gaps.length === 0 && frame.produced != null,
  'impl-last-line': frame => frame.last === true,
  'impl-done': frame => frame.done === true,
}

const SCENE_TEXT = {
  'input-output': 'The input is a list of words and a width. The output is a list of lines, and every line must be exactly the width long. Words keep their order, and each line holds as many words as fit.',
  'req-fit': 'Before a word joins the line, its width is counted: the letters already in the line, one space for each gap, and the new word. If that total is above the width, the line closes first.',
  'impl-init': 'Start with an empty line buffer and no finished lines. The width budget is the maxWidth from the input.',
  'impl-pack': 'A word that fits is added to the buffer, and the letter count is updated so the next fit check uses the new total.',
  'impl-justify': 'A full line spreads its spare columns across the gaps. The spare columns are shared evenly, and any remainder goes to the leftmost gaps.',
  'edge-single-word': 'A line with one word has no gaps to widen, so that word is left-justified and the rest of the line is padded with spaces on the right.',
  'impl-last-line': 'The last line is never spread out. Its words keep single spaces and the rest of the width is padded on the right.',
  'impl-done': 'Every word is now on a finished line, and each finished line has exactly maxWidth characters.',
}

// Authored sample run used when the current run never reaches a scene's case.
const SAMPLE_BY_SCENE = {
  'edge-single-word': SAMPLE_EDGE,
  'impl-justify': '{"words":["ab","cd","ef","gh"],"maxWidth":9}',
}

function sampleRun(text) {
  const input = parseInput(text)
  return { input, frames: buildTrace(input).frames }
}

// Frames for one scene: the run's own frames when it has any, otherwise the authored sample.
function framesFor(sceneId, run) {
  const test = SCENE_FILTERS[sceneId]
  const own = run?.frames?.filter(test) ?? []
  if (own.length) return { input: run.input, frames: own }
  const sample = sampleRun(SAMPLE_BY_SCENE[sceneId] ?? SAMPLE_EDGE)
  return { input: sample.input, frames: sample.frames.filter(test) }
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  if (scene.id === 'input-output') {
    return [{ title: scene.title, narration: SCENE_TEXT['input-output'], frame: null, input: run.input }]
  }
  if (!SCENE_FILTERS[scene.id]) return []
  const { input, frames } = framesFor(scene.id, run)
  return frames.map(frame => ({ title: scene.title, narration: `${SCENE_TEXT[scene.id]} ${frame.why}`, frame, input }))
}

// Words of a line with each gap drawn as that many columns, so the spread is visible.
function JustifiedLine({ words, gaps, width }) {
  return <div className="lw-line" aria-label="Justified line" style={{ '--w': width }}>
    {words.map((word, k) => <span key={k}>
      {word}
      {k < words.length - 1 && <span className="lw-gap" style={{ width: `${gaps[k]}ch` }} />}
    </span>)}
  </div>
}

function Ruler({ width, used }) {
  return <div className="lw-ruler" aria-label={`Width ${width}`}>
    <div className="lw-bar"><i style={{ width: `${Math.min(100, (used / width) * 100)}%` }} /></div>
    <small>{used} / {width} columns</small>
  </div>
}

function WordStrip({ words, placed, bufferCount, trying }) {
  return <div className="lw-words" aria-label="Words in order">
    {words.map((word, index) => {
      const cls = index < placed ? 'lw-word--done'
        : index < placed + bufferCount ? 'lw-word--buffer'
          : index === trying ? 'lw-word--trying' : 'lw-word--pending'
      return <span key={index} className={`lw-word ${cls}`}>{word}</span>
    })}
  </div>
}

function FitCheck({ frame, input }) {
  const { cur, curLen, trying: word, projected, compare, placed, index } = frame
  return <>
    <WordStrip words={input.words} placed={placed} bufferCount={cur.length} trying={index} />
    <p aria-label="Width sum">
      {cur.length > 0
        ? <>{curLen} letters + {cur.length} space(s) + {word.length} letters = <output>{projected}</output></>
        : <>"{word}" alone is <output>{projected}</output> wide</>}
      {' '}compared with <output>{compare.right.value}</output>.
    </p>
    <Ruler width={input.maxWidth} used={projected} />
    <p><strong>{compare.verdict}</strong></p>
  </>
}

function Packing({ frame, input }) {
  const bufferWidth = frame.cur.reduce((sum, w) => sum + w.length, 0) + Math.max(0, frame.cur.length - 1)
  return <>
    <WordStrip words={input.words} placed={frame.placed} bufferCount={frame.cur.length} trying={-1} />
    <p>Buffer: {frame.cur.length === 0 ? 'empty' : <output>{frame.cur.join(' ')}</output>}</p>
    <Ruler width={input.maxWidth} used={bufferWidth} />
  </>
}

function Init({ input }) {
  return <>
    <p>Buffer: <output>empty</output>, no finished lines yet.</p>
    <Ruler width={input.maxWidth} used={0} />
  </>
}

function Justify({ frame, input }) {
  const width = input.maxWidth
  return <>
    <JustifiedLine words={frame.cur} gaps={frame.gaps} width={width} />
    <p>Gap sizes, left to right: <output>{frame.gaps.join(', ')}</output></p>
    <Ruler width={width} used={frame.produced.length} />
  </>
}

function SingleWord({ frame, input }) {
  return <>
    <JustifiedLine words={frame.cur} gaps={[]} width={input.maxWidth} />
    <p>Only one word, so it is left-justified with <output>{frame.produced.length - frame.cur[0].length}</output> trailing space(s).</p>
  </>
}

function LastLine({ frame, input }) {
  return <>
    <JustifiedLine words={frame.cur} gaps={frame.cur.slice(1).map(() => 1)} width={input.maxWidth} />
    <p>Single spaces between words, then <output>{frame.trailing}</output> trailing space(s) padded on the right.</p>
    <Ruler width={input.maxWidth} used={frame.produced.length} />
  </>
}

function Finished({ frame, input }) {
  return <>
    <p>{frame.lines.length} line(s), each {input.maxWidth} characters wide:</p>
    <div className="lw-finished">
      {frame.lines.map((line, k) => <pre key={k} className="lw-line-pre">{line}</pre>)}
    </div>
  </>
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id
  const frame = beat?.frame
  const input = beat?.input ?? run?.input
  const body = (() => {
    if (!input) return null
    if (id === 'input-output') return <>
      <p>Words: <output>{input.words.join(' | ')}</output>, width <output>{input.maxWidth}</output>.</p>
      <Ruler width={input.maxWidth} used={0} />
    </>
    if (!frame) return null
    if (id === 'req-fit') return <FitCheck frame={frame} input={input} />
    if (id === 'impl-init') return <Init input={input} />
    if (id === 'impl-pack') return <Packing frame={frame} input={input} />
    if (id === 'impl-justify') return <Justify frame={frame} input={input} />
    if (id === 'edge-single-word') return <SingleWord frame={frame} input={input} />
    if (id === 'impl-last-line') return <LastLine frame={frame} input={input} />
    if (id === 'impl-done') return <Finished frame={frame} input={input} />
    return null
  })()
  return <section className="lw-scene">
    <p>{SCENE_TEXT[id] ?? scene.title}</p>
    {body ?? <p><em>This case does not occur for the current input.</em></p>}
    <style>{`
      .lw-scene{display:flex;flex-direction:column;gap:10px}
      .lw-words{display:flex;flex-wrap:wrap;gap:6px}
      .lw-word{padding:4px 8px;border-radius:6px;border:2px solid var(--border);font:600 13px monospace;background:var(--surface)}
      .lw-word--done{background:#e5e7eb;color:#6b7280;border-color:#d1d5db}
      .lw-word--buffer{background:#dbeafe;border-color:#0ea5e9;color:#0c4a6e}
      .lw-word--trying{background:#fef3c7;border-color:#f59e0b;color:#92400e}
      .lw-ruler{display:flex;flex-direction:column;gap:4px;font-size:12px}
      .lw-bar{height:10px;border-radius:5px;background:var(--surface2);overflow:hidden;border:1px solid var(--border)}
      .lw-bar i{display:block;height:100%;background:#3b82f6}
      .lw-line{font:600 13px/1.4 monospace;white-space:pre;padding:6px 8px;border-radius:4px;border:1px solid var(--border);background:var(--surface);overflow-x:auto}
      .lw-gap{display:inline-block;background:#fde68a;border-radius:2px}
      .lw-finished{display:flex;flex-direction:column;gap:4px}
      .lw-line-pre{margin:0;font:600 13px/1.4 monospace;white-space:pre;padding:6px 8px;border-radius:4px;border:1px solid var(--border);background:var(--surface);overflow-x:auto}
    `}</style>
  </section>
}
