// Scenes for the guided story. Every picture is drawn from the run the walkthrough uses, or from an authored input.
import { INT_MIN, INT_MAX, buildTrace } from './algorithm';
import { edgeInputs } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };
const LO = BigInt(INT_MIN);
const HI = BigInt(INT_MAX);
const PARSE_EXAMPLE = '  -0a9';
const IMPLEMENTATION_SCENES = new Set(['skip-spaces', 'read-sign', 'read-digits', 'stop-scan', 'clamp-low', 'clamp-high', 'return-result']);
const PHASE_LABEL = { whitespace: 'skip', sign: 'sign', digit: 'digit', stop: 'stop' };
const MATCH_PHASES = new Set(['whitespace', 'sign', 'digit']);
const ORDER = ['skip spaces', 'read sign', 'read digits', 'stop at non-digit'];

// The signed value a frame holds before any clamp.
function signedOf(frame) {
  return BigInt(frame.unsignedValue) * BigInt(frame.sign);
}

// The last frame of a trace always holds the value before the final clamp.
function finalSigned(frames) {
  return signedOf(frames[frames.length - 1]);
}

// Label for each input index, taken from the frame that reads that character.
function phaseLabels(frames) {
  const labels = {};
  for (const frame of frames) {
    if (frame.currentChar != null && PHASE_LABEL[frame.phase]) labels[frame.index] = PHASE_LABEL[frame.phase];
  }
  return labels;
}

// The input string as cells. tone(i) returns 'hot', 'read' or null; labels(i) gives a small caption under the cell.
function CharRow({ text, tone = () => null, labels = () => null, label = 'Input characters' }) {
  if (!text) return <span style={chip} aria-label={label}>no characters</span>;
  return <div aria-label={label} style={{ display: 'flex', gap: 4, flexWrap: 'wrap', justifyContent: 'center', margin: '8px 0' }}>
    {text.split('').map((ch, i) => {
      const t = tone(i);
      const hot = t === 'hot';
      const read = t === 'read';
      return <span key={i} style={{ display: 'grid', justifyItems: 'center', gap: 2 }}>
        <span style={{
          minWidth: 28, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6,
          border: '1px solid var(--border)', fontWeight: hot ? 700 : 400,
          background: hot ? 'var(--primary)' : read ? 'var(--surface2)' : 'var(--surface)',
          color: hot ? 'var(--on-primary, #fff)' : 'var(--text)',
        }}>{ch === ' ' ? '␠' : ch}</span>
        <small>{labels(i) ?? ' '}</small>
      </span>;
    })}
  </div>;
}

// The value on a bar from INT_MIN to INT_MAX. A value outside the range is drawn at the end it is clamped to.
function ValueRange({ value }) {
  const below = value < LO;
  const above = value > HI;
  const shown = below ? LO : above ? HI : value;
  const pct = Number((shown - LO) * 1000n / (HI - LO)) / 10;
  const status = below ? `Below INT_MIN, so the result clamps to ${String(LO)}.`
    : above ? `Above INT_MAX, so the result clamps to ${String(HI)}.`
      : 'Inside the 32-bit range, so nothing is clamped.';
  return <figure aria-label="Value against the 32-bit range" style={{ margin: '8px 0', width: '100%', maxWidth: 420 }}>
    <div style={{ position: 'relative', height: 12, borderRadius: 6, border: '1px solid var(--border)', background: 'var(--surface)' }}>
      <span style={{ position: 'absolute', left: `${pct}%`, top: -4, width: 4, height: 20, transform: 'translateX(-2px)', borderRadius: 2, background: 'var(--primary)' }} />
    </div>
    <figcaption style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'monospace', fontSize: 12 }}>
      <span>{String(LO)}</span><span>value {String(value)}</span><span>{String(HI)}</span>
    </figcaption>
    <small>{status}</small>
  </figure>;
}

// Parser state for one implementation beat: the input with the current index, the state chips and the value bar.
function StepView({ step, run }) {
  const current = step.index;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <CharRow text={run.input} tone={i => (i === current ? 'hot' : i < current ? 'read' : null)} label="Input with current index" />
    <small>index {step.index}{step.currentChar != null ? ` · character ${JSON.stringify(step.currentChar)}` : ''}</small>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Parser state">
      <span style={chip}>sign {step.sign}</span>
      <span style={chip}>digits {step.digits || 'none'}</span>
      <span style={chip}>value {step.unsignedValue}</span>
    </div>
    <ValueRange value={signedOf(step)} />
  </div>;
}

