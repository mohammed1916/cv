import GuidedProblemWorkspace from "../../../components/shared/GuidedProblemWorkspace";
import { renderSequenceVisual } from "./SequenceStory";

// Guided (8-stage) workspace for the sequence story family. The visual is the same one
// SequenceStory draws, so the family's pictures are kept; the trace, phases and code come
// from the folder's definition exactly as they do for other guided problems.
export default function SequenceGuidedWorkspace({ definition, ...rest }) {
  return (
    <GuidedProblemWorkspace
      definition={definition}
      renderVisual={({ step }) => renderSequenceVisual(step, definition)}
      renderReasoning={() => (
        <>
          <h3>What this achieves</h3>
          <p>{definition.strategy}</p>
        </>
      )}
      {...rest}
    />
  );
}
