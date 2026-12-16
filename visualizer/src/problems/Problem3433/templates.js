// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is an event replay in timestamp order, where offline users come back at a known time.

const SIMILAR = [
  { number: 1229, title: 'Meeting Scheduler', relation: 'similar_to', pattern: 'sort timed events and sweep through them in order' },
  { number: 253, title: 'Meeting Rooms II', relation: 'similar_to', pattern: 'sweep sorted start and end times' },
];

const CODE = `def count_mentions(n, events):
    # events: (timestamp, kind, payload); OFFLINE sorts before MESSAGE at the same time
    order = {"OFFLINE": 0, "MESSAGE": 1}
    events = sorted(events, key=lambda e: (int(e[0]), order[e[1]]))
    count = [0] * n
    back_at = [0] * n                   # time when an offline user is online again
    for time, kind, payload in events:
        t = int(time)
        for u in range(n):
            if back_at[u] and back_at[u] <= t:
                back_at[u] = 0
        if kind == "OFFLINE":
            user = int(payload)
            back_at[user] = t + 60
        else:
            for token in payload.split():
                if token == "ALL":
                    for u in range(n):
                        count[u] += 1
    return count
`;

export const template = {
  category: 'Simulation',
  pattern: 'Ordered event replay',
  templateName: 'ordered-event-replay',
  title: 'Count mentions while replaying timed events',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Tie rule', text: 'Change the event order key when simultaneous events must run in another order.' },
    { name: 'Mention token', text: 'Change the token parser to match the mention format.' },
    { name: 'Duration', text: 'Change the offline length added to the timestamp.' },
  ],
  patterns: [
    { name: 'Sort by time', text: 'Replay in timestamp order so the state is correct at every event.' },
    { name: 'Tie priority', text: 'A fixed priority for equal timestamps makes the result deterministic.' },
  ],
};
