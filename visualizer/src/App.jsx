import DesktopSignIn, { desktopRequestId } from './access/DesktopSignIn';
import ProblemNavigation from "./components/ProblemNavigation";
import { ProblemNotesProvider } from "./components/ProblemNotes";
import ViewMenu from './components/ViewMenu';
import { ALL_PROBLEMS, PROBLEM_CATALOG_READY_EVENT } from './data/problemRoutes.js';
import { createPortal } from 'react-dom';
import { openPrerequisiteMap, openAskAI, openFeedback } from './components/shared/phoneDock';
import { resolveVisualSelection } from './components/shared/visualSelection.js';
import WelcomeHero from "./components/marketing/WelcomeHero";
import PrerequisiteDrawer from './components/PrerequisiteDrawer';
import ProgressPage from './components/shared/ProgressPage';
import CreateVisualizerButton from './components/CreateVisualizerButton';
import './components/shared/FluidMotion.css';
import './components/shared/RecoveredVisualizerTheme.css';
import LiveTutorial from './access/LiveTutorial';
import { TUTORIAL_STEPS } from './access/tutorialSteps';
import React, {
  useDeferredValue,
  useEffect,
  useMemo,
  useRef,
  useState,
  Component,
  Suspense,
} from "react";
import { motion, AnimatePresence } from "framer-motion";
import PrivacyPreferences from './analytics/PrivacyPreferences';
import { trackPage, trackEvent, openPrivacyPreferences } from './analytics/client';

import ProblemScaffold from "./components/panels/ProblemScaffold";

import { ZoomProvider } from "./context/ZoomContext";
import ThemeToggle from "./components/ThemeToggle";
import FeedbackWidget from "./components/feedback/FeedbackWidget";
import { ThemeProvider } from "./context/ThemeContext";
import { useVisualizationContext } from "./context/VisualizationContext";
import { useChatContext } from "./context/ChatContext";
import "./components/Chatbot/chatbot.css";
import VirtualCardGrid from "./components/VirtualCardGrid";

const ChatDrawer = React.lazy(() => import("./components/Chatbot/ChatDrawer"));
import "./App.css";
import { TRACKS } from "./data/tracks.js";
import { mergeCatalog } from './data/catalogCoverage';
import { loadLeetCodeCatalog } from './data/leetcodeCatalogLoader';
import { useAccess } from "./access/useAccess";
import { isFreeProblem, accessLabel, PLANS, BETA_FREE_ACCESS, visualizerAccessBlocked, unlockedToday } from "./access/policy";
import {
  AccessDialog,
  BetaSignIn,
  GoogleSignIn,
  Plans,
  PlaygroundGate,
  RefundRequest,
  UpdatesPrompt,
  UpdatesToggle,
  VisualizerSignInGate,
} from "./access/AccessUI";
import LockedProblemPage from "./access/LockedProblemPage";

const RuntimePlayground = React.lazy(
  () => import("./playground/RuntimePlayground"),
);

const TrailerStudio = import.meta.env.DEV ? React.lazy(() => import('./promo/TrailerStudio')) : null;

/* ── Auto-discovery ──────────────────────────────────────────────────── */

// Metadata lives in a lightweight meta.js (eagerly bundled), while the heavy
// visualizer is dynamically imported via index.jsx so each one code-splits.
// Lookups derived from ALL_PROBLEMS. The catalog grows in the background, so these
// rebuild whenever its length changes.
let catalogIndexCache = null;
function catalogIndex() {
  if (!catalogIndexCache || catalogIndexCache.length !== ALL_PROBLEMS.length) {
    catalogIndexCache = {
      length: ALL_PROBLEMS.length,
      byNumber: new Map(ALL_PROBLEMS.map((p) => [p.number, p])),
      basics: ALL_PROBLEMS.filter((p) => (p.tags || []).includes("Basics"))
        .sort((a, b) => a.number.localeCompare(b.number, undefined, { numeric: true })),
      codeforces: ALL_PROBLEMS.filter((p) => (p.tags || []).includes("Codeforces")),
    };
  }
  return catalogIndexCache;
}

// Curated by LeetCode problem number rather than a meta.js tag, since these
// are fixed external lists (Blind 75 / NeetCode 150), not something to
// remember to tag on every new problem.
const BLIND75_NUMBERS = [
  "1",
  "121",
  "217",
  "238",
  "53",
  "152",
  "153",
  "33",
  "15",
  "11",
  "371",
  "191",
  "338",
  "268",
  "190",
  "70",
  "322",
  "300",
  "1143",
  "139",
  "39",
  "198",
  "213",
  "91",
  "62",
  "55",
  "133",
  "207",
  "417",
  "200",
  "128",
  "269",
  "261",
  "323",
  "57",
  "56",
  "435",
  "252",
  "253",
  "206",
  "141",
  "21",
  "23",
  "19",
  "143",
  "73",
  "54",
  "48",
  "79",
  "3",
  "424",
  "76",
  "242",
  "49",
  "20",
  "125",
  "5",
  "647",
  "271",
  "104",
  "100",
  "226",
  "124",
  "102",
  "297",
  "572",
  "105",
  "98",
  "230",
  "235",
  "208",
  "211",
  "212",
  "347",
  "295",
];

