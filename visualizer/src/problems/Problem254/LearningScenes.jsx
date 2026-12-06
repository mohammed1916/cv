// Scenes for the guided story. Every picture is drawn from the frames of the same run the walkthrough uses.
// The frames come from algorithm.js buildTrace: each one records the phase, the remaining value, the candidate
// factor, the factors chosen so far, and the combinations recorded up to that point.

export const SCENE_IDS = ['start', 'bound-test', 'divisor-test', 'record-pair', 'recurse-quotient', 'finish']

// Which trace phases each scene draws. Keeping this mapping in one place keeps the picture and the code line in step.
const SCENE_PHASES = {
  'start': ['init'],
  'bound-test': ['try'],
  'divisor-test': ['skip', 'found'],
  'record-pair': ['found'],
  'recurse-quotient': ['descend'],
  'finish': ['done'],
}

const SCENE_TEXT = {
  'start': 'We begin with the whole value n, an empty answer, and the smallest allowed factor 2.',
  'bound-test': 'A candidate is tried only while its square still fits in the remaining value. This stops the search early.',
  'divisor-test': 'The remaining value is divided by the candidate. A remainder of zero means it is a factor; otherwise we skip it.',
  'record-pair': 'When the candidate divides the remaining value, the pair [factor, remaining / factor] is added to the answer.',
  'recurse-quotient': 'The partner is split again, using factors no smaller than the current one, so each list is written in order once.',
  'finish': 'No candidate can still satisfy factor × factor ≤ remaining, so every valid split has been recorded.',
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const phases = SCENE_PHASES[scene.id]
  if (!phases) return []
  const frames = run.frames.filter(frame => phases.includes(frame.phase))
  return frames.map(frame => ({ title: scene.title, narration: frame.why, frame }))
}

// A bar pair: the square of the candidate against the remaining value, drawn to the same scale.
function BoundBars({ left, right }) {
  const scale = Math.max(left.value, right.value, 1)
  const bar = (item, tone) => <div>
    <small>{item.label} = {item.value}</small>
    <div style={{ height: 10, background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 4 }}>
      <div style={{ width: `${(item.value / scale) * 100}%`, height: '100%', background: tone, borderRadius: 4 }} />
    </div>
  </div>
  return <div aria-label="Square against remaining value" style={{ display: 'grid', gap: 6, margin: '8px 0' }}>
    {bar(left, 'var(--primary)')}
    {bar(right, 'var(--border)')}
  </div>
}

// The factors chosen so far, drawn as a chain. The newest factor is highlighted.
function PathChain({ path, highlightLast }) {
  if (!path?.length) return <small>nothing chosen yet</small>
  return <div aria-label="Factors chosen so far" style={{ display: 'flex', gap: 4, alignItems: 'center', flexWrap: 'wrap' }}>
    {path.map((factor, index) => <span key={index} style={{
      fontFamily: 'monospace', padding: '3px 8px', borderRadius: 6, border: '1px solid var(--border)',
      background: highlightLast && index === path.length - 1 ? 'var(--primary)' : 'var(--surface)',
      color: highlightLast && index === path.length - 1 ? 'var(--on-primary, #fff)' : 'var(--text)',
    }}>{factor}</span>)}
  </div>
}

// The combinations recorded so far. The last one is highlighted when this frame records it.
function AnswerChips({ answer, highlightLast }) {
  if (!answer?.length) return <small>no combinations recorded yet</small>
  return <div aria-label="Recorded combinations" style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
    {answer.map((combo, index) => {
      const latest = highlightLast && index === answer.length - 1
      return <span key={index} style={{
        fontFamily: 'monospace', padding: '4px 8px', borderRadius: 6, border: latest ? '2px solid var(--primary)' : '1px solid var(--border)',
        background: latest ? 'var(--primary)' : 'var(--surface)', color: latest ? 'var(--on-primary, #fff)' : 'var(--text)', fontWeight: latest ? 700 : 400,
      }}>{combo.join(' × ')}</span>
    })}
  </div>
}

export default function LearningScenes({ scene, beat, run }) {
  const frame = beat?.frame
  const text = SCENE_TEXT[scene.id] ?? scene.title

  if (!run) return <p>{text}</p>
  if (!frame) {
    const count = run.frames.filter(item => (SCENE_PHASES[scene.id] ?? []).includes(item.phase)).length
    return <>
      <p>{text}</p>
      <p><em>{count ? `This step runs ${count} time(s) for the current input.` : 'This step does not run for the current input.'}</em></p>
    </>
  }

  const highlightRecord = frame.phase === 'found' || frame.phase === 'descend'
  return <div>
    <p>{text}</p>
    <p>Remaining value: <output aria-label="Remaining value"><strong style={{ fontFamily: 'monospace' }}>{frame.remaining}</strong></output>
      {frame.factor !== null && frame.factor !== undefined && <> and candidate factor <output><strong style={{ fontFamily: 'monospace' }}>{frame.factor}</strong></output></>}
    </p>
    {frame.compare?.op === '<=' && frame.factor !== null && <BoundBars left={frame.compare.left} right={frame.compare.right} />}
    {frame.compare?.op === '≠' || frame.compare?.op === '=' ? <p>
      <code>{frame.compare.left.label}</code> = {frame.compare.left.value}, so {frame.compare.op === '=' ? 'it divides evenly' : 'it leaves a remainder'}.
    </p> : null}
    {frame.compare && <p><em>{frame.compare.verdict}</em></p>}
    <div><small>Chosen so far:</small> <PathChain path={frame.path} highlightLast={frame.phase === 'descend'} /></div>
    <div style={{ marginTop: 8 }}><small>Answer so far:</small> <AnswerChips answer={frame.answer} highlightLast={highlightRecord} /></div>
  </div>
}
