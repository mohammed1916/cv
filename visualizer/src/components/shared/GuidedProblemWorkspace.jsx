import { useEffect, useMemo, useState } from 'react';
import StepModeWorkspace from './StepModeWorkspace';
import GuidedAlternativeScene from './GuidedAlternativeScene';
import TemplateStage, { TemplateCompareProvider } from './TemplateStage';
import EdgeCasesPanel from './EdgeCasesPanel';
import StateFlowGraph from './StateFlowGraph';
import { presetOverview } from './inputPresets.jsx';
import { applyProblemData, loadProblemData } from '../../problemData/loadProblemData';
import { useAlternatives, mergeAlternatives } from '../../problemData/alternates';
import { buildGuidedTutorial, guideBeats, TEMPLATE_SECTIONS, PHASE_SECTION } from './guidedTemplate';

// A problem page in guided learning: problem, alternatives (one stage each), the four template stages
// and the implementation trace. The trace stage reuses the problem's own renderVisual at each recorded frame.
// traceNarration(run) (optional) returns one narration per recorded frame; without it the trace uses each frame's message.
// edgeCases (optional): { requirements, strategy, tags, build(input) -> run, renderVisual(item, run) } adds an edge-cases stage.
// Legacy walkthrough props (tutorial, visuals, narration, storyguide, getLearningSteps, renderLearningScene) are accepted too:
// a caller's own version replaces the generated one, so problems with bespoke walkthroughs can use this wrapper.
export default function GuidedProblemWorkspace({ definition, alternatives: passedAlternatives = [], template: templateProp, renderVisual = () => null, renderReasoning, traceNarration, edgeCases, renderOverview, renderPatterns, storyguide: customStoryguide, getLearningSteps: customSteps, renderLearningScene: customScene, ...passThrough }) {
  // Alternate methods: the problem's own list plus any alternate.js in its folder, one stage and one drum entry each.
  const fileAlternatives = useAlternatives(definition.number);
  const alternatives = useMemo(() => mergeAlternatives(passedAlternatives, fileAlternatives), [passedAlternatives, fileAlternatives]);
  // Every step explains itself: the solver's own `why`, else the phase's description, then the step's message.
  // The problem's own reasoning (renderReasoning) follows as the longer explanation.
  const reasoningWithWhy = ({ run, step }) => {
    const why = step?.why || definition.phases?.find(phase => phase.id === step?.phase)?.description || step?.message || '';
    const own = renderReasoning ? renderReasoning({ run, step }) : null;
    return <>{why && <p className="guided-step-why" data-phase={step?.phase}>{why}</p>}{own}</>;
  };
  // Similar problems and patterns from the problem's static JSON file. The template renders at once with its own
  // content and gains the file's entries when they arrive; nothing is computed here.
  const [loaded, setLoaded] = useState({ number: null, data: null });
  useEffect(() => {
    let live = true;
    loadProblemData(definition.number).then(data => { if (live) setLoaded({ number: definition.number, data }); });
    return () => { live = false; };
  }, [definition.number]);
  const problemData = loaded.number === definition.number ? loaded.data : null;
  const template = useMemo(() => applyProblemData(templateProp, problemData), [templateProp, problemData]);
  const guidedTutorial = useMemo(() => buildGuidedTutorial({ definition, alternatives, edgeCases: edgeCases ? true : undefined, stateFlow: definition.stateFlow ? true : undefined }), [definition, alternatives, edgeCases]);
  const storyguide = useMemo(() => ({ guidedTutorial }), [guidedTutorial]);
  const getLearningSteps = ({ scene, run, approach }) => guideBeats(scene, { definition, alternatives, approach, run, traceNarration: run && traceNarration ? traceNarration(run) : undefined });
  const renderLearningScene = ({ scene, beat, run, approach }) => {
    // The overview is a visual, not a sentence: the input preset draws the example's data unless the problem overrides it.
    if (scene.id === 'overview') return <div className="template-stage" data-scene="overview">{renderOverview ? renderOverview() : (presetOverview(definition) ?? <p>{definition.question}</p>)}</div>;
    // A problem can supply its own Patterns content (for example a visual of its own mechanic); the template's patterns stay the default.
    if (scene.id === 'patterns' && renderPatterns) return <div className="template-stage" data-section="patterns">{renderPatterns()}</div>;
    if (scene.id.startsWith('alt-')) {
      if (scene.id === 'alt-main') return <GuidedAlternativeScene name={definition.approaches?.[0]?.name} intuition={definition.approaches?.[0]?.intuition}
        time={definition.approaches?.[0]?.time} space={definition.approaches?.[0]?.space} code={definition.python} />;
      const alt = alternatives.find(item => `alt-${item.id}` === scene.id);
      return alt ? <GuidedAlternativeScene name={alt.name} intuition={alt.intuition} time={alt.time} space={alt.space} code={alt.python} /> : null;
    }
    if (scene.id === 'edge-cases' && edgeCases) return <EdgeCasesPanel groups={{ requirements: edgeCases.requirements, strategy: edgeCases.strategy }}
      tags={edgeCases.tags} build={edgeCases.build} renderVisual={edgeCases.renderVisual} strategyLabel={definition.approaches?.[0]?.name?.toLowerCase()} />;
    if (scene.id === 'state-flow' && (definition.stateFlow || definition.alternativeStateFlows)) {
      // The chosen alternative's own diagram when it has one; otherwise the main approach's.
      // Guide approach ids are 'alt-<alternative id>' (buildApproaches); 'alt-main' has no diagram of its own.
      const flow = definition.alternativeStateFlows?.[String(approach?.id ?? '').replace(/^alt-/, '')] ?? definition.stateFlow;
      return <div className="template-stage" data-section="state-flow">
        <StateFlowGraph nodes={flow.nodes} edges={flow.edges} groups={flow.groups} width={flow.width} height={flow.height} label={flow.label ?? 'Solution flow'} />
      </div>;
    }
    if (TEMPLATE_SECTIONS.some(item => item.section === scene.id)) return <TemplateStage template={template} section={scene.id} activeApproachId={approach?.id} ownCode={definition.python} problemNumber={definition.number} approaches={[{ id: 'main', label: definition.approaches?.[0]?.name ?? 'Main approach', code: definition.python }, ...alternatives.filter(alt => alt.python).map(alt => ({ id: alt.id, label: alt.name, code: alt.python }))]} />;
    if (scene.id === 'trace') return <>
      {approach && <p className="template-stage__approach" data-approach={approach.id}>Approach: <strong>{approach.label}</strong></p>}
      {beat?.step && PHASE_SECTION[beat.step.phase] && <p className="tpl-scene__section-tag" data-phase={beat.step.phase}>{PHASE_SECTION[beat.step.phase]}</p>}
      {run && beat?.step && renderVisual({ run, step: beat.step })}
      <p role="status">{beat?.narration}</p>
    </>;
    return null;
  };
  // The compare choice lives above the scenes, so the Similar and Template scenes share one selection.
  return <TemplateCompareProvider><StepModeWorkspace definition={definition} renderVisual={renderVisual}
    storyguide={customStoryguide ?? storyguide} getLearningSteps={customSteps ?? getLearningSteps} renderLearningScene={customScene ?? renderLearningScene}
    renderReasoning={reasoningWithWhy} {...passThrough} /></TemplateCompareProvider>;
}
