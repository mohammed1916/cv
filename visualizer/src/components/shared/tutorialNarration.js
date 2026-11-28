// Narration clips are keyed by the solver frame and beat kind, so a fixed preset always
// maps to the same clip. Keys never depend on playback mode: `why` contains every beat kind.
import { buildTutorialSequence } from './tutorialSequence.js';
import { speakable } from './speakable.js';

export const narrationKey = beat => `${beat.frameIndex}-${beat.kind}`;

export const narrationUrl = (routeId, presetIndex, beat) =>
  `/tutorial-audio/${routeId}/${presetIndex}/${narrationKey(beat)}.mp3`;

const lower = text => text ? text.charAt(0).toLowerCase() + text.slice(1) : '';
// Varied, deterministic connectives so consecutive code beats do not all start the same way.
const NEXT = ['Next, we', 'Then we', 'Now we', 'After that, we'];

// Spoken text is written from the scene's own authored fields (original wording, no statement text).
// `previous` is the beat spoken just before this one, used to keep the story continuous.
export function narrationLine(beat, previous) {
  // Adaptive-planner beats carry `lesson` instead of `scene`.
  const scene = beat.scene ?? beat.lesson ?? { title: '', action: '' };
  const terms = scene.spoken?.terms;
  // A scene may carry spoken wording (natural phrasing, big picture first); the on-screen text is unchanged.
  if (beat.kind === 'reason') return speakable(scene.spoken?.reason ?? scene.reason, terms);
  if (beat.kind === 'code') {
    if (scene.spoken?.code) return speakable(scene.spoken.code, terms);
    const title = lower(scene.title);
    if (!title) return speakable(scene.action, terms);
    const afterReason = previous?.kind === 'reason' && previous.frameIndex === beat.frameIndex;
    const again = previous && (previous.scene ?? previous.lesson)?.title === scene.title;
    // "So we <verb>…" only works for imperative titles; tutorials opt in with spoken.imperative.
    if (!scene.spoken?.imperative) return afterReason ? `So, ${title}.` : again ? `Again, ${title}.` : `Next, ${title}.`;
    // Straight after its reason, the code continues that thought.
    if (afterReason) return `So we ${title}.`;
    // The same kind of operation again (loop iterations): say so instead of re-announcing it.
    if (again) return `Once more, we ${title}.`;
    return `${NEXT[beat.frameIndex % NEXT.length]} ${title}.`;
  }
  return speakable(scene.spoken?.impact ?? scene.action, terms);
}

export function buildNarrationScript(run, tutorial) {
  const beats = buildTutorialSequence(run, tutorial, 'why');
  return beats.map((beat, index) => ({
    key: narrationKey(beat),
    kind: beat.kind,
    text: narrationLine(beat, beats[index - 1]),
  }));
}
