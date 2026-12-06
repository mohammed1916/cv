import { getLearningSteps, edgeExamples } from './learningSteps.js'

export { getLearningSteps }

const IMPLEMENTATION_IDS = ['choose', 'first', 'second', 'done']
const EDGE_IDS = ['equal-scores', 'no-removable-pairs', 'exposed-pair', 'single-letter']

// Letters of the string, with every ab or ba highlighted so the removable pairs are visible.
function Letters({ text }) {
  const marked = new Set()
  for (let i = 0; i + 1 < text.length; i++) {
    const pair = text.slice(i, i + 2)
    if (pair === 'ab' || pair === 'ba') { marked.add(i); marked.add(i + 1) }
  }
  return <div className="guided-learning__pieces" aria-label="Letters">
    {text.length ? [...text].map((c, i) => <span key={i} className="guided-learning__piece" data-tone={marked.has(i) ? 'pair' : undefined}
      style={marked.has(i) ? { fontWeight: 700, borderColor: 'var(--primary)' } : undefined}>{c}</span>) : <span>empty string</span>}
  </div>
}

function Stack({ stack }) {
  return <ol aria-label="Stack, bottom to top" className="guided-learning__pieces">
    {stack.length ? stack.map((c, i) => <li key={i} className="guided-learning__piece">{c}</li>) : <li>empty</li>}
  </ol>
}

// Each scene reads the same run as the walkthrough; implementation scenes also read the beat's frame.
export default function LearningScenes({ scene, run, beat }) {
  const id = scene.id
  const step = beat?.step
  if (id === 'input-output') return <>
    <p>Input string <code>{run.input.s}</code>, with ab worth {run.input.x} and ba worth {run.input.y}.</p>
    <Letters text={run.input.s} />
    <p>The output is the highest total score.</p>
  </>
  if (id === 'expected-score') return <>
    <p role="status">Answer: <strong>{run.result}</strong></p>
    <Letters text={run.input.s} />
  </>
  if (EDGE_IDS.includes(id)) return <>
    <p>Edge case: {edgeExamples[id].label.toLowerCase()}. Current input <code>{run.input.s}</code>.</p>
    <Letters text={run.input.s} />
    <p role="status">Answer for the current input: <strong>{run.result}</strong></p>
  </>
  if (IMPLEMENTATION_IDS.includes(id)) {
    if (!step || step.letter === undefined) return <>
      <p>{step ? step.message : 'No letters are left for this pass.'}</p>
      <Stack stack={step?.stack ?? []} />
      {step?.snapshot && <dl><dt>Pairs removed so far</dt><dd>{step.snapshot.taken}</dd></dl>}
    </>
    // The letters being scanned in this pass, with the current letter highlighted; the stack sits beside them.
    return <>
      <p>{step.message}</p>
      <div className="guided-learning__pieces" aria-label="Letters being scanned">
        {[...step.source].map((c, i) => <span key={i} className="guided-learning__piece"
          data-tone={i === step.position ? 'pair' : undefined}
          style={{ fontWeight: i === step.position ? 700 : 400, borderColor: i === step.position ? 'var(--primary)' : undefined,
            opacity: i < step.position ? 0.5 : 1 }}>{c}</span>)}
      </div>
      <p><small>Letter {step.position + 1} of {step.source.length}: <code>{step.letter}</code>. {step.paired ? 'It completes a pair with the top, so both leave the stack.' : 'It is pushed onto the stack.'}</small></p>
      <Stack stack={step.stack} />
      <dl><dt>Pairs removed so far</dt><dd>{step.snapshot.taken}</dd></dl>
    </>
  }
  return <>
    <Letters text={run.input.s} />
    {id === 'chosen-approach' && <p>Points: first pass, then second pass.</p>}
  </>
}
