// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 197, title: "Rising Temperature", relation: "similar_to", pattern: "compare a date with the day before or after" },
  { number: 550, title: "Game Play Analysis IV", relation: "similar_to", pattern: "find events the day after a first date" },
];

const CODE = `from datetime import date

def second_day_verified(emails, texts):
    signup = {e["email_id"]: (e["user_id"], e["signup_date"]) for e in emails}
    users = set()
    for t in texts:
        if t["signup_action"] != "Verified" or t["email_id"] not in signup:
            continue
        user, signed = signup[t["email_id"]]
        gap = (date.fromisoformat(t["action_date"]) - date.fromisoformat(signed)).days
        if gap == 1:
            users.add(user)
    return sorted(users)
`;

export const template = {
  category: 'SQL',
  pattern: 'Compare recorded values with expected',
  templateName: 'compare-expected-rows',
  title: 'Second day verification',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Day gap", text: "Change the gap from one day to the number in the statement." },
    { name: "Action filter", text: "Match a different action label than Verified." },
    { name: "Distinct users", text: "Use DISTINCT or a set so a user with several matches appears once." },
  ],
  patterns: [
    { name: "Join by email", text: "Link each text to its signup row through the email id." },
    { name: "Date gap test", text: "Keep rows where the action date is exactly one day after signup." },
    { name: "One row per user", text: "Sort the user ids and return each once." },
  ],
};
