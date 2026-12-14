// Intuition icons for the prerequisite topics (20x20 viewBox, currentColor, 1.75px stroke). Keyed by the topic id from
// src/data/learningTaxonomy.js, so the sidebar and the learning map share one name for each topic. A topic with no
// icon gets the plain circle, so a new topic still shows something without a new icon.
const ICONS = {
  all: <><rect x="3.5" y="3.5" width="7" height="7" rx="1.5" /><rect x="13.5" y="3.5" width="7" height="7" rx="1.5" /><rect x="3.5" y="13.5" width="7" height="7" rx="1.5" /><rect x="13.5" y="13.5" width="7" height="7" rx="1.5" /></>,
  // Contiguous cells framed by sliding-window rails.
  arrays: <><rect x="3" y="8" width="18" height="8" rx="1.5" /><line x1="9" y1="8" x2="9" y2="16" /><line x1="15" y1="8" x2="15" y2="16" /><path d="M9 5.5h6" strokeWidth="2.2" /><path d="M9 18.5h6" strokeWidth="2.2" /></>,
  // Character tokens and a cursor over a substring.
  strings: <><path d="M5 7h14" /><path d="M5 12h9" /><path d="M5 17h12" /><path d="M18 10.5v7" strokeWidth="2" /><path d="M16.5 10.5h3M16.5 17.5h3" /></>,
  // A key hashed into an indexed bucket.
  hashing: <><circle cx="6.5" cy="8.5" r="2.5" /><path d="M9 8.5h5.5l2 2" /><path d="M12.5 8.5v2" /><rect x="14.5" y="13.5" width="6" height="6" rx="1.2" /><path d="M6.5 11v4.5a1 1 0 0 0 1 1H14.5" strokeDasharray="2 2" /></>,
  // A node and its next pointer to a second node.
  'linked-list': <><rect x="2.5" y="8.5" width="6.5" height="7" rx="1.5" /><line x1="6.5" y1="8.5" x2="6.5" y2="15.5" /><path d="M9 12h5.5" /><path d="M12.5 9.8 14.7 12l-2.2 2.2" /><rect x="15" y="8.5" width="6.5" height="7" rx="1.5" /></>,
  // An open container with a push onto the stack.
  'stack-queue': <><path d="M5 6v13a1.5 1.5 0 0 0 1.5 1.5h11A1.5 1.5 0 0 0 19 19V6" /><line x1="8" y1="16.5" x2="16" y2="16.5" /><line x1="8" y1="12.5" x2="16" y2="12.5" /><path d="M12 3.5v6" /><path d="M9.8 7.3 12 9.5l2.2-2.2" /></>,
  // Binary register with a shift.
  bits: <><rect x="4" y="4.5" width="5" height="6" rx="1" /><path d="M14.5 4.5v6" strokeWidth="2" /><path d="M4.5 13.5v6" strokeWidth="2" /><rect x="12" y="13.5" width="5" height="6" rx="1" /><path d="M19.5 15l1.5 1.5-1.5 1.5" /></>,
  // Divisor and modular grid.
  math: <><circle cx="7" cy="7" r="2.2" /><circle cx="17" cy="17" r="2.2" /><line x1="18.5" y1="5.5" x2="5.5" y2="18.5" /><path d="M14 5h5v5" /></>,
  // Sorted bars with a binary-search midpoint.
  'search-sort': <><line x1="5" y1="19" x2="5" y2="14" strokeWidth="2.2" /><line x1="9.5" y1="19" x2="9.5" y2="10" strokeWidth="2.2" /><line x1="14" y1="19" x2="14" y2="6" strokeWidth="2.2" /><line x1="18.5" y1="19" x2="18.5" y2="4" strokeWidth="2.2" /><path d="M11.75 3v17" strokeDasharray="2 2" opacity="0.7" /></>,
  // One problem splitting into two sub-branches.
  recursion: <><circle cx="12" cy="5.5" r="2.3" /><circle cx="6.5" cy="17.5" r="2.3" /><circle cx="17.5" cy="17.5" r="2.3" /><path d="M10.8 7.5 7.5 15.2" /><path d="M13.2 7.5 16.5 15.2" /><path d="M9.5 11.5h5" strokeDasharray="1.8 1.8" /></>,
  // Connected vertices and edges.
  graphs: <><circle cx="6" cy="6.5" r="2.3" /><circle cx="18" cy="7.5" r="2.3" /><circle cx="11" cy="17.5" r="2.3" /><line x1="8.2" y1="6.7" x2="15.7" y2="7.3" /><line x1="7" y1="8.6" x2="10" y2="15.3" /><line x1="16.8" y1="9.5" x2="12.3" y2="15.5" /></>,
  // A diamond of overlapping subproblems merging into one cached state.
  dp: <><circle cx="12" cy="4.5" r="2" /><circle cx="6.5" cy="12" r="2" /><circle cx="17.5" cy="12" r="2" /><circle cx="12" cy="19.5" r="2.2" fill="currentColor" fillOpacity="0.2" /><line x1="10.7" y1="6.2" x2="7.8" y2="10.2" /><line x1="13.3" y1="6.2" x2="16.2" y2="10.2" /><line x1="7.8" y1="13.8" x2="10.7" y2="17.7" /><line x1="16.2" y1="13.8" x2="13.3" y2="17.7" /></>,
  // A locally best ascending step.
  greedy: <><path d="M4 18h4v-4h4v-4h4V6h4" /><path d="M16.5 4.5 20 6l-1.5 3.5" /></>,
  // A root with two levels of children.
  trees: <><circle cx="12" cy="5" r="2.2" /><circle cx="6.5" cy="12" r="2.2" /><circle cx="17.5" cy="12" r="2.2" /><circle cx="4.5" cy="19" r="1.8" /><circle cx="9.5" cy="19" r="1.8" /><path d="M10.8 6.8 7.7 10.2" /><path d="M13.2 6.8 16.3 10.2" /><path d="M6 14.2 5 17.2" /><path d="M7 14.2 8.5 17.2" /></>,
  // Ranges on a line, some overlapping.
  intervals: <><line x1="3" y1="7" x2="13" y2="7" /><line x1="8" y1="12" x2="19" y2="12" /><line x1="4" y1="17" x2="10" y2="17" /><path d="M3 4.5v5M13 4.5v5" strokeDasharray="1.5 1.5" /></>,
  // A heap: a root above two children, drawn as bars of height.
  heaps: <><circle cx="12" cy="5" r="2.3" /><circle cx="7" cy="13" r="2.3" /><circle cx="17" cy="13" r="2.3" /><path d="M10.5 6.7 8.3 11" /><path d="M13.5 6.7 15.7 11" /><path d="M5 19h14" strokeDasharray="2 2" /></>,
  // A search tree with the path explored highlighted.
  backtracking: <><circle cx="12" cy="4.5" r="2" /><circle cx="6" cy="12" r="2" /><circle cx="18" cy="12" r="2" /><path d="M10.6 6 7.4 10.2" /><path d="M13.4 6 16.6 10.2" /><path d="M18 14v4.5" strokeDasharray="2 2" /><path d="M16 19.5 18 17.5 20 19.5" /></>,
  // Vertices with directed edges and a weight label.
  'advanced-graphs': <><circle cx="5" cy="6" r="2.2" /><circle cx="19" cy="6" r="2.2" /><circle cx="5" cy="18" r="2.2" /><circle cx="19" cy="18" r="2.2" /><path d="M7.2 6h9.6" markerEnd="none" /><path d="M5 8.2v7.6" /><path d="M7.2 18h9.6" strokeDasharray="2 2" /><path d="M17.5 16.2 19 18l-1.5 1.8" /></>,
  // Axes with a point and a triangle.
  geometry: <><path d="M4 19V4" /><path d="M4 19h16" /><path d="M7 15 12 7l5 8z" /><circle cx="12" cy="7" r="1.2" fill="currentColor" /></>,
  // A state machine: two states and a loop.
  simulation: <><rect x="3" y="9" width="6.5" height="6" rx="1.5" /><rect x="14.5" y="9" width="6.5" height="6" rx="1.5" /><path d="M9.5 12h5" /><path d="M12 9c0-3 3-4 5-2.5" /><path d="M14 4.5 17 6.5l-2.5 2" /></>,
  // Prefix blocks over an array, with a range bracket.
  'range-query': <><rect x="3" y="11" width="3.2" height="5" rx=".8" /><rect x="6.8" y="8" width="3.2" height="8" rx=".8" /><rect x="10.6" y="13" width="3.2" height="3" rx=".8" /><rect x="14.4" y="6" width="3.2" height="10" rx=".8" /><path d="M6.5 4.5h10" /><path d="M6.5 3v3M16.5 3v3" /></>,
  // Two players and a branching game tree.
  games: <><circle cx="12" cy="5" r="2.2" /><circle cx="6.5" cy="12" r="2.2" /><circle cx="17.5" cy="12" r="2.2" /><path d="M10.8 6.7 7.7 10.2" /><path d="M13.2 6.7 16.3 10.2" /><path d="M6.5 14.4v4.6M17.5 14.4v4.6" /></>,
};

export default function PatternIcon({ topic, className = 'pattern-icon' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round"
      className={className} aria-hidden="true" focusable="false">
      {ICONS[topic] ?? <circle cx="12" cy="12" r="7" />}
    </svg>
  );
}
