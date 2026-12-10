import { definition } from './definition';
import { altCode, edgeExamples, CASES, FLOW, formatInput, HAMSTER_TERMS } from './learningSteps';
import { CaseScene, YourInputScene } from '../../components/shared/CaseScene';
import HamsterRowVisual, { HamsterRunStepper, HamsterTracks } from './HamsterRowVisual';
import EdgeCasesScene from './EdgeCasesScene';
import RequirementVisual from './RequirementVisuals';
import StateFlowGraph from '../../components/shared/StateFlowGraph';
import AlternativeVisual from './AlternativeVisuals';

// Every scene draws an array from the interactive view (IndexedSequence). The caption carries the sentence;
// the scene never shows a sentence alone. See docs/tutorials/GUIDED-VISUAL-MIGRATION.md for the text-off plan.

// Scenes that teach a rule reuse the case that shows it.
const RULE_CASE = { 'rule-right-first': 'case-right', 'rule-left-fallback': 'case-left' };
const EDGE_EXAMPLE = { 'edge-lone': 'lone', 'edge-pair': 'pair', 'edge-chain': 'chain', 'edge-end': 'end', 'edge-none': 'none', 'edge-impossible': 'impossible', 'edge-shared': 'shared' };
// The input each alternative or idea scene walks through.
const SCENE_INPUT = { 'input-output': 'H.H.H', 'expected-answer': 'H.H.H', 'intuition-scan': 'H.H.H', 'chosen-greedy': 'H.H.H', 'alt-brute': 'H.H.', 'alt-constant': 'H.H' };

// Padded and constant-memory alternatives draw the string they actually inspect.
function paddedStep(text) {
  const cells = [...text];
  return { cells, placed: [], house: -1, buckets: 0 };
}

// Requirement scenes: the array only, with the cells the requirement is about highlighted (CSS on
// .algorithm-sequence__cell). No placement is drawn, so no solution is shown.
const REQUIREMENT = {
  'req-each-hamster': { input: 'H.H.H', focus: ['hamsters'] },
  'req-adjacent': { input: 'H.H', focus: ['hamsters', 'empty'] },
  'req-only-empty': { input: 'H.H', focus: ['empty'] },
  'req-impossible': { input: '.HHH.', focus: ['hamsters'], house: 2 },
};

export default function LearningScenes({ scene, run, onExit, seekBeat, beat, approach }) {
  const id = scene.id;
  if (id === 'edge-cases') return <EdgeCasesScene approach={approach} />;
  if (REQUIREMENT[id]) return <RequirementVisual id={id} />;
  // Intuition is derived from the requirements: a single pass where each hamster is decided once.
  const caseItem = CASES.find(item => item.id === id) ?? CASES.find(item => item.id === RULE_CASE[id]);
  if (caseItem) return <CaseScene definition={definition} cases={CASES} item={caseItem} flow={FLOW} formatInput={formatInput}
    renderState={(step, context) => <HamsterRowVisual step={step} {...context} />} seekBeat={seekBeat}
    focus={beat?.focus} terms={beat?.terms ?? HAMSTER_TERMS} />;
  if (id === 'your-input') return run ? <YourInputScene definition={definition} cases={CASES} run={run} onExit={onExit} inputText={`hamsters = "${run.input.s}"`} /> : null;
  // Problem stage: the current Learning input is the array, so a different input visibly gives a different output.
  if (id === 'input-output' && run) return <div style={{ display: 'grid', gap: 10, justifyItems: 'center' }}>
    <HamsterRunStepper run={run} label={`Input hamsters = "${run.input.s}"`} />
    <output aria-label="Output">Output: <strong>{run.result}</strong></output>
  </div>;
  if (id === 'expected-answer' && run) return <div style={{ display: 'grid', gap: 10, justifyItems: 'center' }}>
    <HamsterRunStepper run={run} label={`Expected answer for "${run.input.s}"`} />
    <output aria-label="Expected answer" style={{ fontSize: 18, fontFamily: 'monospace' }}>Answer: {run.result}</output>
  </div>;
  if (id === 'alt-brute') return <AlternativeVisual id={id} input="H.H." />;
  if (altCode[id]) {
    return <div style={{ display: 'grid', gap: 10, justifyItems: 'center', width: '100%' }}>
      <AlternativeVisual id={id} />
      <pre aria-label="Alternative solution" style={{ margin: 0, padding: 12, borderRadius: 8, background: 'var(--surface2)', fontSize: 13, overflowX: 'auto', width: '100%', boxSizing: 'border-box' }}>{altCode[id]}</pre>
    </div>;
  }
  if (id === 'chosen-greedy') {
    // The one-pass greedy's own state graph, with the route its example takes.
    const greedy = definition.build(SCENE_INPUT[id]);
    const route = [...new Set(greedy.frames.flatMap(frame => frame.flowPath))];
    return <div style={{ display: 'grid', gap: 12, width: '100%' }}>
      <HamsterRunStepper run={greedy} label={`One-pass greedy on ${SCENE_INPUT[id]}`} />
      <StateFlowGraph nodes={FLOW.nodes} edges={FLOW.edges} width={FLOW.width} height={FLOW.height} active={greedy.frames.at(-1).node} route={route} label="One-pass greedy state graph" />
    </div>;
  }
  if (SCENE_INPUT[id]) return <HamsterRunStepper run={definition.build(SCENE_INPUT[id])} label={`Example ${SCENE_INPUT[id]}`} />;
  if (EDGE_EXAMPLE[id]) return <HamsterRunStepper run={definition.build(edgeExamples[EDGE_EXAMPLE[id]].hamsters)} label={`Example ${edgeExamples[EDGE_EXAMPLE[id]].hamsters}`} />;
  return null;
}
