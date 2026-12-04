// Scenes for the guided story. Text scenes show the current input's section prices or a fixed edge example;
// implementation scenes show the best-points table and the take decisions after each trace frame.
import { edgeExamples, sectionPrices } from './learningSteps.js';
export { getLearningSteps } from './learningSteps.js';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

// Each section with Alice's arrows and the price for Bob (alice + 1).
function PriceRow({ aliceArrows, numArrows }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <small>Bob has {numArrows} arrow{numArrows === 1 ? '' : 's'}</small>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Section prices">
      {sectionPrices(aliceArrows).map(row => <span key={row.section} style={chip}>
        {row.section}: Alice {row.alice}, cost {row.cost}
      </span>)}
    </div>
  </div>;
}

// Best points for each arrow budget at this trace frame.
function BudgetRow({ best }) {
  return <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Best points per budget">
    {best.map((points, budget) => <span key={budget} style={chip}>{budget} → {points}</span>)}
  </div>;
}

// The implementation beat: the state after this frame.
function StepState({ step, numArrows }) {
  const bobRow = step.bob ? step.bob.map((arrows, section) => ({ arrows, section })).filter(row => row.arrows > 0) : null;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    {step.best && <BudgetRow best={step.best} />}
    {bobRow && <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Bob arrows">
      {bobRow.map(row => <span key={row.section} style={chip}>section {row.section}: {row.arrows}</span>)}
    </div>}
    {step.points !== undefined && <output aria-label="Points">{`Points: ${step.points} of ${numArrows} arrows`}</output>}
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  const numArrows = run?.input?.numArrows;
  if (id === 'input-output') return <>
    <p>Input: numArrows and aliceArrows. Output: Bob&rsquo;s twelve counts.</p>
    {run && <PriceRow aliceArrows={run.input.aliceArrows} numArrows={numArrows} />}
  </>;
  if (id === 'expected-answer') return <>
    <p>The points for the current input:</p>
    <output aria-label="Expected answer">{run ? `${run.frames[run.frames.length - 1].points ?? 0} points` : ''}</output>
  </>;
  if (id === 'points-rule' || id === 'budget-table' || id === 'win-cost' || id === 'leftover-zero'
    || id === 'brute-subsets' || id === 'greedy-ratio' || id === 'budget-dp' || id === 'chosen-knapsack') {
    return run ? <PriceRow aliceArrows={run.input.aliceArrows} numArrows={numArrows} /> : null;
  }
  if (id === 'edge-one-arrow') return <PriceRow aliceArrows={edgeExamples.oneArrow.aliceArrows} numArrows={edgeExamples.oneArrow.numArrows} />;
  if (id === 'edge-every-arrow-spent') return <PriceRow aliceArrows={edgeExamples.everySpent.aliceArrows} numArrows={edgeExamples.everySpent.numArrows} />;
  if (id === 'edge-equal-cost') return <PriceRow aliceArrows={edgeExamples.equalCost.aliceArrows} numArrows={edgeExamples.equalCost.numArrows} />;
  if (id === 'edge-max-arrows' || id === 'edge-section-zero') return <PriceRow aliceArrows={edgeExamples.allInZero.aliceArrows} numArrows={edgeExamples.allInZero.numArrows} />;
  if (id === 'edge-zero-arrow-sections') return <PriceRow aliceArrows={edgeExamples.mixed.aliceArrows} numArrows={edgeExamples.mixed.numArrows} />;
  if (id === 'edge-unaffordable-top') return <PriceRow aliceArrows={edgeExamples.unaffordableTop.aliceArrows} numArrows={edgeExamples.unaffordableTop.numArrows} />;
  if (id === 'edge-bad-sum') return <p role="note">The parser rejects counts that do not add up to numArrows, so no trace is shown.</p>;
  if (beat?.step) return <StepState step={beat.step} numArrows={numArrows} />;
  return null;
}
