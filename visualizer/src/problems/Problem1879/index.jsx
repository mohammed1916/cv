import authoredExamples0 from '../../config/examples/collection--1879.js';
import StepModeWorkspace from '../../components/shared/StepModeWorkspace';
import IndexedSequence from '../../components/shared/IndexedSequence';
import DPDependencyView from '../../components/shared/DPDependencyView';
import { definitions } from '../families/collectionStories/definitionGroups/broad.js';
import withProblemStory from '../../components/shared/withProblemStory';
import storyGuide from './storyGuide.json';
import LearningScenes, { getLearningSteps } from './LearningScenes';
import './Assignment.css';

const base = definitions[1879];
const definition = { ...base, examples: authoredExamples0, build(input) {
  const run = base.build(input);
  return { ...run, frames: run.frames.filter(frame => frame.assignment) };
} };

const fmt = v => (v === null ? 'none' : v === Infinity ? 'no cost yet' : String(v));

// One card per second-array position. Its bit in the mask is shown explicitly, so the binary mask is read position by position.
function CandidatePositions({ a }) {
  const after = bit => (a.nextMask === null || a.nextMask === undefined ? bit : (a.nextMask >> bit) & 1);
  return <ol className="candidate-mask" aria-label="Second-array positions and their mask bits">
    {a.secondArray.map((value, j) => {
      const before = (a.mask >> j) & 1;
      const isChosen = j === a.chosen;
      const option = a.options?.find(o => o.position === j);
      const role = isChosen ? 'pair' : before ? 'used' : 'unused';
      const note = role === 'used' ? 'already paired'
        : isChosen ? `paired now: XOR ${a.pairXor}, candidate ${a.candidateCost}`
        : option ? `if paired now: ${a.oldCost} + ${option.xor} = ${option.candidate}`
        : 'not yet paired';
      return <li key={j} className="candidate-mask__item" data-role={role}>
        <strong>nums2[{j}] = {value}</strong>
        <small>bit {j}: {before}{isChosen ? ` → ${after(j)}` : ''}</small>
        <span>{note}</span>
      </li>;
    })}
  </ol>;
}

function AssignmentView({ step }) {
  const a = step.assignment;
  if (a.final) return <div className="assignment-view">
    <IndexedSequence label="First array: every position assigned" length={a.firstArray.length} active={-1}
      valueAt={k => a.firstArray[k]} roleAt={() => 'assigned'} />
    <CandidatePositions a={a} />
    <dl className="assignment-view__facts" aria-label="Full mask">
      <dt>Full mask</dt><dd>{a.maskBits} (positions {a.used.join(', ')} all paired)</dd>
      <dt>Answer</dt><dd>dp[{a.maskBits}] = {fmt(a.answer)}</dd>
    </dl>
  </div>;
  const isStart = a.nextMask === null;
  return <div className="assignment-view">
    <IndexedSequence label="First array: next position" length={a.firstArray.length} active={a.firstIndex}
      valueAt={k => a.firstArray[k]} roleAt={k => (k < a.firstIndex ? 'assigned' : k === a.firstIndex && !isStart ? 'next' : '')} />
    <CandidatePositions a={a} />
    <dl className="assignment-view__facts" aria-label="Mask transition">
      <dt>Used mask</dt><dd>{a.maskBits} (positions {a.used.join(', ') || 'none'})</dd>
      <dt>Next mask</dt><dd>{a.nextBits ?? 'none (start)'}</dd>
      {!isStart && <>
        <dt>Pair</dt><dd>nums1[{a.firstIndex}] = {a.firstValue} with nums2[{a.chosen}] = {a.chosenValue}</dd>
        <dt>XOR</dt><dd>{a.pairXor}</dd>
        <dt>Old cost dp[mask]</dt><dd>{fmt(a.oldCost)}</dd>
        <dt>Candidate cost</dt><dd>{fmt(a.candidateCost)}</dd>
        <dt>Stored cost dp[next]</dt><dd>{a.decided === null ? fmt(a.previousBest) : fmt(a.bestAfter)}</dd>
        <dt>Result</dt><dd>{a.decided === null ? 'Pending' : a.decided === 'improves' ? 'Candidate replaces stored cost' : 'Stored cost kept'}</dd>
      </>}
    </dl>
    {!isStart && <DPDependencyView title="Mask dependency" values={step.table} shape="bitmask"
      target={a.nextMask} sources={[{ cell: a.mask, note: `old cost ${fmt(a.oldCost)}`, chosen: true }]}
      recurrence="dp[next] = min(dp[next], dp[mask] + nums1[used] XOR nums2[j])"
      why="Every assignment that uses the same second-array positions has the same future choices, so one stored cost per mask is enough." />}
  </div>;
}

function Visualizer() {
  return <StepModeWorkspace definition={definition} storyguide={storyGuide} getLearningSteps={getLearningSteps}
    renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />}
    renderVisual={({ step }) => <AssignmentView step={step} />}
    renderReasoning={() => <>
      <p>A mask lists the second-array positions already paired. Its bit count is how many first-array values are assigned, so the next first-array value is fixed by the mask.</p>
      <p>Each unused second-array position is one candidate pair. The candidate cost is the old cost for the mask plus that pair's XOR. The enlarged mask keeps the cheapest candidate it has received.</p>
      <p>The answer is the stored cost for the full mask, after every position of the second array has been used.</p>
    </>} />;
}
export default withProblemStory(Visualizer, storyGuide);