const NEETCODE150_ENTRIES = [
  ["217", "Contains Duplicate"],
  ["242", "Valid Anagram"],
  ["1", "Two Sum"],
  ["49", "Group Anagrams"],
  ["347", "Top K Frequent Elements"],
  ["271", "Encode and Decode Strings"],
  ["238", "Product of Array Except Self"],
  ["36", "Valid Sudoku"],
  ["128", "Longest Consecutive Sequence"],
  ["125", "Valid Palindrome"],
  ["167", "Two Sum II - Input Array Is Sorted"],
  ["15", "3Sum"],
  ["11", "Container With Most Water"],
  ["42", "Trapping Rain Water"],
  ["121", "Best Time to Buy and Sell Stock"],
  ["3", "Longest Substring Without Repeating Characters"],
  ["424", "Longest Repeating Character Replacement"],
  ["567", "Permutation in String"],
  ["76", "Minimum Window Substring"],
  ["239", "Sliding Window Maximum"],
  ["20", "Valid Parentheses"],
  ["155", "Min Stack"],
  ["150", "Evaluate Reverse Polish Notation"],
  ["739", "Daily Temperatures"],
  ["853", "Car Fleet"],
  ["84", "Largest Rectangle in Histogram"],
  ["704", "Binary Search"],
  ["74", "Search a 2D Matrix"],
  ["875", "Koko Eating Bananas"],
  ["153", "Find Minimum in Rotated Sorted Array"],
  ["33", "Search in Rotated Sorted Array"],
  ["981", "Time Based Key-Value Store"],
  ["4", "Median of Two Sorted Arrays"],
  ["206", "Reverse Linked List"],
  ["21", "Merge Two Sorted Lists"],
  ["141", "Linked List Cycle"],
  ["143", "Reorder List"],
  ["19", "Remove Nth Node From End of List"],
  ["138", "Copy List with Random Pointer"],
  ["2", "Add Two Numbers"],
  ["287", "Find the Duplicate Number"],
  ["146", "LRU Cache"],
  ["23", "Merge k Sorted Lists"],
  ["25", "Reverse Nodes in k-Group"],
  ["226", "Invert Binary Tree"],
  ["104", "Maximum Depth of Binary Tree"],
  ["543", "Diameter of Binary Tree"],
  ["110", "Balanced Binary Tree"],
  ["100", "Same Tree"],
  ["572", "Subtree of Another Tree"],
  ["235", "Lowest Common Ancestor of a Binary Search Tree"],
  ["102", "Binary Tree Level Order Traversal"],
  ["199", "Binary Tree Right Side View"],
  ["1448", "Count Good Nodes in Binary Tree"],
  ["98", "Validate Binary Search Tree"],
  ["230", "Kth Smallest Element in a BST"],
  ["105", "Construct Binary Tree from Preorder and Inorder Traversal"],
  ["124", "Binary Tree Maximum Path Sum"],
  ["297", "Serialize and Deserialize Binary Tree"],
  ["703", "Kth Largest Element in a Stream"],
  ["1046", "Last Stone Weight"],
  ["973", "K Closest Points to Origin"],
  ["215", "Kth Largest Element in an Array"],
  ["621", "Task Scheduler"],
  ["355", "Design Twitter"],
  ["295", "Find Median from Data Stream"],
  ["78", "Subsets"],
  ["39", "Combination Sum"],
  ["40", "Combination Sum II"],
  ["46", "Permutations"],
  ["90", "Subsets II"],
  ["22", "Generate Parentheses"],
  ["79", "Word Search"],
  ["131", "Palindrome Partitioning"],
  ["17", "Letter Combinations of a Phone Number"],
  ["51", "N-Queens"],
  ["208", "Implement Trie (Prefix Tree)"],
  ["211", "Design Add and Search Words Data Structure"],
  ["212", "Word Search II"],
  ["200", "Number of Islands"],
  ["695", "Max Area of Island"],
  ["133", "Clone Graph"],
  ["286", "Walls and Gates"],
  ["994", "Rotting Oranges"],
  ["417", "Pacific Atlantic Water Flow"],
  ["130", "Surrounded Regions"],
  ["207", "Course Schedule"],
  ["210", "Course Schedule II"],
  ["261", "Graph Valid Tree"],
  ["323", "Number of Connected Components in an Undirected Graph"],
  ["684", "Redundant Connection"],
  ["127", "Word Ladder"],
  ["743", "Network Delay Time"],
  ["332", "Reconstruct Itinerary"],
  ["1584", "Min Cost to Connect All Points"],
  ["778", "Swim in Rising Water"],
  ["269", "Alien Dictionary"],
  ["787", "Cheapest Flights Within K Stops"],
  ["70", "Climbing Stairs"],
  ["746", "Min Cost Climbing Stairs"],
  ["198", "House Robber"],
  ["213", "House Robber II"],
  ["5", "Longest Palindromic Substring"],
  ["647", "Palindromic Substrings"],
  ["91", "Decode Ways"],
  ["322", "Coin Change"],
  ["152", "Maximum Product Subarray"],
  ["139", "Word Break"],
  ["300", "Longest Increasing Subsequence"],
  ["416", "Partition Equal Subset Sum"],
  ["62", "Unique Paths"],
  ["1143", "Longest Common Subsequence"],
  ["309", "Best Time to Buy and Sell Stock with Cooldown"],
  ["518", "Coin Change II"],
  ["494", "Target Sum"],
  ["97", "Interleaving String"],
  ["329", "Longest Increasing Path in a Matrix"],
  ["115", "Distinct Subsequences"],
  ["72", "Edit Distance"],
  ["312", "Burst Balloons"],
  ["10", "Regular Expression Matching"],
  ["53", "Maximum Subarray"],
  ["55", "Jump Game"],
  ["45", "Jump Game II"],
  ["134", "Gas Station"],
  ["846", "Hand of Straights"],
  ["1899", "Merge Triplets to Form Target Triplet"],
  ["763", "Partition Labels"],
  ["678", "Valid Parenthesis String"],
  ["57", "Insert Interval"],
  ["56", "Merge Intervals"],
  ["435", "Non-overlapping Intervals"],
  ["252", "Meeting Rooms"],
  ["253", "Meeting Rooms II"],
  ["1851", "Minimum Interval to Include Each Query"],
  ["48", "Rotate Image"],
  ["54", "Spiral Matrix"],
  ["73", "Set Matrix Zeroes"],
  ["202", "Happy Number"],
  ["66", "Plus One"],
  ["50", "Pow(x, n)"],
  ["43", "Multiply Strings"],
  ["2013", "Detect Squares"],
  ["136", "Single Number"],
  ["191", "Number of 1 Bits"],
  ["338", "Counting Bits"],
  ["190", "Reverse Bits"],
  ["268", "Missing Number"],
  ["371", "Sum of Two Integers"],
  ["7", "Reverse Integer"],
];

// Rebuilt when the background catalogue grows, for the same reason as the NeetCode list.
let blind75Cache = { length: -1, list: [] };
function blind75Problems() {
  if (blind75Cache.length !== ALL_PROBLEMS.length) {
    blind75Cache = {
      length: ALL_PROBLEMS.length,
      list: BLIND75_NUMBERS.map((num) => catalogIndex().byNumber.get(num)).filter(Boolean),
    };
  }
  return blind75Cache.list;
}

