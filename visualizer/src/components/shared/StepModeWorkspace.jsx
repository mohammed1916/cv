import { useMemo, useRef } from 'react';
import AlgorithmWorkspace from './AlgorithmWorkspace';
import { narrateWithGlossary } from './glossary';
import CompareStrip, { compareSentence } from './CompareStrip';
import './sceneTints.css';

// The opening card: the question in plain words and the intuition behind the method.
function IdeaCard({ definition }) {
  return <div className="idea-card">
    {definition.question && <p><strong>Question.</strong> {definition.question}</p>}
    {definition.intuition && <p><strong>Intuition.</strong> {definition.intuition}</p>}
  </div>;
}

// Step-by-step for a problem whose normal scene is already built: the scene is reused unchanged as one
// adaptive visual. Frames may carry two optional fields that deepen the explanation:
//   why:     the reason this step happens, introduced before the step's effect (spoken once per reason)
//   compare: the two values this step compares, drawn in a comparison strip and spoken with the verdict
// A frame without them falls back to the phase description and its own message.
export default function StepModeWorkspace({ definition, renderVisual, ...rest }) {
  const latestRender = useRef(renderVisual);
  latestRender.current = renderVisual;
  const stepMode = useMemo(() => {
    const phaseReasons = new Map((definition.phases || []).map(phase => [phase.id, phase.description]));
    return {
      visuals: [{
        id: 'idea',
        title: 'Idea',
        active: ({ run, step }) => step === run?.frames?.[0],
        select: ({ step }) => (step ? { idea: 1 } : {}),
        render: () => <IdeaCard definition={definition} />,
      }, {
        id: 'scene',
        title: 'Algorithm state',
        active: () => true,
        select: ({ step }) => ({ phase: step?.phase ?? null, activeLine: step?.activeLine ?? null }),
        render: ({ run, step }) => latestRender.current({ run, step }),
      }, {
        id: 'compare',
        title: 'Comparison',
        active: ({ step }) => !!step?.compare,
        select: ({ step }) => (step?.compare ? { sentence: compareSentence(step.compare) } : {}),
        render: ({ step }) => step?.compare ? <CompareStrip compare={step.compare} /> : null,
      }],
      // Reason: the frame's own `why`, else the phase description. Spoken: the comparison sentence when there is one.
      tutorial: ({ run, step }) => {
        // The first beat opens with the idea and its intuition, before any step is shown.
        if (step === run?.frames?.[0] && (definition.intuition || definition.question)) {
          const idea = definition.intuition || definition.question;
          return { reason: idea, reasonKey: 'intro', title: 'The idea', action: idea, spoken: { reason: idea, impact: step.message || '' } };
        }
        const reason = step.why || phaseReasons.get(step.phase) || '';
        const message = step.compare ? compareSentence(step.compare) : (step.message || step.phase || '');
        return { reason, reasonKey: step.why ? `why:${step.why}` : step.phase, title: step.phase ?? '', action: message,
          spoken: { reason: narrateWithGlossary(reason), impact: narrateWithGlossary(message) } };
      },
    };
  }, [definition]);
  // Narration uses the shared speech path; the narration id is only a label now that recorded clips are gone.
  // A caller's own tutorial or visuals (legacy walkthroughs) take precedence over the generated ones.
  return <AlgorithmWorkspace narration={rest.narration ?? String(definition.number ?? 'graph-step')}
    {...rest} definition={definition} renderVisual={renderVisual}
    visuals={rest.visuals ?? stepMode.visuals} tutorial={rest.tutorial ?? stepMode.tutorial} />;
}
