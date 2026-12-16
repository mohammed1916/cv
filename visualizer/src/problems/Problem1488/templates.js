// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the deadline schedule: each event gets the earliest free slot that still meets its deadline.

const SIMILAR = [
  { number: 1353, title: 'Maximum Number of Events That Can Be Attended', relation: 'similar_to', pattern: 'take the earliest deadline that is still open each day' },
  { number: 1094, title: 'Car Pooling', relation: 'similar_to', pattern: 'events open and close on a timeline' },
  { number: 2, title: 'Add Two Numbers', relation: 'similar_to', pattern: 'a carry-like rule that decides the next slot' },
];

const CODE = `def avoid_flood(rains):
    answer = [1 if lake == 0 else -1 for lake in rains]
    last_rain = {}                    # lake -> day of its most recent rain
    dry_days = []                     # sorted days with no rain
    for day, lake in enumerate(rains):
        if lake == 0:
            dry_days.append(day)
        else:
            if lake in last_rain:
                i = bisect_right(dry_days, last_rain[lake])
                if i == len(dry_days):
                    return []        # no dry day left to drain this lake
                dry = dry_days.pop(i)
                answer[dry] = lake
            last_rain[lake] = day
    return answer
`;

export const template = {
  category: 'Greedy',
  pattern: 'Earliest free slot before a deadline',
  templateName: 'earliest-free-slot-deadline',
  title: 'Dry a full lake before its next rain',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Slot search', text: 'Replace the dry-day list with a sorted set when slots are added while scanning.' },
    { name: 'Failure case', text: 'Return an empty answer as soon as a deadline has no free slot left.' },
    { name: 'Dry days', text: 'Days with no event hold a free slot; mark them before any lookup.' },
  ],
  patterns: [
    { name: 'Last occurrence', text: 'Remember when each lake was last filled, because only the most recent rain sets the deadline.' },
    { name: 'Binary search for a slot', text: 'The first free day after the last rain is found in logarithmic time.' },
    { name: 'Use a slot once', text: 'Removing a used dry day keeps each slot from being spent twice.' },
  ],
};