// Built on access, not at import: the background catalogue (tail) merges into ALL_PROBLEMS later,
// so a list built once at load would keep placeholders for problems that only exist in the tail.
let neetcodeCache = { length: -1, list: [] };
function neetcode150Problems() {
  if (neetcodeCache.length === ALL_PROBLEMS.length) return neetcodeCache.list;
  neetcodeCache = { length: ALL_PROBLEMS.length, list: buildNeetcode150() };
  return neetcodeCache.list;
}
function buildNeetcode150() {
  return NEETCODE150_ENTRIES.map(([number, title]) => {
  const implemented = catalogIndex().byNumber.get(number);
  if (implemented) return implemented;
  return {
    id: `neetcode150-${number}`,
    number,
    title,
    slug: title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, ""),
    description:
      "Part of NeetCode 150. Visualizer not yet implemented in this app.",
    difficulty: "Medium",
    tags: ["NeetCode150"],
    accent: "#64748b",
    component: null,
    implemented: false,
  };
  });
}

function buildCatalogProblems(catalogProblems) {
  return mergeCatalog(catalogProblems, ALL_PROBLEMS.filter(problem => problem.implemented));
}

/* ── Error Boundary ──────────────────────────────────────────────────── */

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, info) {
    console.error("Visualizer error:", error, info);
    trackEvent("app_error", { error_type: "render" });
  }

  render() {
    if (this.state.error) {
      return (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            height: "100%",
            gap: 16,
            padding: 32,
            color: "#94a3b8",
            textAlign: "center",
          }}
        >
          <div style={{ fontSize: 32 }}>⚠️</div>
          <h2 style={{ color: "#f87171", margin: 0 }}>Visualizer Error</h2>
          <p style={{ margin: 0, maxWidth: 480, fontSize: 14 }}>
            {this.state.error.message ||
              "An unexpected error occurred in this visualizer."}
          </p>
          <button
            onClick={() => this.setState({ error: null })}
            style={{
              padding: "8px 20px",
              borderRadius: 8,
              border: "1px solid #334155",
              background: "#1e293b",
              color: "#f8fafc",
              cursor: "pointer",
              fontSize: 14,
            }}
          >
            Try Again
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

/* ── Sub-components ──────────────────────────────────────────────────── */

// One help control: a question-mark trigger that opens Help & Tutorial and About & Info.
function HelpMenu({ onTutorial, onAbout, onProgress }) {
  const ref = useRef(null);
  useEffect(() => {
    const close = (event) => {
      if (ref.current?.open && !ref.current.contains(event.target)) ref.current.open = false;
    };
    const escape = (event) => {
      if (event.key === "Escape" && ref.current?.open) { ref.current.open = false; ref.current.querySelector("summary")?.focus(); }
    };
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", escape);
    return () => { document.removeEventListener("pointerdown", close); document.removeEventListener("keydown", escape); };
  }, []);
  const choose = (action) => { ref.current.open = false; action(); };
  return (
    <details ref={ref} className="help-menu">
      <summary className="help-menu-summary" aria-label="Help and about" title="Help and about">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 2.5-3 4.5" />
          <path d="M12 17.5h.01" />
        </svg>
        <svg className="help-menu-chevron" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
          <path d="m6 9 6 6 6-6" />
        </svg>
      </summary>
      <div className="help-menu-popover" role="menu">
        <button type="button" role="menuitem" onClick={() => choose(onTutorial)}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M2 4h6a4 4 0 0 1 4 4v12a3 3 0 0 0-3-3H2z" />
            <path d="M22 4h-6a4 4 0 0 0-4 4v12a3 3 0 0 1 3-3h7z" />
          </svg>
          Help &amp; Tutorial
        </button>
        <button type="button" role="menuitem" onClick={() => choose(onProgress)}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M4 20V10" />
            <path d="M10 20V4" />
            <path d="M16 20v-7" />
            <path d="M22 20H2" />
          </svg>
          My progress
        </button>
        <button type="button" role="menuitem" onClick={() => choose(onAbout)}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="9" />
            <path d="M12 11v5" />
            <path d="M12 8h.01" />
          </svg>
          About &amp; Info
        </button>
      </div>
    </details>
  );
}

// About & Info: opened from the Help menu only (it used to sit in the settings menu too).
function AboutDialog({ open, onClose }) {
  const ref = useRef(null);
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);
  return (
    <dialog
      ref={ref}
      className="about-dialog"
      aria-label="About Visualizer Pro"
      onClose={onClose}
      onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}
    >
      <div className="about-dialog-inner">
        <button type="button" className="about-dialog-close" onClick={onClose} aria-label="Close about">×</button>
    <section
      className="about-dialog-body"
      aria-labelledby="settings-about-title"
    >
          <h2 id="settings-about-title">About</h2>
          <strong>Visualizer Pro</strong>
          <p>
            Explore algorithms step by step with interactive inputs, code
            traces, and a workspace you can arrange. Start with a free Easy
            problem, then practice your own code in the playground.
          </p>
          <p>
            Use Help &amp; tutorial for a quick start and panel docking
            instructions.
          </p>
          <p>
            &copy; {new Date().getFullYear()}{" "}
            <a href="https://visualizer.pro">visualizer.pro</a>
          </p>
          <div className="about-links">
            <a href="/privacy.html">Privacy Policy</a>
            <a href="/terms.html">Terms</a>
            <a href="/pricing.html">Pricing and billing</a>
            <a href="/refunds.html">Refunds</a>
            <a href="/contact.html">Contact</a>
            <button type="button" className="about-link-button" onClick={openPrivacyPreferences}>Analytics preferences</button>
          </div>
          <p
            className="trademark-disclaimer"
            style={{
              fontSize: "0.75rem",
              color: "var(--text-muted, #71717a)",
              marginTop: "1rem",
            }}
          >
            LeetCode is a trademark of LeetCode LLC. This site is not affiliated
            with or endorsed by LeetCode.
          </p>
        </section>
      </div>
    </dialog>
  );
}

