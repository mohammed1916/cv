// Scenes for the guided story. Implementation scenes show the same digit row as the normal view; other scenes show an authored example.
import { edgeExamples, expectedAnswers } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

// One cell per position: the original digit, its image under the map, and the digit after this step.
function DigitRow({ input, digits = [], mutated = [], current = null }) {
  return <div aria-label="Digits" style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
    {[...input.num].map((ch, i) => {
      const digit = Number(ch);
      const shown = digits[i] ?? digit;
      const changed = mutated.includes(i);
      return <div key={i} style={{ ...chip, textAlign: 'center', outline: current === i ? '2px solid var(--primary)' : 'none', background: changed ? 'color-mix(in srgb, var(--success, #16a34a) 22%, var(--surface2))' : chip.background }}>
        <small>{digit} → {input.change[digit]}</small><div><strong>{shown}</strong></div>
      </div>;
    })}
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  const narration = beat ? <p>{beat.narration}</p> : null;
  if (id === 'input-output') return <>{narration}<DigitRow input={run.input} /></>;
  if (id === 'expected-answer') return <>{narration}<output aria-label="Expected answer">{run.result}</output></>;
  if (id === 'req-one-block' || id === 'req-digit-map' || id.startsWith('intuition-') || id.startsWith('alt-') || id === 'chosen-strategy') return narration;
  if (id.startsWith('edge-')) {
    const example = { 'edge-no-raise': edgeExamples.noRaise, 'edge-stop-decrease': edgeExamples.stopDecrease, 'edge-zero-start': edgeExamples.zeroStart, 'edge-equal-mapping': edgeExamples.equalMapping, 'edge-single-digit': edgeExamples.single, 'edge-longest': edgeExamples.longest }[id];
    const answer = { 'edge-no-raise': expectedAnswers.noRaise, 'edge-stop-decrease': expectedAnswers.stopDecrease, 'edge-zero-start': expectedAnswers.zeroStart, 'edge-equal-mapping': expectedAnswers.equalMapping, 'edge-single-digit': expectedAnswers.single, 'edge-longest': expectedAnswers.longest }[id];
    return <>{narration}<DigitRow input={{ num: example.num, change: example.change }} /><output aria-label="Answer for this example">{`Answer: ${answer}`}</output></>;
  }
  if (beat?.step) {
    const { step } = beat;
    return <>{narration}<DigitRow input={run.input} digits={step.digits} mutated={step.mutated} current={step.i} /></>;
  }
  return narration;
}
