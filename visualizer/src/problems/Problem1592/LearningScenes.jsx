// Scenes for the guided story. Every value shown is taken from the same run the walkthrough uses.
import { getLearningSteps } from './learningSteps.js'

export { getLearningSteps }

const show = text => text.replace(/ /g, '␣')

function Text({ label, value }) {
  return <p><strong>{label}</strong> <code aria-label={label}>{`"${show(value)}"`}</code></p>
}

export default function LearningScenes({ scene, run }) {
  const { input, words, spaces, gap, extra, result } = run
  const frames = run.frames.filter(frame => frame.phase === scene.id)
  const latest = frames.at(-1)
  const id = scene.id

  if (id === 'input-output') return <>
    <Text label="Input" value={input} />
    <p>{words.length} words and {spaces} spaces. The output keeps the words in order.</p>
  </>
  if (id === 'goal') return <>
    <Text label="Output" value={result} />
    <p>Gaps are equal where possible; any remainder sits at the end.</p>
  </>
  if (['single-word', 'no-spaces', 'leading-trailing', 'remainder-last', 'many-gaps', 'words-unchanged'].includes(id)) return <>
    <Text label="Input" value={input} />
    <p>Words: {words.length}. Spaces: {spaces}. Gap: {words.length > 1 ? gap : 'none'}. Remainder at end: {words.length > 1 ? extra : spaces}.</p>
    <Text label="Output" value={result} />
  </>
  if (['length-kept', 'input-rules'].includes(id)) return <>
    <Text label="Input" value={input} />
    <p>Input length {input.length}, output length {result.length}.</p>
  </>
  if (['count-first', 'share-gaps', 'remainder-end', 'chosen-approach'].includes(id)) return <>
    <p>Words {words.length}, spaces {spaces}, gaps {Math.max(words.length - 1, 0)}.</p>
  </>
  if (['round-robin', 'fractional-positions', 'leftover-first-gap'].includes(id)) return <>
    <p>This option is compared against the chosen approach on the same input.</p>
    <Text label="Chosen output" value={result} />
  </>
  if (['scan', 'share', 'build', 'done'].includes(id)) return <>
    <p role="status">{latest?.message ?? 'Nothing to show for this step.'}</p>
    <Text label="Output so far" value={latest?.snapshot?.out ?? input} />
  </>
  return <Text label="Input" value={input} />
}
