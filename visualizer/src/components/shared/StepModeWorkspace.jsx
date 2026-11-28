import { useMemo, useRef } from 'react';
import AlgorithmWorkspace from './AlgorithmWorkspace';

// Step-by-step for a problem whose normal scene is already built: the scene is reused unchanged as one
// adaptive visual, so "Visuals & custom inputs" and "Step-by-step" share the same component.
// Each new phase is introduced once, with the algorithm's own phase description as its reason.
// This replaces the old "Story" panel (withProblemStory), which is no longer rendered for these pages.
export default function StepModeWorkspace({ definition, renderVisual, ...rest }) {
  const latestRender = useRef(renderVisual);
  latestRender.current = renderVisual;
  const stepMode = useMemo(() => {
    const reasons = new Map((definition.phases || []).map(phase => [phase.id, phase.description]));
    return {
      visuals: [{
        id: 'scene',
        title: 'Algorithm state',
        active: () => true,
        select: ({ step }) => ({ phase: step?.phase ?? null, activeLine: step?.activeLine ?? null }),
        render: ({ run, step }) => latestRender.current({ run, step }),
      }],
      // Each step speaks its own message; the phase description is the reason, spoken once per phase.
      tutorial: ({ step }) => {
        const reason = reasons.get(step.phase) ?? '';
        const message = step.message || step.phase || '';
        return { reason, reasonKey: step.phase, title: step.phase ?? '', action: message,
          spoken: { reason, impact: message } };
      },
    };
  }, [definition]);
  // Narration uses the shared speech path (and recorded clips when present), keyed by problem number like 1606's route id.
  return <AlgorithmWorkspace narration={rest.narration ?? (definition.number ? String(definition.number) : undefined)}
    {...rest} definition={definition} renderVisual={renderVisual}
    visuals={stepMode.visuals} tutorial={stepMode.tutorial} />;
}