function ProblemPage({
  problem,
  problems,
  onSelect,
  pro,
  onBack,
  layoutWidth,
  onLayoutChange,
  enableTransitions,
  utilityControls,
}) {
  const Component = problem.component;
  const { publishStep, publishDescription } = useVisualizationContext();
  useEffect(() => {
    publishStep(null, problem.title);
    publishDescription(problem.description || null);
    return () => publishStep(null, "");
  }, [problem.title, problem.description, publishStep, publishDescription]);
  const Shell = enableTransitions ? motion.div : "div";
  const shellProps = enableTransitions
    ? {
      initial: { opacity: 0, x: 14 },
      animate: { opacity: 1, x: 0 },
      exit: { opacity: 0, x: -14 },
      // Stiffer spring and a shorter slide: AnimatePresence runs this on every
      // problem navigation, where the old 50px/320-stiffness travel was slow
      // enough to feel like the page was still loading.
      transition: { type: "spring", stiffness: 520, damping: 38 },
    }
    : {};
  return (
    <Shell className="problem-page" {...shellProps}>
      <header className="problem-header">
        <ProblemNavigation
          variant="header"
          trailing={<ViewMenu layoutWidth={layoutWidth} onLayoutChange={onLayoutChange} showTheme />}
          homeButton={<button className="back-btn" onClick={onBack} aria-label="Home" title="Home">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M3 10.5 12 3l9 7.5" />
              <path d="M5 9.5V21h14V9.5" />
            </svg>
          </button>}
          problem={problem}
          problems={problems}
          pro={pro}
          onSelect={onSelect}
        />
        <div className="problem-title-group">
          <span className="problem-num">#{problem.number}</span>
          <h1 className="problem-title">{problem.title}</h1>
          <span
            className={`difficulty badge difficulty-${problem.difficulty.toLowerCase()}`}
          >
            {problem.difficulty}
          </span>
        </div>
        <div className="problem-utilities">{utilityControls}</div>
      </header>
      <ProblemNotesProvider problem={problem}>
      <div className="problem-content" data-visualizer-root>
        <div className="problem-title-mobile" aria-hidden="true">
          <span className="problem-num">#{problem.number}</span>
          <h2 className="problem-title">{problem.title}</h2>
          <span className={`difficulty badge difficulty-${problem.difficulty.toLowerCase()}`}>{problem.difficulty}</span>
        </div>
        <ErrorBoundary key={problem.id}>
          {Component ? (
            <Suspense
              fallback={
                <BootSplashInline />
              }
            >
              <Component problem={problem} />
            </Suspense>
          ) : (
            <ProblemScaffold problem={problem} />
          )}
        </ErrorBoundary>
      </div>
      </ProblemNotesProvider>
      {createPortal(
        <nav className="phone-bottom-nav" aria-label="Quick actions">
          <div className="phone-proxies">
            <button type="button" onClick={openPrerequisiteMap}>Prerequisite map</button>
            <button type="button" onClick={openAskAI}>Ask AI</button>
            <button type="button" onClick={openFeedback}>Feedback</button>
          </div>
          <div id="phone-bottom-slot" className="phone-bottom-slot" />
        </nav>,
        document.body
      )}
    </Shell>
  );
}

function ChatAssistant() {
  const {
    openChat,
    disableSelectMode,
    isOpen,
    selectMode,
    attachContext,
  } = useChatContext();
  const [chatLoaded, setChatLoaded] = useState(false);
  // Keep the drawer mounted after first use to preserve drafts and active streams.
  if (isOpen && !chatLoaded) setChatLoaded(true);

  useEffect(() => {
    if (!selectMode) return undefined;
    const onSelect = (event) => {
      const selection = resolveVisualSelection(event.target);
      if (!selection) return;
      event.preventDefault();
      event.stopPropagation();
      attachContext(selection.label, selection.data);
      disableSelectMode();
      openChat();
    };
    document.addEventListener("click", onSelect, true);
    return () => document.removeEventListener("click", onSelect, true);
  }, [selectMode, attachContext, disableSelectMode, openChat]);

  return (
    <>
      {(!isOpen || selectMode) && createPortal(
        <button
          type="button"
          className={`chat-launcher ${selectMode ? "selecting" : ""}`}
          onClick={
            selectMode
              ? disableSelectMode
              : openChat
          }
          title={
            selectMode
              ? "Exit select mode (Esc)"
              : "Open algorithm assistant"
          }
        >
          {selectMode ? "Exit select mode · Esc" : "Ask AI"}
        </button>, document.body
      )}
      {chatLoaded && (
        <Suspense fallback={<div role="status">Loading assistant…</div>}>
          <ChatDrawer />
        </Suspense>
      )}
    </>
  );
}

