// Scenes for the guided story. Requirement scenes show their authored example; implementation scenes show the trace frame.
import { buildTrace } from './algorithm';
import { edgeExamples, edgeScenes } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };
const row = { display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' };

// The words in order, with the build after each append and whether it is still a prefix of s.
function PrefixLadder({ s, words }) {
  const { frames } = buildTrace({ s, words });
  const appends = frames.filter(frame => frame.phase === 'build' && !frame.matched && !frame.stop);
  const last = frames.filter(frame => frame.phase === 'build').at(-1);
  const rows = last && (last.matched || last.stop) && !appends.includes(last) ? [...appends, last] : appends;
  return <div style={{ display: 'grid', gap: 6, justifyItems: 'center' }}>
    <div style={row}>{words.map((w, i) => <span key={i} style={chip}>{w}</span>)}</div>
    <div style={{ display: 'grid', gap: 4 }} aria-label="Build after each word">
      {rows.map((frame, i) => <small key={i} style={{ fontFamily: 'monospace' }}>
        + {frame.word} → "{frame.built}" {frame.built === s ? '= target' : (s.startsWith(frame.built) ? '(prefix of target)' : '(not a prefix)')}
      </small>)}
    </div>
  </div>;
}

// Implementation beat: the operation in this frame and the state it leaves behind.
function StepState({ step, s }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={row}>
      <span style={chip}>target {s}</span>
      <span style={chip}>build "{step.built}"</span>
      {step.word && <span style={chip}>word {step.word}</span>}
    </div>
    <output aria-label="Frame result">{step.phase === 'done' ? `answer: ${step.result ? 'true' : 'false'}` : (step.matched ? 'match: answer true' : (step.stop ? 'not a prefix: answer false' : 'still a prefix: keep going'))}</output>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Target s: <code>{run.input.s}</code></p>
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
  if (beat?.step) return <StepState step={beat.step} s={beat.step.s} />;
  return null;
}
