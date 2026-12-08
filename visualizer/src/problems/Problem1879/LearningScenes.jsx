// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace frames.
import { edgeExamples, CASES, FLOW } from './learningSteps';
import { formatInput } from './flow.js';
import { teachingDefinition } from './teaching';
import { AssignmentView } from './AssignmentView.jsx';
import { CaseScene } from '../../components/shared/CaseScene';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };
const row = { display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' };

function PairSummary({ nums1, nums2, answer }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={row} aria-label="First array">{nums1.map((v, i) => <span key={`a${i}`} style={chip}>nums1[{i}] = {v}</span>)}</div>
    <div style={row} aria-label="Second array">{nums2.map((v, i) => <span key={`b${i}`} style={chip}>nums2[{i}] = {v}</span>)}</div>
    <output aria-label="Answer for this example">{`Minimum XOR sum: ${answer}`}</output>
  </div>;
}

// Implementation beat: the trace frame's own message and its mask transition, when the frame has one.
function StepState({ step }) {
  const a = step.assignment;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    {a && <dl aria-label="Mask transition" style={{ display: 'grid', gridTemplateColumns: 'max-content max-content', gap: '4px 12px', margin: 0 }}>
      <dt>Used mask</dt><dd style={{ margin: 0, fontFamily: 'monospace' }}>{a.maskBits}</dd>
      {a.nextBits !== undefined && a.nextBits !== null && <><dt>Next mask</dt><dd style={{ margin: 0, fontFamily: 'monospace' }}>{a.nextBits}</dd></>}
      {a.pairXor !== undefined && a.pairXor !== null && <><dt>Pair XOR</dt><dd style={{ margin: 0, fontFamily: 'monospace' }}>{a.pairXor}</dd></>}
    </dl>}
  </div>;
}

export default function LearningScenes({ scene, beat, run, seekBeat }) {
  const id = scene.id;
  const item = CASES.find(entry => entry.id === id);
  // The before/after cards reuse the normal-view mask assignment, unchanged.
  if (item) return <CaseScene definition={teachingDefinition} cases={CASES} item={item} flow={FLOW} formatInput={formatInput}
    renderState={step => <AssignmentView step={step} />} seekBeat={seekBeat} />;
  if (id === 'input-output') return <>
    <p>Input: two arrays of the same length, nums1 and nums2. Output: the smallest XOR sum after rearranging nums2.</p>
    {run?.input && <PairSummary nums1={run.input.nums1} nums2={run.input.nums2} answer={run.result} />}
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{String(run?.result)}</output>
  </>;
  if (id === 'assignment-rule') return <>
    <p>Pair each nums1 value with one nums2 value, using every nums2 value once. The total is the sum of the pair XORs.</p>
    {run?.input && <PairSummary nums1={run.input.nums1} nums2={run.input.nums2} answer={run.result} />}
  </>;
  if (id === 'edge-single-pair') return <PairSummary {...edgeExamples.singlePair} />;
  if (id === 'edge-identical-pair') return <PairSummary {...edgeExamples.identicalValues} />;
  if (id === 'edge-duplicate-values') return <PairSummary {...edgeExamples.duplicateValues} />;
  if (id === 'edge-tied-pairings') return <PairSummary {...edgeExamples.tiedPairings} />;
  if (id === 'edge-pairing-choice') return <PairSummary {...edgeExamples.pairingChoice} />;
  if (id === 'edge-no-cost-yet') return <PairSummary {...edgeExamples.pairingChoice} />;
  if (id === 'edge-large-values') return <PairSummary {...edgeExamples.largeValues} />;
  if (id === 'edge-full-mask') return <PairSummary {...edgeExamples.pairingChoice} />;
  if (beat?.step) return <StepState step={beat.step} />;
  return null;
}
