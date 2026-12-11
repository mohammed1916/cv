import './DockedStageCapsule.css';

// The learning journey docked in the page header once the stage bar has scrolled away.
// Self-contained: it does not use the .guided-learning__chain styles, because it renders outside the journey.
export default function DockedStageCapsule({ stages, stageIndex, onJump, canJump, approaches = [], approachIndex = 0, onStepApproach }) {
  const current = stages[stageIndex];
  const approach = approaches[approachIndex];
  return <nav className="stage-dock" aria-label="Learning stages">
    <span className="stage-dock__title">{current?.title ?? 'Stage'} <span className="stage-dock__count">{stageIndex + 1}/{stages.length}</span></span>
    <ol className="stage-dock__dots">
      {stages.map((stage, i) => {
        const state = i === stageIndex ? 'current' : i < stageIndex ? 'done' : 'todo';
        return <li key={stage.id}>
          <button type="button" className="stage-dock__dot" data-state={state} aria-current={state === 'current' ? 'step' : undefined}
            title={stage.title} aria-label={`${i + 1}. ${stage.title}`} disabled={!canJump(i)} onClick={() => onJump(i)} />
        </li>;
      })}
    </ol>
    {approaches.length > 0 && <div className="stage-dock__approach">
      <button type="button" aria-label="Previous approach" onClick={() => onStepApproach(-1)}>‹</button>
      <span title={approach?.name}>{approach?.name}</span>
      <button type="button" aria-label="Next approach" onClick={() => onStepApproach(1)}>›</button>
    </div>}
  </nav>;
}
