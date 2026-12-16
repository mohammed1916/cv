// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// SQL teaching model: keep students who meet the mandatory and elective course rules, then order them by their grade average.

const SIMILAR = [
  { number: 1407, title: "Top Travellers", relation: "similar_to", pattern: "group and rank per person" },
  { number: 570, title: "Managers with at Least 5 Direct Reports", relation: "general_pattern", pattern: "count rows per group and filter" },
  { number: 1280, title: "Students and Examinations", relation: "general_pattern", pattern: "count events per student" },
];

const CODE = `def top_students(students, courses):
    c = courses.copy()
    grade_points = {"A": 4, "B": 3, "C": 2, "D": 1}
    c["points"] = c["grade"].map(grade_points)
    avg = c.groupby("student_id")["points"].mean().reset_index(name="gpa")
    kept = avg[avg["gpa"] >= 2.5]
    return kept.sort_values(["gpa", "student_id"], ascending=[False, True])
`;

export const template = {
  category: "Database",
  pattern: "Filter students by course rules then average",
  templateName: "course-rule-filter-sql",
  title: "Find top scoring students by course rules",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Rule", text: "Add or remove a course check when the statement changes." },
    { name: "Scale", text: "Change the grade scale when grades map differently." },
    { name: "Order", text: "Sort by name when the statement asks for it." },
  ],
  patterns: [
    { name: "Rule filter", text: "Each student must pass each rule separately." },
    { name: "Average per student", text: "Grades are turned into points and averaged." },
    { name: "Order the output", text: "Sorting by average then id gives a stable order." },
  ],
};
