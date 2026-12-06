import LongestUncommonSubsequenceIIScene from './LongestUncommonSubsequenceIIScene';

// Default export: the registered normal-view scene, reused for tutorial beats.
export default function LearningScene({ run, step }) {
  return <LongestUncommonSubsequenceIIScene run={run} step={step} />;
}

// Builds one beat per real trace frame. Each beat's frame is the exact frame object from run.frames,
// so the visual state always matches the code line and data the narration describes.
export function getLearningSteps({ scene, run } = {}) {
  const frames = run?.frames ?? [];
  if (frames.length === 0) {
    throw new Error('BLOCKED: no trace frames available for Problem 522.');
  }

  return frames.map((frame, index) => {
    const word = frame.word;
    const other = frame.compareIndex >= 0 ? frame.ordered[frame.compareIndex] : '';
    const total = frame.ordered?.length ?? frame.strs?.length ?? 0;

    switch (frame.phase) {
      case 'init':
        return {
          title: 'The task',
          narration: `We have ${total} strings. We want the longest string that appears as a subsequence of exactly one of them.`,
          frame,
        };
      case 'sort':
        return {
          title: 'Longest first',
          narration: 'Order the strings from longest to shortest. The first candidate that survives is then the longest possible answer.',
          frame,
        };
      case 'candidate':
        return {
          title: `Candidate "${word}"`,
          narration: `Pick the next untested string, "${word}". Its length is ${word.length}, the largest among those left.`,
          frame,
        };
      case 'scan':
        return {
          title: frame.contained ? `"${word}" fits inside "${other}"` : `Check "${other}"`,
          narration: frame.contained
            ? `Walk through "${other}" and match the letters of "${word}" in order, skipping gaps. They all match, so "${word}" is not uncommon.`
            : `Try to match "${word}" in order inside "${other}". The letters do not all fit, so this string does not rule out the candidate.`,
          frame,
        };
      case 'blocked':
        return {
          title: 'Candidate ruled out',
          narration: `"${other}" contains "${word}", so "${word}" is not uncommon. Move on to the next candidate.`,
          frame,
        };
      case 'found':
        return {
          title: 'Answer found',
          narration: `No other string contains "${word}" as a subsequence. Its length, ${word.length}, is the answer.`,
          frame,
        };
      case 'none':
        return {
          title: 'No uncommon string',
          narration: 'Every string is a subsequence of another one, so no uncommon subsequence exists. The answer is -1.',
          frame,
        };
      default:
        return {
          title: `Step ${index + 1}`,
          narration: frame.message ?? '',
          frame,
        };
    }
  });
}