// A short input traced from the parser, with its cells labelled by the phase that reads them.
function TracedInput({ text }) {
  const { result, frames } = buildTrace(text);
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <CharRow text={text} labels={i => phaseLabels(frames)[i] ?? null} />
    <ValueRange value={finalSigned(frames)} />
    <p>Returns <output aria-label="Result for this example">{String(result)}</output></p>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  const example = run ?? { input: PARSE_EXAMPLE, ...buildTrace(PARSE_EXAMPLE) };
  const frames = example.frames;

  if (IMPLEMENTATION_SCENES.has(id)) {
    if (beat?.step && run) return <StepView step={beat.step} run={run} />;
    if (!run) return null;
    return <>
      <p>This step does not run for the current input.</p>
      <CharRow text={run.input} />
      <ValueRange value={finalSigned(run.frames)} />
    </>;
  }

  if (id === 'input-output') return <>
    <CharRow text={example.input} label="Input string" />
    <p>Returns <output aria-label="Result for this example">{String(example.result)}</output></p>
  </>;

  if (id === 'expected-answer') return <>
    <CharRow text={example.input} labels={phaseLabels(frames)} />
    <ValueRange value={finalSigned(frames)} />
    <output aria-label="Expected answer">{String(example.result)}</output>
  </>;

  if (id === 'parse-rule') return <>
    <div aria-label="Three parts of the parse" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', justifyContent: 'center' }}>
      <span style={chip}>1. spaces</span><span style={chip}>2. sign</span><span style={chip}>3. digits</span>
    </div>
    <CharRow text={PARSE_EXAMPLE} labels={phaseLabels(buildTrace(PARSE_EXAMPLE).frames)} />
    <p>Returns <output>{String(buildTrace(PARSE_EXAMPLE).result)}</output></p>
  </>;

  if (id in edgeInputs) return <TracedInput text={edgeInputs[id]} />;

  if (id === 'read-in-order') return <>
    <div aria-label="Order of the rules" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center' }}>
      {ORDER.map((name, index) => <span key={name} style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
        <span style={chip}>{name}</span>{index < ORDER.length - 1 && <span aria-hidden="true">→</span>}
      </span>)}
    </div>
    <CharRow text={example.input} labels={phaseLabels(frames)} />
  </>;

  if (id === 'sign-first') {
    const steps = frames.filter(frame => frame.phase === 'sign' || frame.phase === 'digit');
    return <>
      <div aria-label="Sign and digit steps" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', justifyContent: 'center' }}>
        {steps.length ? steps.map((frame, index) => <span key={index} style={chip}>
          {frame.phase === 'sign' ? `sign ${frame.sign === -1 ? '-' : '+'}` : `digits value ${frame.unsignedValue}`}
        </span>) : <small>no sign or digit is read</small>}
      </div>
      <CharRow text={example.input} labels={phaseLabels(frames)} />
    </>;
  }

  if (id === 'clamp-after-accumulate') {
    const digitFrames = frames.filter(frame => frame.phase === 'digit');
    return <>
      <div aria-label="Running value after each digit" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', justifyContent: 'center' }}>
        {digitFrames.length ? digitFrames.map((frame, index) => <span key={index} style={{ ...chip, fontWeight: BigInt(frame.unsignedValue) > HI ? 700 : 400 }}>
          {frame.unsignedValue}
        </span>) : <small>no digits are read</small>}
      </div>
      <ValueRange value={finalSigned(frames)} />
    </>;
  }

  if (id === 'alt-regex-match') {
    const matched = new Set(frames.filter(frame => frame.currentChar != null && MATCH_PHASES.has(frame.phase)).map(frame => frame.index));
    return <>
      <CharRow text={example.input} tone={i => (matched.has(i) ? 'hot' : null)} label="Characters the pattern matches" />
      <small>{matched.size ? `The pattern matches ${matched.size} leading characters.` : 'The pattern matches nothing, so the result is 0.'}</small>
    </>;
  }

  if (id === 'alt-build-then-check') return <>
    <span style={chip}>built {frames[frames.length - 1].unsignedValue}</span>
    <ValueRange value={finalSigned(frames)} />
  </>;

  if (id === 'alt-stop-when-out') {
    const digitFrames = frames.filter(frame => frame.phase === 'digit');
    const over = digitFrames.findIndex(frame => BigInt(frame.unsignedValue) > HI);
    return <>
      <div aria-label="Running value, stopping at the first value above the range" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', justifyContent: 'center' }}>
        {digitFrames.length ? digitFrames.map((frame, index) => <span key={index} style={{ ...chip, fontWeight: index === over ? 700 : 400, opacity: over >= 0 && index > over ? 0.4 : 1 }}>
          {frame.unsignedValue}{index === over ? ' stop' : ''}
        </span>) : <small>no digits are read</small>}
      </div>
      <small>{over >= 0 ? 'The parser stops at the first digit that takes the value above INT_MAX.' : 'No digit takes the value above INT_MAX, so every digit is read.'}</small>
    </>;
  }

  if (id === 'chosen-strategy') {
    const visited = new Set(frames.filter(frame => frame.currentChar != null).map(frame => frame.index));
    return <>
      <CharRow text={example.input} tone={i => (visited.has(i) ? 'read' : null)} label="Characters inspected once" />
      <small>{`${visited.size} inspections for ${example.input.length} characters, one pass.`}</small>
    </>;
  }

  return null;
}