function HomePage({
  onTutorial,
  pro,
  signedIn,
  catalogVersion,
  track,
  onTrackChange,
  onSelect,
  onOpenPlayground,
  enableTransitions,
}) {
  const [catalogProblems, setCatalogProblems] = useState([]);
  const [catalogError, setCatalogError] = useState("");
  const [search, setSearch] = useState("");
  const [difficulty, setDifficulty] = useState("All");
  const [status, setStatus] = useState("All");
  const [activeTag, setActiveTag] = useState("All");

  // Keep the scroll container mounted while resetting track-specific filters.
  const changeTrack = (nextTrack) => {
    if (nextTrack === track) return;
    setSearch("");
    setDifficulty("All");
    setStatus("All");
    setActiveTag("All");
    onTrackChange(nextTrack);
  };

  const isLeetCodeTrack = track === TRACKS.LEETCODE;
  const isCodeforcesTrack = track === TRACKS.CODEFORCES;
  const isBlind75Track = track === TRACKS.BLIND75;
  const isNeetCode150Track = track === TRACKS.NEETCODE150;

  useEffect(() => {
    if (!isLeetCodeTrack) return;

    let cancelled = false;

    loadLeetCodeCatalog()
      .then((payload) => {
        if (cancelled) return;
        const nextCatalogProblems = Array.isArray(payload?.problems)
          ? payload.problems
          : [];
        setCatalogProblems(nextCatalogProblems);
        setCatalogError("");
      })
      .catch((error) => {
        if (cancelled) return;
        setCatalogError(error.message || "Failed to load LeetCode catalog");
      });

    return () => {
      cancelled = true;
    };
  }, [isLeetCodeTrack]);

  const allProblems = useMemo(() => {
    if (isLeetCodeTrack) return buildCatalogProblems(catalogProblems);
    if (isCodeforcesTrack) return catalogIndex().codeforces;
    if (isBlind75Track) return blind75Problems();
    if (isNeetCode150Track) return neetcode150Problems();
    return catalogIndex().basics;
  }, [
    catalogVersion,
    catalogProblems,
    isCodeforcesTrack,
    isLeetCodeTrack,
    isBlind75Track,
    isNeetCode150Track,
  ]);

  const allTags = useMemo(() => {
    return Array.from(
      new Set(allProblems.flatMap((problem) => problem.tags || [])),
    ).sort();
  }, [allProblems]);

  const deferredSearch = useDeferredValue(search);
  const normalizedSearch = deferredSearch.trim().toLowerCase();

  const filtered = allProblems.filter((problem) => {
    if (difficulty !== "All" && problem.difficulty !== difficulty) return false;
    if (status === "Implemented" && !problem.implemented) return false;
    if (status === "Catalog Only" && problem.implemented) return false;
    if (activeTag !== "All" && !(problem.tags || []).includes(activeTag))
      return false;
    if (!normalizedSearch) return true;

    const haystack =
      `${problem.number} ${problem.title} ${problem.slug} ${(problem.tags || []).join(" ")}`.toLowerCase();
    return haystack.includes(normalizedSearch);
  });

  const Shell = enableTransitions ? motion.div : "div";
  const shellProps = enableTransitions
    ? {
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      exit: { opacity: 0 },
      // Explicit short fade — the default (~0.3s) stacked in front of the card
      // stagger and made the list feel like it was loading slowly.
      transition: { duration: 0.14 },
    }
    : {};
  const Brand = enableTransitions ? motion.div : "div";

  return (
    <Shell className="home-page" {...shellProps}>
      <WelcomeHero
        onTutorial={onTutorial}
        onPlayground={onOpenPlayground}
        onStart={() =>
          onSelect(
            ALL_PROBLEMS.find(
              (p) => String(p.number) === "51" && !p.tags.includes("Codeforces"),
            ),
          )
        }
      />
      <header className="home-header">
        <h2 className="home-catalog-heading">Try any LeetCode problem</h2>
        <div className="home-header-row">
          <Brand
            className="brand"
            {...(enableTransitions
              ? {
                initial: { y: -18, opacity: 0 },
                animate: { y: 0, opacity: 1 },
                // No delay: the brand is above the fold, so holding it back just
                // reads as lag.
                transition: { type: "spring", stiffness: 460, damping: 30 },
              }
              : {})}
          >
            <img className="brand-icon" src="/visualizer-icon.png" alt="" width="36" height="36" />
            <div>
              <h2>Explore the problem library</h2>
              <p>
                {isLeetCodeTrack
                  ? "LeetCode and interview patterns"
                  : isCodeforcesTrack
                    ? "Codeforces competitive programming problems"
                    : isBlind75Track
                      ? "The classic 75-problem interview prep list"
                      : isNeetCode150Track
                        ? "NeetCode's 150-problem interview roadmap"
                        : "Core programming basics and loop patterns"}
              </p>
            </div>
          </Brand>

          <div
            className="track-switcher"
            role="tablist"
            aria-label="Problem tracks"
          >
            <button
              className={`track-btn ${track === TRACKS.BLIND75 ? "active" : ""}`}
              onClick={() => changeTrack(TRACKS.BLIND75)}
            >
              Blind 75
            </button>
            <button
              className={`track-btn ${track === TRACKS.NEETCODE150 ? "active" : ""}`}
              onClick={() => changeTrack(TRACKS.NEETCODE150)}
            >
              NeetCode 150
            </button>
            <button
              className={`track-btn ${track === TRACKS.LEETCODE ? "active" : ""}`}
              onClick={() => changeTrack(TRACKS.LEETCODE)}
            >
              LeetCode Track
            </button>
            <button
              className={`track-btn ${track === TRACKS.BASICS ? "active" : ""}`}
              onClick={() => changeTrack(TRACKS.BASICS)}
            >
              Basics Track
            </button>
            {/* <button
              className={`track-btn ${track === TRACKS.CODEFORCES ? "active" : ""}`}
              onClick={() => changeTrack(TRACKS.CODEFORCES)}
            >
              Codeforces Track
            </button> */}
          </div>

          <CreateVisualizerButton onClick={onOpenPlayground} />



        </div>

        <div className="catalog-meta">
          <span>
            {isLeetCodeTrack
              ? `Total catalog: ${allProblems.length}`
              : isCodeforcesTrack
                ? `Codeforces problems: ${allProblems.length}`
                : isBlind75Track
                  ? `Blind 75 problems: ${allProblems.length}`
                  : isNeetCode150Track
                    ? `NeetCode 150 problems: ${allProblems.length}`
                    : `Basics topics: ${allProblems.length}`}
          </span>
          <span>
            Implemented:{" "}
            {allProblems.filter((problem) => problem.implemented).length}
          </span>
          <span>Visible: {filtered.length}</span>
          {isLeetCodeTrack && catalogError ? (
            <span>Catalog error: {catalogError}</span>
          ) : null}
        </div>

        <div className="filters-row">
          <input
            className="search-input"
            value={search}
            onChange={(event) => {
              setSearch(event.target.value);
            }}
            placeholder="Search by number, title, slug, or tag"
          />

          <label className="filter-field">
            <span className="filter-label">Difficulty</span>
            <select
              className="filter-select"
              value={difficulty}
              onChange={(event) => setDifficulty(event.target.value)}
            >
              <option value="All">Any difficulty</option>
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Hard">Hard</option>
            </select>
          </label>

          {isLeetCodeTrack || isNeetCode150Track ? (
            <label className="filter-field">
              <span className="filter-label">Implementation</span>
              <select
                className="filter-select"
                value={status}
                onChange={(event) => setStatus(event.target.value)}
              >
                <option value="All">All problems</option>
                <option value="Implemented">Visualized</option>
                <option value="Catalog Only">Catalogue only</option>
              </select>
            </label>
          ) : (
            <div className="track-note">
              {isCodeforcesTrack
                ? "Codeforces track focuses on advanced contest strategies and data structures."
                : isBlind75Track
                  ? "Blind 75 is fully implemented in this app."
                  : "Basics track includes foundational loop visualizations."}
            </div>
          )}
        </div>

        <div className="tag-row">
          <button
            className={`tag-filter ${activeTag === "All" ? "active" : ""}`}
            onClick={() => setActiveTag("All")}
          >
            All
          </button>
          {allTags.slice(0, 24).map((tag) => (
            <button
              key={tag}
              className={`tag-filter ${activeTag === tag ? "active" : ""}`}
              onClick={() => setActiveTag(tag)}
            >
              {tag}
            </button>
          ))}
        </div>
      </header>

      <VirtualCardGrid items={filtered} pro={pro} signedIn={signedIn} onSelect={onSelect} />
    </Shell>
  );
}

