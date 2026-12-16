// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Board passengers in arrival order while capacity lasts, then find the latest moment on the last bus that no passenger has taken.

const SIMILAR = [
  { number: 1431, title: "Kids With the Greatest Number of Candies", relation: "general_pattern", pattern: "check a limit per carrier" },
  { number: 881, title: "Boats to Save People", relation: "similar_to", pattern: "pair up people under a capacity" },
  { number: 2433, title: "Find The Original Array of Prefix Xor", relation: "general_pattern", pattern: "sorted scan with a running value" },
];

const CODE = `def latest_time_to_catch(buses, passengers, capacity):
    buses = sorted(buses)
    passengers = sorted(passengers)
    nxt = 0
    load = 0
    for bus in buses:
        load = 0
        while nxt < len(passengers) and passengers[nxt] <= bus and load < capacity:
            nxt += 1
            load += 1
    last_bus = buses[-1]
    if load < capacity:
        t = last_bus
    else:
        t = passengers[nxt - 1] - 1
    taken = set(passengers[:nxt])
    while t in taken:
        t -= 1
    return t
`;

export const template = {
  category: "Greedy",
  pattern: "Board in order and find the latest free time",
  templateName: "greedy-boarding-latest-time",
  title: "Latest time to catch a bus",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Capacity", text: "Change the load check when capacity differs per bus." },
    { name: "Tie rule", text: "Passengers at the same time need a different test when they cannot share a time." },
    { name: "Answer form", text: "Return the earliest instead when the statement asks for it." },
  ],
  patterns: [
    { name: "Greedy boarding", text: "Board the earliest passengers first, since that frees the most room." },
    { name: "Last free moment", text: "The answer is the latest time not used by a passenger." },
    { name: "Walk down past taken times", text: "Taken times are skipped one at a time." },
  ],
};
