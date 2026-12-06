// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses:
// each beat is one trace frame, so the expression strip, the number, the pending operator and the
// deferred-term stack always match the pseudocode line being explained.

// Scene id -> the trace phases it covers. Frames keep their own message and reason.
const SCENE_PHASES = {
  'scene-start': ['init'],
  'scene-read-digits': ['read_digit'],
  'scene-push-terms': ['push'],
  'scene-apply-high': ['apply_high'],
  'scene-remember-operator': ['operator'],
  'scene-sum-stack': ['sum', 'done'],
}

const SCENE_TEXT = {
  'scene-start': 'Set up an empty stack, a number of 0, and a pending + before reading the first character.',
  'scene-read-digits': 'Each digit extends the current number: the number is multiplied by 10 and the digit is added.',
  'scene-push-terms': 'When an operator or the last character arrives, the finished number is pushed as a term (negated after a minus).',
  'scene-apply-high': 'A pending × or ÷ combines the stack top with the number at once, because it binds tighter than + and -.',
  'scene-remember-operator': 'The operator just read becomes the pending operator for the next number, and the number resets to 0.',
  'scene-sum-stack': 'After the last character, the stack holds every deferred term; their sum is the answer.',
}

// Beats for the walkthrough: one per matching frame, narrated from the frame itself.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const phases = SCENE_PHASES[scene.id]
  if (!phases) return []
  return run.frames
    .filter(frame => phases.includes(frame.phase))
    .map(frame => ({ title: scene.title, narration: `${frame.message} ${frame.why}`.trim(), frame }))
}

const CELL = {
  base: { minWidth: 26, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6, border: '1px solid var(--border)' },
  seen: { background: 'var(--surface)', color: 'var(--text)', opacity: 0.45 },
  cursor: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
  ahead: { background: 'var(--surface)', color: 'var(--text)' },
}

// The expression with the character being read highlighted; characters already read are faded.
function ExpressionStrip({ input, index }) {
  return <div aria-label="Expression scan" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0' }}>
    {[...input].map((ch, i) => {
      const state = i === index ? 'cursor' : i < index ? 'seen' : 'ahead'
      return <span key={i} style={{ ...CELL.base, ...CELL[state] }}>{ch === ' ' ? '␠' : ch}</span>
    })}
  </div>
}

// The stack drawn bottom to top; the entry changed by this frame is outlined.
function DeferredStack({ stack, touched }) {
  if (!stack?.length) return <small>stack is empty</small>
  return <div aria-label="Deferred terms" style={{ display: 'flex', gap: 6, alignItems: 'center', flexWrap: 'wrap', margin: '8px 0' }}>
    <span>Stack (top on right):</span>
    {stack.map((value, index) => <span key={index} className="guided-learning__piece" style={{
      fontFamily: 'monospace',
      fontWeight: 700,
      color: value < 0 ? '#991b1b' : undefined,
      outline: index === touched ? '2px solid #f59e0b' : 'none',
      padding: '2px 6px',
      borderRadius: 4,
    }}>{value}</span>)}
    <span>running sum = <output>{stack.reduce((a, b) => a + b, 0)}</output></span>
  </div>
}

// Number and pending operator for this moment in the scan.
function Registers({ num, op }) {
  return <p style={{ margin: '4px 0' }}>number = <code>{num}</code> · pending operator = <code>{op}</code></p>
}

export default function LearningScenes({ scene, run }) {
  const phases = SCENE_PHASES[scene.id]
  if (!phases || !run) return <p>{SCENE_TEXT[scene.id] ?? scene.title}</p>

  const frames = run.frames.filter(frame => phases.includes(frame.phase))
  if (!frames.length) return <>
    <p>{SCENE_TEXT[scene.id]}</p>
    <p><em>This step does not run for the current input.</em></p>
  </>

  return <>
    <p>{SCENE_TEXT[scene.id]}</p>
    <ol style={{ paddingLeft: 18 }}>
      {frames.map((frame, k) => <li key={k}>
        <p style={{ margin: '4px 0' }}>{frame.message}</p>
        <ExpressionStrip input={run.input} index={frame.index} />
        <Registers num={frame.num} op={frame.op} />
        <DeferredStack stack={frame.stack} touched={frame.touched} />
        {frame.why && <p style={{ margin: '4px 0' }}>{frame.why}</p>}
      </li>)}
    </ol>
  </>
}
