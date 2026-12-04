// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { getLearningSteps, edgeMatches } from './learningSteps.js'

export { getLearningSteps }

// The array as cells. Cells inside the window [from, to) are highlighted.
function Row({ run, from = -1, to = -1, best = null }) {
  const { nums } = run.input
  return <div className="guided-learning__pieces" aria-label="nums">
    {nums.map((value, i) => {
      const inWindow = i >= from && i < to
      const isBest = best !== null && i >= best && i < best + run.input.k
      return <span key={i} className="guided-learning__piece" data-index={i}
        data-tone={isBest && inWindow ? 'best-and-current' : isBest ? 'best' : inWindow ? 'candidate' : undefined}
        style={{ fontWeight: inWindow ? 700 : 400, outline: isBest ? '2px solid var(--primary)' : 'none' }}>
        {value}
      </span>
    })}
  </div>
}

function EdgeNote({ id, run }) {
  const matches = edgeMatches(id, run)
  return <p role="status">{matches ? 'This input is the case this scene describes.' : 'This input is a different case; the example for this scene is in the input picker.'}</p>
}

export default function LearningScenes({ scene, run }) {
  const { nums, k } = run.input
  const id = scene.id
  const lastStart = nums.length - k
  const finalStart = run.frames.at(-1).start
  const comparisons = run.frames.filter(f => f.phase === 'compare')

  if (id === 'problem-input-output') return <>
    <p>Input: nums has {nums.length} distinct values and k is {k}.</p>
    <Row run={run} />
    <p>Output: the window of {k} values that is lexicographically largest.</p>
  </>
  if (id === 'problem-candidates') return <>
    <p>Candidates start at index 0 through {lastStart}, which is {lastStart + 1} windows.</p>
    <Row run={run} from={0} to={k} />
  </>
  if (id === 'req-window-length') return <>
    <p>Each candidate is exactly {k} values long.</p>
    <Row run={run} from={0} to={k} />
  </>
  if (id === 'req-legal-starts') return <>
    <p>Legal starts: 0 to {lastStart}. A start beyond that would run past the end.</p>
    <Row run={run} from={lastStart} to={nums.length} />
  </>
  if (id === 'req-distinct-values') return <>
    <p>All {nums.length} values are different, so no two windows tie on their first value.</p>
    <Row run={run} />
  </>
  if (id === 'req-lex-compare') return <>
    <p>Windows are compared at their first difference, which here is the first element.</p>
    <Row run={run} from={0} to={k} />
  </>
  if (id.startsWith('edge-') || id === 'long-run') return <>
    <Row run={run} from={finalStart} to={finalStart + k} best={finalStart} />
    <EdgeNote id={id} run={run} />
  </>
  if (id === 'idea-first-value' || id === 'idea-only-starts') return <>
    <p>{lastStart + 1} legal starts; only their first values are compared.</p>
    <Row run={run} from={0} to={1} />
  </>
  if (id === 'idea-keep-best') return <>
    <p>The stored start ends at index {finalStart}.</p>
    <Row run={run} from={finalStart} to={finalStart + k} best={finalStart} />
  </>
  if (id === 'alt-compare-all') return <p>Comparing whole windows costs up to k reads per start, so this input costs about {(lastStart + 1) * k} reads.</p>
  if (id === 'alt-sort-starts') return <p>Sorting {lastStart + 1} starts is more work than one scan over them.</p>
  if (id === 'alt-linear-scan' || id === 'select-linear-scan') return <>
    <p>One pass with {comparisons.length} comparisons, then one slice.</p>
    <Row run={run} from={finalStart} to={finalStart + k} best={finalStart} />
  </>
  if (id.startsWith('build-')) return <>
    <p role="status">Use the walkthrough to step through each phase of this run.</p>
    <Row run={run} from={finalStart} to={finalStart + k} best={finalStart} />
  </>
  return null
}
