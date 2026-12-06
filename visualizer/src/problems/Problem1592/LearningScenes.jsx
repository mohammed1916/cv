// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { getLearningSteps } from './learningSteps.js'

export { getLearningSteps }

const cellStyle = (on, space) => ({
  minWidth: 22, height: 26, display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
  fontFamily: 'monospace', borderRadius: 4, border: '1px solid var(--border)', padding: '0 3px',
  fontWeight: on ? 700 : 400,
  background: on ? 'var(--primary)' : space ? 'transparent' : 'var(--surface)',
  color: on ? 'var(--on-primary, #fff)' : 'var(--text)',
  borderStyle: space ? 'dashed' : 'solid',
})

// The input as cells. Spaces are dashed empty boxes; the highlighted index is the position being read.
function CellRow({ text, at = -1, label = 'Input cells' }) {
  return <div aria-label={label} style={{ display: 'flex', gap: 3, flexWrap: 'wrap', margin: '8px 0' }}>
    {[...text].map((c, i) => <span key={i} title={`position ${i}`} style={cellStyle(i === at, c === ' ')}>
      {c === ' ' ? ' ' : c}
    </span>)}
  </div>
}

// The gap plan: each gap is a box of spaces, and leftovers sit at the end after the last word.
function GapPlan({ words, gap, extra }) {
  const gaps = Math.max(words.length - 1, 0)
  return <figure aria-label="Gap plan" style={{ margin: '8px 0' }}>
    <div style={{ display: 'flex', gap: 4, alignItems: 'center', flexWrap: 'wrap' }}>
      {words.map((w, i) => <span key={i} style={{ display: 'inline-flex', gap: 4, alignItems: 'center' }}>
        <span style={cellStyle(true, false)}>{w}</span>
        {i < gaps && <span aria-label={`gap ${i + 1}`} style={{ ...cellStyle(false, true), minWidth: Math.max(gap, 1) * 10 }}>
          {gap} sp
        </span>}
      </span>)}
      {words.length > 1 && <span aria-label="remainder" style={cellStyle(false, true)}>+{extra} at end</span>}
    </div>
    <figcaption>
      {words.length > 1
        ? `${gaps} gaps, each ${gap} space${gap === 1 ? '' : 's'}; ${extra} leftover at the end.`
        : `One word has no gaps, so all spaces trail it.`}
    </figcaption>
  </figure>
}

function Text({ label, value }) {
  return <p><strong>{label}</strong> <code aria-label={label}>{`"${value.replace(/ /g, '␣')}"`}</code></p>
}

export default function LearningScenes({ scene, run }) {
  const { input, words, spaces, gap, extra, result } = run
  const frames = run.frames.filter(frame => frame.phase === scene.id)
  const latest = frames.at(-1)
  const id = scene.id
  const gaps = Math.max(words.length - 1, 0)

  if (id === 'input-output') return <>
    <CellRow text={input} />
    <p>{words.length} words and {spaces} spaces. The output keeps the words in order.</p>
  </>
  if (id === 'goal') return <>
    <CellRow text={result} label="Output cells" />
    <p>Gaps are equal where possible; any remainder sits at the end.</p>
  </>
  if (['single-word', 'no-spaces', 'leading-trailing', 'remainder-last', 'many-gaps', 'words-unchanged'].includes(id)) return <>
    <CellRow text={input} label="Input cells" />
    <GapPlan words={words} gap={gap} extra={extra} />
    <p>Words: {words.length}. Spaces: {spaces}. Gaps: {gaps}.</p>
    <CellRow text={result} label="Output cells" />
  </>
  if (['length-kept', 'input-rules'].includes(id)) return <>
    <CellRow text={input} label="Input cells" />
    <CellRow text={result} label="Output cells" />
    <p>Input length {input.length}, output length {result.length}.</p>
  </>
  if (['count-first', 'share-gaps', 'remainder-end', 'chosen-approach'].includes(id)) return <>
    <GapPlan words={words} gap={gap} extra={extra} />
    <p>Words {words.length}, spaces {spaces}, gaps {gaps}.</p>
  </>
  if (['round-robin', 'fractional-positions', 'leftover-first-gap'].includes(id)) return <>
    <p>This option is compared against the chosen approach on the same input.</p>
    <GapPlan words={words} gap={gap} extra={extra} />
    <Text label="Chosen output" value={result} />
  </>
  if (['scan', 'share', 'build', 'done'].includes(id)) return <>
    <p role="status">{latest?.message ?? 'Nothing to show for this step.'}</p>
    {id === 'scan' && <CellRow text={input} at={latest?.index ?? -1} label="Scan position" />}
    {(id === 'share' || id === 'build' || id === 'done') && <GapPlan words={words} gap={gap} extra={extra} />}
    {id === 'build' && <CellRow text={latest?.snapshot?.out ?? ''} label="Built so far" />}
    {id === 'done' && <CellRow text={result} label="Final cells" />}
    <Text label="Output so far" value={latest?.snapshot?.out ?? input} />
  </>
  return <Text label="Input" value={input} />
}
