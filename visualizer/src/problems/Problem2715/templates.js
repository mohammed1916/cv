// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a timer race: the first of the callback and the timeout to fire decides the outcome.

const SIMILAR = [
  { number: 2637, title: 'Promise.allSettled', relation: 'similar_to', pattern: 'race a result against a timer' },
  { number: 2721, title: 'Execute Asynchronous Functions in Parallel', relation: 'similar_to', pattern: 'combine several pending results' },
];

const CODE = `def cancellable(callback, delay):
    state = {"done": False}
    def cancel():
        state["done"] = True       # later timer or callback has no effect
    def run():
        if not state["done"]:
            callback()
    timer = {"at": delay, "fn": run}
    return cancel, timer
`;

export const template = {
  category: 'Timing',
  pattern: 'Cancel a scheduled call',
  templateName: 'cancel-flag-scheduled',
  title: 'Timeout cancellation',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Delay', text: 'Change the delay before the callback is due.' },
    { name: 'Arguments', text: 'Pass arguments through to the callback when it runs.' },
  ],
  patterns: [
    { name: 'Flag the timer', text: 'Cancelling marks the call so it does nothing when due.' },
    { name: 'Single outcome', text: 'Only the first of run or cancel takes effect.' },
  ],
};