/* ── Root App ────────────────────────────────────────────────────────── */
// Splash shown only while lazy content is pending (same CSS as index.html's boot splash).
function BootSplashInline() {
  return (
    <div className="boot-splash boot-splash--inline" role="status" aria-label="Loading">
      <span className="boot-title">VISUALIZER</span>
      <span className="boot-subtitle">PRO</span>
    </div>
  );
}

export default function App() {
  const access = useAccess();
  const [navCatalog, setNavCatalog] = useState([]);
  // Re-render once the background catalog batch has been merged into ALL_PROBLEMS.
  const [catalogVersion, setCatalogVersion] = useState(0);
  useEffect(() => {
    const onReady = () => setCatalogVersion((v) => v + 1);
    window.addEventListener(PROBLEM_CATALOG_READY_EVENT, onReady);
    return () => window.removeEventListener(PROBLEM_CATALOG_READY_EVENT, onReady);
  }, []);

  useEffect(() => {
    let cancelled = false;
    loadLeetCodeCatalog()
      .then((payload) => {
        if (cancelled) return;
        setNavCatalog(Array.isArray(payload?.problems) ? payload.problems : []);
      })
      .catch(() => { });
    return () => {
      cancelled = true;
    };
  }, []);

  const navProblems = useMemo(
    () =>
      navCatalog.length
        ? mergeCatalog(
          navCatalog,
          ALL_PROBLEMS.filter((problem) => problem.implemented),
        )
        : ALL_PROBLEMS,
    [navCatalog, catalogVersion],
  );
  const [dialog, setDialog] = useState(null);
  const [aboutOpen, setAboutOpen] = useState(false);
  // Pricing opens once per visit, after the account is known. Pro users and VS Code approval pages never see it.
  const pricingShown = useRef(false);
  useEffect(() => {
    if (BETA_FREE_ACCESS || pricingShown.current || !access.accountReady) return;
    pricingShown.current = true;
    if (!access.pro && !desktopRequestId()) setDialog("plans");
  }, [access.accountReady, access.pro]);
  const [tourStep, setTourStep] = useState(null);
  const [lockedTitle, setLockedTitle] = useState("");
  const [active, setActive] = useState(
    () =>
      ALL_PROBLEMS.find((p) => `#${p.slug}` === window.location.hash) || null,
  );
  const [showPlayground, setShowPlayground] = useState(() => {
    try {
      return window.location.hash === "#playground";
    } catch {
      return false;
    }
  });
  const [track, setTrack] = useState(TRACKS.LEETCODE);
  const [showPrerequisites, setShowPrerequisites] = useState(() => window.location.hash === '#prerequisites');
  const [showProgress, setShowProgress] = useState(() => window.location.hash === '#progress');
  useEffect(() => {
    const path = showPrerequisites ? '/prerequisites' : showPlayground ? '/playground' : active ? `/problems/${active.slug}` : '/';
    const title = showPrerequisites ? 'Learning prerequisites' : showPlayground ? 'Code playground' : active ? `${active.number || ''} ${active.title}`.trim() : 'Algorithm catalogue';
    trackPage({ path, title: `${title} | Visualizer Pro`, problem_id: active && !showPlayground && !showPrerequisites ? String(active.number || active.slug) : undefined });
  }, [active, showPlayground, showPrerequisites]);
  const feedbackContext = showPrerequisites
    ? "Prerequisites page"
    : showPlayground
      ? "Playground"
      : active
        ? `Problem ${active.number || ""}: ${active.title}`.replace("Problem :", "Problem")
        : "Home page";
  const [layoutWidth, setLayoutWidth] = useState("full");
  // Page transitions are always on; the option was removed from the interface.
  const navigationTransitionsEnabled = true;

  useEffect(() => {
    const onPop = () => {
      setActive(
        ALL_PROBLEMS.find((p) => `#${p.slug}` === window.location.hash) || null,
      );
      setShowPlayground(window.location.hash === "#playground");
      setShowPrerequisites(window.location.hash === '#prerequisites');
      setShowProgress(window.location.hash === '#progress');
    };
    window.addEventListener("popstate", onPop);
    window.addEventListener("hashchange", onPop);
    // A deep link such as #add-two-numbers can point at a tail-catalogue problem that
    // is merged into ALL_PROBLEMS only after the first render, so resolve it again then.
    const onCatalogReady = () => {
      setActive((current) => {
        if (current) return current;
        return ALL_PROBLEMS.find((p) => `#${p.slug}` === window.location.hash) || null;
      });
    };
    window.addEventListener(PROBLEM_CATALOG_READY_EVENT, onCatalogReady);
    return () => {
      window.removeEventListener("popstate", onPop);
      window.removeEventListener("hashchange", onPop);
      window.removeEventListener(PROBLEM_CATALOG_READY_EVENT, onCatalogReady);
    };
  }, []);

  const goBack = () => {
    window.history.pushState({}, "", window.location.pathname + window.location.search);
    setActive(null);
    setShowPlayground(false);
    setShowPrerequisites(false);
  };

  const openPrerequisites = () => setShowPrerequisites(true);
  const closePrerequisites = () => {
    setShowPrerequisites(false);
    if (window.location.hash === '#prerequisites') window.history.replaceState({}, '', window.location.pathname + window.location.search);
  };

  // Back to the problem catalogue: closes the learning map and any open problem or playground.
  const goHome = () => {
    setShowPrerequisites(false);
    setShowPlayground(false);
    setActive(null);
    window.history.pushState({}, "", window.location.pathname + window.location.search);
  };

  const openProgress = () => {
    window.history.pushState({ view: "progress" }, "", "#progress");
    setShowProgress(true);
  };
  const closeProgress = () => {
    setShowProgress(false);
    if (window.location.hash === '#progress') window.history.replaceState({}, '', window.location.pathname + window.location.search);
  };

  const openPlayground = () => {
    setShowPrerequisites(false);
    window.history.pushState({ view: "playground" }, "", "#playground");
    setActive(null);
    setShowPlayground(true);
  };

  const selectProblem = (problem) => {
    if (!BETA_FREE_ACCESS && !isFreeProblem(problem) && !access.pro && !unlockedToday(access.account, problem.number, access.now)) {
      setLockedTitle(problem.title);
      setDialog("plans");
      return;
    }
    window.history.pushState({ slug: problem.slug }, "", `#${problem.slug}`);
    setShowPrerequisites(false);
    setShowPlayground(false);
    // A card or nav button may hold a snapshot taken before the tail loaded (a placeholder
    // with no component). Open the live catalogue entry so the real visualizer appears.
    setActive(ALL_PROBLEMS.find((p) => p.slug === problem.slug) || problem);
  };

  const handleTrackChange = (nextTrack) => {
    setShowPrerequisites(false);
    setTrack(nextTrack);
    setActive(null);
    setShowPlayground(false);
  };

  const navigateTour = (index) => {
    setDialog(null);
    setTourStep(index);
    const page = TUTORIAL_STEPS[index].page;
    if (page === 'home') { setTrack(TRACKS.LEETCODE); goBack(); }
    else if (page === 'prerequisites') openPrerequisites();
    else if (page === 'playground') openPlayground();
    else if (String(active?.number) !== '1') {
      const problem = ALL_PROBLEMS.find(p => String(p.number) === '1' && !p.tags?.includes('Codeforces'));
      if (problem) selectProblem(problem);
    }
  };

  const renderUtilityControls = ({ settings = true, theme = true, viewMenu = null } = {}) => (
    <>
      <button
        className={`access-toolbar-btn pro${access.user ? " pro-toolbar-btn" : ""}`} data-dev-pro={access.debugPro || undefined}
        onClick={() => {
          setLockedTitle("");
          setDialog("plans");
        }}
      >
        {BETA_FREE_ACCESS ? "Free beta · Pro access" : access.debugPro
          ? "Pro · DEV"
          : access.pro
            ? (access.account?.trialActive ? "Free 30 days · Pro" : "Pro account")
            : `Get Pro · ${PLANS.monthly.display}/month`}
      </button>
      {/* Grouped so they wrap together and stay right-aligned on narrow screens. */}
      <div className="utility-trailing">
        {access.user ? (
          <details className="account-menu">
            <summary className="access-toolbar-btn account-avatar-btn" aria-label={`Account: ${access.user.displayName || access.user.email || "signed in"}`}>
              <span className="account-initial" aria-hidden="true">
                {String(access.user.displayName || access.user.email || "?").trim().charAt(0).toUpperCase() || "?"}
              </span>
            </summary>
            <div className="account-menu-popover">
              <p className="account-menu-name">{access.user.displayName || "Signed in"}</p>
              {access.user.email && <p className="account-menu-email">{access.user.email}</p>}
              {/* Plan status moved here from the toolbar on phones; Upgrade opens the pricing dialog. */}
              <p className="account-menu-plan">{BETA_FREE_ACCESS ? "Free beta · Pro access" : access.debugPro ? "Pro · DEV" : access.pro ? (access.account?.trialActive ? "Free 30 days · Pro" : "Pro account") : "Free plan"}</p>
              {!access.pro && !BETA_FREE_ACCESS && <button type="button" className="account-menu-upgrade" onClick={() => { setLockedTitle(""); setDialog("plans"); }}>Upgrade to Pro · {PLANS.monthly.display}/month</button>}
              <button type="button" onClick={access.logout} disabled={access.busy}>Sign out</button>
            </div>
          </details>
        ) : (
          <button
            className="access-toolbar-btn access-toolbar-signin"
            disabled={access.busy}
            onClick={() => setDialog("account")}
          >
            Sign in
          </button>
        )}
        <span className="utility-divider" aria-hidden="true" />
        {theme && <ThemeToggle />}
        {viewMenu}
        <HelpMenu
          onTutorial={() => navigateTour(0)}
          onAbout={() => setAboutOpen(true)}
          onProgress={openProgress}
        />
      </div>
    </>
  );
  // The playground passes its WebMCP status in, so the settings popover can show it.
  const playgroundUtilityControls = (webMcpStatus) => renderUtilityControls({
    viewMenu: <ViewMenu layoutWidth={layoutWidth} onLayoutChange={setLayoutWidth}>{webMcpStatus}</ViewMenu>,
  });
  const utilityControls = renderUtilityControls();

  const pageContent = showPlayground ? (
    <div
      key="playground-page"
      style={{
        display: "flex",
        flexDirection: "column",
        height: "100%",
        minHeight: 0,
      }}
    >
      <PlaygroundGate
        key={access.user?.uid || "guest"}
        access={access}
        onPlans={() => setDialog("plans")}
      >
        <Suspense
          key="runtime-playground-boundary"
          fallback={
            <BootSplashInline />
          }
        >
          <RuntimePlayground
            key="runtime-playground"
            onBack={goBack}
            utilityControls={playgroundUtilityControls}
            layoutWidth={layoutWidth}
            onLayoutChange={setLayoutWidth}
          />
        </Suspense>
      </PlaygroundGate>
    </div>
  ) : active && visualizerAccessBlocked(access.user) ? (
    <div key="signin-gate" className="access-gate">
      <VisualizerSignInGate access={access} title={active.title} onBack={goBack} />
    </div>
  ) : active && !isFreeProblem(active) && !access.pro && !unlockedToday(access.account, active.number, access.now) ? (
    BETA_FREE_ACCESS ? (
      <div key="locked-problem" className="access-gate">
        <BetaSignIn access={access} title={active.title} />
        <button onClick={goBack}>Back to problems</button>
      </div>
    ) : (
      <div key="locked-problem" className="locked-wrap">
        <LockedProblemPage problem={active} access={access} onPlans={() => setDialog("plans")} onBack={goBack} />
      </div>
    )
  ) : active ? (
    <ProblemPage
      key={active.id}
      problem={active}
      problems={navProblems}
      onSelect={selectProblem}
      pro={access.pro}
      onBack={goBack}
      layoutWidth={layoutWidth}
      onLayoutChange={setLayoutWidth}
      enableTransitions={navigationTransitionsEnabled}
      utilityControls={renderUtilityControls({ settings: false, theme: false })}
    />
  ) : (
    <HomePage
      key="home"
      onTutorial={() => navigateTour(0)}
      pro={access.pro}
      signedIn={Boolean(access.user)}
      catalogVersion={catalogVersion}
      track={track}
      onTrackChange={handleTrackChange}
      onSelect={selectProblem}
      onOpenPlayground={openPlayground}
      layoutWidth={layoutWidth}
      onLayoutChange={setLayoutWidth}
      enableTransitions={navigationTransitionsEnabled}
    />
  );

  return (
    <ThemeProvider>
      <DesktopSignIn access={access}/>
      <ZoomProvider>
        <PrerequisiteDrawer open={showPrerequisites} onOpen={openPrerequisites} onClose={closePrerequisites} onHome={goHome} onSelect={selectProblem} pro={access.pro} />
        <ProgressPage open={showProgress} problems={ALL_PROBLEMS} onClose={closeProgress} onSelect={problem => { closeProgress(); selectProblem(problem); }} />
        <div className={`app layout-${layoutWidth}`}>
          <PrivacyPreferences />
          <AboutDialog open={aboutOpen} onClose={() => setAboutOpen(false)} />
          {!active && !showPlayground && !showPrerequisites && (
            <nav
              className="app-toolbar marketing-nav"
              aria-label="Main navigation"
            >
              <div className="marketing-nav-actions">
                {renderUtilityControls({ viewMenu: <ViewMenu layoutWidth={layoutWidth} onLayoutChange={setLayoutWidth} /> })}
              </div>
            </nav>
          )}
          {/* A flex column (not overflow:auto) so children get a definite height to
            resolve `height: 100%` against — an auto-overflow box lets children
            grow and scroll instead of constraining them, which left every
            visualizer shell unable to fill. Pages that need to scroll (home,
            .problem-content) own their own overflow. */}
          <div
            id="zoom-content-wrapper"
            style={{
              flex: "1 1 0",
              minHeight: 0,
              marginTop: "0",
              display: "flex",
              flexDirection: "column",
            }}
          >
            {navigationTransitionsEnabled ? (
              <AnimatePresence mode="wait">{pageContent}</AnimatePresence>
            ) : (
              pageContent
            )}
          </div>
          {/* While a VS Code approval is pending, no other dialog opens above it. */}
          {dialog && !desktopRequestId() && (
            <AccessDialog
              glass={dialog === "account" && !access.user && BETA_FREE_ACCESS}
              title={
                dialog === "account"
                  ? "Your Visualizer Pro account"
                  : "Unlock Visualizer Pro"
              }
              onClose={() => setDialog(null)}
            >
              {dialog === "account" ? (
                <>
                  {access.user ? (
                    <>
                      <p>
                        {access.user.displayName} · {access.user.email}
                      </p>
                      <p>
                        {BETA_FREE_ACCESS ? "Free beta · All features unlocked" : access.debugPro
                          ? "Pro enabled locally for development"
                          : access.pro && access.account?.expiresAt
                            ? `${access.account.trialActive ? 'Free 30 days' : 'Pro'} active until ${new Date(
                              access.account.expiresAt,
                            ).toLocaleString()}`
                            : access.pro
                              ? "Pro account"
                              : "Free account"}
                      </p>
                      <button onClick={access.logout}>Sign out</button>
                      <UpdatesToggle access={access} />
                      <RefundRequest access={access} />
                      {!BETA_FREE_ACCESS && <button className="access-refresh" onClick={access.refresh}>Refresh access</button>}
                    </>
                  ) : (
                    <>
                      {BETA_FREE_ACCESS ? <BetaSignIn access={access} /> : <>
                        <p>Use Google to access the Pro subscription linked to your account.</p>
                        <GoogleSignIn access={access} />
                      </>}
                    </>
                  )}
                  <p role="alert">{access.error}</p>
                </>
              ) : (
                <Plans
                  access={access}
                  reason={
                    lockedTitle
                      ? `${lockedTitle} is included in Pro. Unlock it and every other implemented visualizer.`
                      : ""
                  }
                />
              )}
            </AccessDialog>
          )}
          <UpdatesPrompt access={access} />
          {tourStep !== null && <LiveTutorial step={tourStep} onStep={navigateTour} onClose={() => setTourStep(null)} />}
          {TrailerStudio && new URLSearchParams(window.location.search).has('trailer') && <Suspense fallback={null}>
            <TrailerStudio canRecord={access.pro && Boolean(access.user)} onNavigate={page => {
              setTourStep(null);
              setDialog(null);
              if (page === 'home') { setTrack(TRACKS.LEETCODE); goBack(); }
              else if (page === 'prerequisites') openPrerequisites();
              else if (page === 'playground') openPlayground();
              else {
                const problem = ALL_PROBLEMS.find(p => String(p.number) === page && !p.tags?.includes('Codeforces'));
                if (!problem) throw new Error(`Problem ${page} is not available.`);
                if (String(active?.number) !== page) selectProblem(problem);
              }
            }} />
          </Suspense>}
          {feedbackContext !== "Home page" && (
            <FeedbackWidget user={access.user} context={feedbackContext} onSignIn={() => setDialog("account")} />
          )}
          <ChatAssistant />
        </div>
      </ZoomProvider>
    </ThemeProvider>
  );
}
