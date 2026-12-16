// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 2621, title: 'Sleep', relation: 'similar_to', pattern: 'a promise that resolves after a number of milliseconds' },
  { number: 2637, title: 'Promise Time Limit', relation: 'similar_to', pattern: 'timers combined with promises' },
];

const CODE = `import asyncio

async def delayed(value, ms):
    await asyncio.sleep(ms / 1000)   # the promise resolves after the delay
    return value
`;

export const template = {
  category: 'Asynchronous',
  pattern: 'Delay then resolve',
  templateName: 'delay-then-resolve',
  title: 'Resolve a value after a set time',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Chain', text: 'Await each delayed step in order to make the steps run one after another.' },
    { name: 'Concurrency', text: 'Start several delayed steps together and gather them when they run in parallel.' },
    { name: 'Errors', text: 'Reject instead of resolve when the step fails.' },
  ],
  patterns: [
    { name: 'Time is the wait', text: 'The delay is the only thing that changes the timing.' },
    { name: 'Value passes through', text: 'The resolved value is the value that went in.' },
    { name: 'Order follows the waits', text: 'Each step is observed when its own timer ends.' },
  ],
};
