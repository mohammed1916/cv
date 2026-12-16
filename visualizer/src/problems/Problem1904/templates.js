// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Convert times to minutes, then count the 15-minute rounds that fit inside the interval.

const SIMILAR = [
  { number: 1450, title: "Number of Students Doing Homework at a Given Time", relation: "general_pattern", pattern: "count time intervals that contain a moment" },
  { number: 1184, title: "Distance Between Bus Stops", relation: "general_pattern", pattern: "work on distances around a circle" },
  { number: 2, title: "Add Two Numbers", relation: "general_pattern", pattern: "carry-over between units" },
];

const CODE = `def full_rounds(login, logout):
    def to_minutes(t):
        h, m = map(int, t.split(":"))
        return h * 60 + m
    start = to_minutes(login)
    end = to_minutes(logout)
    if end < start:
        end += 24 * 60
    first = (start + 14) // 15 * 15      # first quarter hour at or after login
    count = 0
    while first + 15 <= end:
        count += 1
        first += 15
    return count
`;

export const template = {
  category: "Math",
  pattern: "Count steps on a fixed grid",
  templateName: "count-grid-steps-minutes",
  title: "Count full rounds between two times",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Round length", text: "Change the step when rounds are longer or shorter." },
    { name: "Midnight", text: "The one-day wrap is needed only when logout is earlier than login." },
    { name: "Start rule", text: "Change the rounding of the start when the first round can start earlier." },
  ],
  patterns: [
    { name: "Common unit", text: "Minutes turn clock times into plain numbers that are easy to step through." },
    { name: "Wrap the day", text: "Add a day to the end when it falls before the start." },
    { name: "Count by stepping", text: "Advance one step at a time, then count how many fit." },
  ],
};
