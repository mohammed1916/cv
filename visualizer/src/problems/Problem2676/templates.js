// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a throttle: a call runs only if the wait since the last run has passed, and the latest pending call is kept.

const SIMILAR = [
  { number: 2627, title: 'Debounce', relation: 'similar_to', pattern: 'delay a call and let a newer call replace the pending one' },
  { number: 2622, title: 'Cache With Time Limit', relation: 'similar_to', pattern: 'store timed state and check it at each call' },
];

const CODE = `def throttle_runs(wait, calls):
    # calls is a list of (time, value); returns the values that actually run
    ran = []
    last_run = None
    pending = None
    for time, value in calls:
        if last_run is None or time - last_run >= wait:
            ran.append(value)
            last_run = time
            pending = None
        else:
            pending = value        # keep only the latest value during the wait
    if pending is not None:
        ran.append(pending)
    return ran
`;

export const template = {
  category: 'Timing',
  pattern: 'Latest call during a wait',
  templateName: 'throttle-latest-pending',
  title: 'Throttle',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Wait length', text: 'Change the wait; the same comparison decides whether a call runs.' },
    { name: 'Leading call', text: 'Run the first call immediately, or wait a full interval before the first run.' },
  ],
  patterns: [
    { name: 'Keep the last', text: 'During a wait, only the newest pending value matters.' },
    { name: 'Compare times', text: 'A run is allowed once the gap since the last run reaches the wait.' },
  ],
};
