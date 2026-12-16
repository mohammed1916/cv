// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Wrap a timer in a promise so each sleep resolves after its own delay.

const CODE = `async function sleep(millis) {
  return new Promise(resolve => setTimeout(resolve, millis))
}
// several sleeps started together finish in order of their delays
`;

const SIMILAR = [
  { number: 2627, title: 'Debounce', relation: 'similar_to', pattern: 'timers that decide when work runs' },
  { number: 2637, title: 'Promise Time Limit', relation: 'similar_to', pattern: 'promises raced against a timer' },
];

export const template = {
  category: 'JavaScript',
  pattern: 'Concurrent timers that finish by delay',
  templateName: 'concurrent-timers',
  title: 'Sleep',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Delay value', text: 'Change the millis argument to change when it finishes.' },
    { name: 'Zero delay', text: 'A zero delay still resolves after the queue turns.' },
    { name: 'Many sleeps', text: 'Each sleep is independent.' },
  ],
  patterns: [
    { name: 'Promise wrapper', text: 'A timer resolves a promise.' },
    { name: 'Independent timers', text: 'Each call starts its own clock.' },
    { name: 'Completion order', text: 'Shorter delays finish first.' },
  ],
};
