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
      tutorial: ({ step }) => ({ reason: reasons.get(step.phase) ?? '', reasonKey: step.phase }),
    };
  }, [definition]);
  return <AlgorithmWorkspace {...rest} definition={definition} renderVisual={renderVisual}
    visuals={stepMode.visuals} tutorial={stepMode.tutorial} />;
}
