// Scenes for the guided story. Requirement scenes show their authored example; implementation scenes show the trace frame.
import { buildTrace } from './algorithm';
import { edgeExamples, edgeScenes } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };
const row = { display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' };
const cell = (state) => ({
  minWidth: 28, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 4,
  border: '1px solid var(--border)', color: 'var(--text)',
  background: state === 'match' ? 'color-mix(in srgb, var(--primary) 30%, var(--surface2))'
    : state === 'built' ? 'color-mix(in srgb, var(--primary) 18%, var(--surface2))'
    : state === 'stop' ? 'color-mix(in srgb, var(--danger, #dc2626) 20%, var(--surface2))'
    : 'var(--surface2)',
});

// How many whole words from the front of the array spell exactly the build.
function consumedCount(words, built) {
  let text = '';
  for (let k = 0; k < words.length; k++) {
    if (text === built) return k;
    text += words[k];
    if (!built.startsWith(text)) break;
  }
  return text === built ? words.length : -1;
}

// Target cells with the built prefix shaded and a pointer under the last matched character.
function TargetCells({ s, built, state }) {
  const length = built.length;
  return <div aria-label="Target cells" style={{ display: 'grid', gap: 4, justifyItems: 'center' }}>
    <div style={row}>
      {[...s].map((ch, i) => <span key={i} style={cell(i < length ? (state === 'match' ? 'match' : state === 'stop' ? 'stop' : 'built') : 'idle')}>{ch}</span>)}
    </div>
    <small style={{ fontFamily: 'monospace' }}>
      {length === 0 ? 'build is empty' : `build covers s[0..${length - 1}] (${length} of ${s.length})`}
    </small>
  </div>;
}

// Word cells. Words the build has consumed are shaded; the next word is outlined.
function WordCells({ words, used, next }) {
  return <div aria-label="Word cells" style={row}>
    {words.map((w, i) => <span key={i} style={{ ...cell(i < used ? 'built' : 'idle'), outline: i === next ? '2px solid var(--primary)' : 'none' }}>{w}</span>)}
  </div>;
}

// Walk of the words in order, showing the build length after each append and whether it still fits s.
function PrefixLadder({ s, words }) {
  const { frames } = buildTrace({ s, words });
  const appends = frames.filter(frame => frame.phase === 'build' && !frame.matched && !frame.stop);
  const last = frames.filter(frame => frame.phase === 'build').at(-1);
  const rows = last && (last.matched || last.stop) && !appends.includes(last) ? [...appends, last] : appends;
  return <div style={{ display: 'grid', gap: 6, justifyItems: 'center' }}>
    <WordCells words={words} used={0} next={0} />
    <div style={{ display: 'grid', gap: 4 }} aria-label="Build after each word">
      {rows.map((frame, i) => <small key={i} style={{ fontFamily: 'monospace' }}>
        + {frame.word} → "{frame.built}" {frame.built === s ? '= target' : (s.startsWith(frame.built) ? '(prefix of target)' : '(not a prefix)')}
      </small>)}
    </div>
  </div>;
}

// Implementation beat: the build cells, the consumed words, and the answer this frame reaches.
function StepState({ step, s, words }) {
  const used = words ? Math.max(consumedCount(words, step.built), 0) : 0;
  const state = step.phase === 'done' ? (step.result ? 'match' : 'stop') : (step.matched ? 'match' : (step.stop ? 'stop' : 'built'));
  const next = words && !step.matched && !step.stop && used < words.length ? used : -1;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <TargetCells s={s} built={step.built} state={state} />
    {words && <WordCells words={words} used={used} next={next} />}
    <div style={row}>
      <span style={chip}>build "{step.built}"</span>
      {step.word && <span style={chip}>appended {step.word}</span>}
    </div>
    <output aria-label="Frame result">{step.phase === 'done' ? `answer: ${step.result ? 'true' : 'false'}` : (step.matched ? 'match: answer true' : (step.stop ? 'not a prefix: answer false' : 'still a prefix: keep going'))}</output>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Target s: <code>{run.input.s}</code></p>
    <TargetCells s={run.input.s} built="" state="idle" />
    <PrefixLadder s={run.input.s} words={run.input.words} />
  </>;
  if (id === 'expected-answer') return <output aria-label="Expected answer">{run?.result ? 'true' : 'false'}</output>;
  if (edgeScenes[id]) {
    const example = edgeExamples[edgeScenes[id].example];
    return <>
      <p>Target s: <code>{example.s}</code></p>
      <PrefixLadder s={example.s} words={example.words} />
    </>;
  }
  if (beat?.step) return <StepState step={beat.step} s={beat.step.s} words={run?.input?.words} />;
  return null;
}
