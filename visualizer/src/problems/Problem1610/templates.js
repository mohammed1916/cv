const SIMILAR = [
  { number: 452, title: "Minimum Number of Arrows to Burst Balloons", relation: "similar_to", pattern: "sort by angle-like endpoints and sweep" },
  { number: 2106, title: "Maximum Fruits Harvested After at Most K Steps", relation: "similar_to", pattern: "a window with a budget on sorted positions" },
  { number: 3, title: "Longest Substring Without Repeating Characters", relation: "similar_to", pattern: "a sliding window that expands and shrinks" },
];

const CODE = "def max_visible(points, angle, location):\n    lx, ly = location\n    same = 0\n    angles = []\n    for x, y in points:\n        if (x, y) == (lx, ly):\n            same += 1\n        else:\n            angles.append(math.degrees(math.atan2(y - ly, x - lx)))\n    angles.sort()\n    doubled = angles + [a + 360 for a in angles]\n    best = left = 0\n    for right in range(len(doubled)):\n        while doubled[right] - doubled[left] > angle:\n            left += 1\n        best = max(best, right - left + 1)\n    return best + same\n";

export const template = {
  category: "Greedy",
  pattern: "Angular sliding window",
  templateName: "angle-window-sort",
  title: "Maximum visible points",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Same point", text: "A point on the viewer is always visible and adds to the count." },
    { name: "Wrap around", text: "Adding 360 to the angles lets the window cross the top." },
    { name: "Exact angle", text: "A window whose span equals the view angle still counts." },
  ],
  patterns: [
    { name: "Angles then window", text: "Convert to angles, sort, and slide." },
    { name: "Duplicate the circle", text: "Doubling the list removes the wrap-around case." },
    { name: "Floating tolerance", text: "Compare with a small epsilon when angles are equal." },
  ],
};
