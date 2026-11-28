// A tutorial beat is a presentation of an immutable solver frame, never a solver step.
// Reason-first explains each kind of operation once, before its first occurrence
// (scene.reasonKey, else its title). Later frames of the same kind go straight to
// Code -> Effect, so the story keeps moving instead of repeating the same paragraph.
export const reasonKeyOf = scene => scene?.reasonKey ?? scene?.title ?? '';

export function buildTutorialSequence(run, tutorial, mode) {
  if (!run || !tutorial || mode === 'off') return [];
  const explained = new Set();
  return run.frames.flatMap((step, frameIndex) => {
    const scene = tutorial({ run, step, previousStep: run.frames[frameIndex - 1] });
    const reasonKey = reasonKeyOf(scene);
    const explain = mode === 'why' && !explained.has(reasonKey);
    if (explain) explained.add(reasonKey);
    const kinds = explain ? ['reason', 'code', 'impact'] : ['code', 'impact'];
    return kinds.map(kind => ({ key: `${frameIndex}:${kind}`, frameIndex, kind, scene }));
  });
}
export function tutorialPosition(sequence, frameIndex) {
  return Math.max(0, sequence.findIndex(beat => beat.frameIndex === frameIndex));
}
