// Scenes for the guided story. Narration comes from learningSteps.js so it matches the walkthrough frames.
import { getLearningSteps } from './learningSteps.js';

export { getLearningSteps };

export default function LearningScenes({ scene, run }) {
  const beats = getLearningSteps({ scene, run });
  const values = run?.input?.arr ?? [];
  const snapshot = beats.at(-1)?.step?.snapshot;
  const sorted = snapshot?.sorted;
  const k = snapshot?.k ?? 0;
  return <>
    {beats.map((beat, index) => <p key={index}>{beat.narration}</p>)}
    {values.length > 0 && <div className="guided-learning__pieces" aria-label="Values">
      {(sorted ?? values).map((value, index) => {
        const dropped = sorted && (index < k || index >= sorted.length - k);
        return <span key={index} className="guided-learning__piece" data-tone={sorted ? (dropped ? 'dropped' : 'kept') : 'input'}>{value}</span>;
      })}
    </div>}
  </>;
}
