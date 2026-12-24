import DesktopSignIn, { desktopRequestId } from './access/DesktopSignIn';
import ProblemNavigation from "./components/ProblemNavigation";
import { ProblemNotesProvider } from "./components/ProblemNotes";
import ViewMenu from './components/ViewMenu';
import { usePrerequisitesEnabled, prerequisitesEnabled, setPrerequisitesEnabled } from './config/featureFlags.js';
import { ALL_PROBLEMS, PROBLEM_CATALOG_READY_EVENT, loadProblemBySlug } from './data/problemRoutes.js';
import ProblemSkeleton from './components/shared/ProblemSkeleton';
import { createPortal } from 'react-dom';
import { openPrerequisiteMap, openAskAI, openFeedback, openGuided } from './components/shared/phoneDock';
import { resolveVisualSelection } from './components/shared/visualSelection.js';
import WelcomeHero from "./components/marketing/WelcomeHero";
import PrerequisiteDrawer from './components/PrerequisiteDrawer';
import ProgressPage from './components/shared/ProgressPage';
// Learning map on the home page; lazy so the map's code loads only when it is shown.
const PrerequisiteMap = lazy(() => import('./components/PrerequisitesPage'));
const MasteryQuest = lazy(() => import('./components/MasteryQuest'));
import './components/shared/FluidMotion.css';
import './components/shared/RecoveredVisualizerTheme.css';
import LiveTutorial from './access/LiveTutorial';
import { TUTORIAL_STEPS } from './access/tutorialSteps';
import React, {
  useEffect,
  useMemo,
  useRef,
  useState,
  Component,
  Suspense,
  lazy,
} from "react";
import { motion, AnimatePresence } from "framer-motion";
import PrivacyPreferences from './analytics/PrivacyPreferences';
import { trackPage, trackEvent, openPrivacyPreferences } from './analytics/client';


import { ZoomProvider } from "./context/ZoomContext";
import ThemeToggle from "./components/ThemeToggle";
import FeedbackWidget from "./components/feedback/FeedbackWidget";
import { ThemeProvider } from "./context/ThemeContext";
import { useVisualizationContext } from "./context/VisualizationContext";
import { useChatContext } from "./context/ChatContext";
import "./components/Chatbot/chatbot.css";

const ChatDrawer = React.lazy(() => import("./components/Chatbot/ChatDrawer"));
import "./App.css";
import { TRACKS } from "./data/tracks.js";
import { mergeCatalog } from './data/catalogCoverage';
import { BLIND75_NUMBERS, NEETCODE150_ENTRIES } from './data/trackLists.js';
import { loadLeetCodeCatalog } from './data/leetcodeCatalogLoader';
import { useAccess } from "./access/useAccess";
import { isFreeProblem, accessLabel, PLANS, BETA_FREE_ACCESS, visualizerAccessBlocked, unlockedToday } from "./access/policy";
import {
  AccessDialog,
  AccountPanel,
  SignInPanel,
  BetaSignIn,
  Plans,
  PlaygroundGate,
  RefundRequest,
  UpdatesPrompt,
  VisualizerSignInGate,
} from "./access/AccessUI";
import LockedProblemPage from "./access/LockedProblemPage";

const RuntimePlayground = React.lazy(
  () => import("./playground/RuntimePlayground"),
);

/* ── Auto-discovery ──────────────────────────────────────────────────── */

// Metadata lives in a lightweight meta.js (eagerly bundled), while the heavy
// visualizer is dynamically imported via index.jsx so each one code-splits.

// Curated by LeetCode problem number rather than a meta.js tag, since these
// are fixed external lists (Blind 75 / NeetCode 150), not something to
// remember to tag on every new problem.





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
    // A lazy visualizer chunk that failed to download (offline, or a newer deploy): offer refresh, not a stack message.
    if (this.state.error && /dynamically imported module|Importing a module script failed|Loading chunk|Failed to fetch/i.test(this.state.error.message || "")) {
      return <BootSplashInline slowAfter={1} />;
    }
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
function HelpMenu({ onTutorial, onAbout, onProgress, onQuest }) {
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
        {onQuest && <button type="button" role="menuitem" onClick={() => choose(onQuest)}>Mastery quest</button>}
        <button type="button" role="menuitem" onClick={() => choose(() => { window.location.href = '/studio/index.html'; })}>Local visualization studio</button>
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
  const prerequisitesOn = usePrerequisitesEnabled();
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
        {/* Desktop: the workspace portals its learning-mode switch here, centred in the top bar. */}
        <div id="problem-mode-slot" className="problem-mode-slot" />
        {/* The guided journey docks here (portalled from GuidedLearningJourney) once its stage bar scrolls away. */}
        <div id="problem-dock-slot" className="problem-dock-slot" />
        <div className="problem-utilities">{utilityControls}</div>
      </header>
      {/* The guided stage bar sits here, between the header and the visualizer (portalled from GuidedLearningJourney). */}
      <div id="guided-stage-slot" className="guided-stage-slot" />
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
                <ProblemSkeleton title={problem.title} />
              }
            >
              <Component problem={problem} />
            </Suspense>
          ) : (
            /* The visualizer isn't registered yet (catalog still loading): keep the splash, then offer a retry. */
            <ProblemSkeleton title={problem.title} slowAfter={3000} />
          )}
        </ErrorBoundary>
      </div>
      </ProblemNotesProvider>
      {createPortal(
        <nav className="phone-bottom-nav" aria-label="Quick actions">
          <div className="phone-proxies">
            {prerequisitesOn && <button type="button" className="phone-try-problem" onClick={openPrerequisiteMap}>Try a problem</button>}
            <button type="button" className="phone-guided" onClick={openGuided}>← Guided</button>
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
  onSelect,
  onOpenPlayground,
  enableTransitions,
  utilityControls,
  onNavDock,
}) {
  const prerequisitesOn = usePrerequisitesEnabled();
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
      {prerequisitesOn ? <Suspense fallback={<p className="prerequisite-loading">Loading prerequisite map…</p>}>
        <PrerequisiteMap onSelect={onSelect} pro={pro} toolbar={utilityControls} onDockChange={onNavDock} />
      </Suspense> : (
        // Entry point while the switch is off: one explicit click turns prerequisites on. Nothing is loaded before that.
        <section className="home-prereq-entry" aria-labelledby="home-prereq-title">
          <div className="home-prereq-entry__text">
            <h2 id="home-prereq-title">Learning prerequisites</h2>
            <p>See how the patterns in this catalogue build on one another. The map loads only when you turn it on.</p>
          </div>
          <button type="button" className="home-prereq-entry__action" onClick={() => setPrerequisitesEnabled(true)}>Show prerequisite map</button>
        </section>
      )}
    </Shell>
  );
}

/* ── Root App ────────────────────────────────────────────────────────── */
// Splash shown only while lazy content is pending (same CSS as index.html's boot splash).
// Loading splash. After slowAfter ms it adds a short note with a connection check and a Refresh button.
const VIEW_HASHES = new Set(["#playground", "#prerequisites", "#progress", "#quest"]);
function isProblemHash(hash) {
  return hash.length > 1 && !VIEW_HASHES.has(hash);
}

function BootSplashInline({ slowAfter = 0 }) {
  const [slow, setSlow] = useState(false);
  const [online, setOnline] = useState(() => navigator.onLine);
  useEffect(() => {
    if (!slowAfter) return undefined;
    const timer = setTimeout(() => setSlow(true), slowAfter);
    const update = () => setOnline(navigator.onLine);
    window.addEventListener("online", update);
    window.addEventListener("offline", update);
    return () => { clearTimeout(timer); window.removeEventListener("online", update); window.removeEventListener("offline", update); };
  }, [slowAfter]);
  return (
    <div className="boot-splash boot-splash--inline" role="status" aria-label={slow ? "Still loading" : "Loading"}>
      <span className="boot-title">VISUALIZER</span>
      <span className="boot-subtitle">PRO</span>
      {slow && (
        <div className={`boot-slow boot-slow--${online ? "slow" : "offline"}`} aria-live="polite">
          <span className="boot-slow-icon" aria-hidden="true">{online ? "⏳" : "⚠"}</span>
          <strong className="boot-slow-title">{online ? "Still loading" : "You're offline"}</strong>
          <p>{online
            ? "This is taking longer than usual. The connection may be slow; trying again usually fixes it."
            : "Check your internet connection, then try again."}</p>
          <button type="button" className="boot-slow-retry" onClick={() => window.location.reload()}>
            <span aria-hidden="true">↻</span> Try again
          </button>
        </div>
      )}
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
    // The navigation list is not needed for the first paint: fetch the catalogue once the browser is idle.
    const start = () => {
      if (cancelled) return;
      loadLeetCodeCatalog()
        .then((payload) => {
          if (cancelled) return;
          setNavCatalog(Array.isArray(payload?.problems) ? payload.problems : []);
        })
        .catch(() => { });
    };
    const handle = window.requestIdleCallback
      ? window.requestIdleCallback(start, { timeout: 2000 })
      : window.setTimeout(start, 300);
    return () => {
      cancelled = true;
      if (window.cancelIdleCallback) window.cancelIdleCallback(handle);
      else window.clearTimeout(handle);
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

  // The tracks the home drawer offers, each with its own popup list. Built from the live catalogue, so problems that
  // arrive in the background catalogue still resolve. NeetCode 150 entries with no visualizer keep a placeholder.
  const drawerTracks = useMemo(() => {
    const byNumber = number => ALL_PROBLEMS.find(p => String(p.number) === String(number));
    const neetcode150 = NEETCODE150_ENTRIES.map(([number, title]) => byNumber(number) || {
      id: `neetcode150-${number}`, number, title,
      slug: title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
      description: 'Part of NeetCode 150. Visualizer not yet implemented in this app.',
      difficulty: 'Medium', tags: ['NeetCode150'], accent: '#64748b', component: null, implemented: false,
    });
    return [
      { id: 'leetcode', label: 'Try any LeetCode problem', items: navProblems },
      // Every Blind 75 number appears, as in NeetCode 150: unimplemented ones are placeholders, not dropped.
      { id: 'blind75', label: 'Blind 75', items: BLIND75_NUMBERS.map(number => byNumber(number) || {
        id: `blind75-${number}`, number, title: `LeetCode ${number}`,
        slug: `leetcode-${number}`,
        description: 'Part of Blind 75. Visualizer not yet implemented in this app.',
        difficulty: 'Medium', tags: ['Blind75'], accent: '#64748b', component: null, implemented: false,
      }) },
      { id: 'neetcode150', label: 'NeetCode 150', items: neetcode150 },
    ];
  }, [navProblems, catalogVersion]);
  const [dialog, setDialog] = useState(null);
  const [aboutOpen, setAboutOpen] = useState(false);
  // True once the home page's sticky topic header has docked: it then replaces the old top navigation bar.
  const [navDocked, setNavDocked] = useState(false);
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
  const [showQuest, setShowQuest] = useState(() => window.location.hash === '#quest' && prerequisitesEnabled());
  const prerequisitesOn = usePrerequisitesEnabled();
  // Turning prerequisites off closes their pages (handled in the change listener, not an effect body).
  useEffect(() => {
    const off = event => { if (!event.detail) { setShowPrerequisites(false); setShowQuest(false); } };
    window.addEventListener('cpviz-prerequisites-flag', off);
    return () => window.removeEventListener('cpviz-prerequisites-flag', off);
  }, []);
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
  // A deep link to a problem outside the first batch resolves from its slug bucket as soon as the page opens.
  useEffect(() => {
    const hash = window.location.hash;
    if (!isProblemHash(hash) || ALL_PROBLEMS.some((p) => `#${p.slug}` === hash)) return undefined;
    let live = true;
    loadProblemBySlug(hash.slice(1)).then((problem) => { if (live && problem && window.location.hash === hash) setActive(problem); }, () => {});
    return () => { live = false; };
  }, []);
  const [layoutWidth, setLayoutWidth] = useState("full");
  // Page transitions are always on; the option was removed from the interface.
  const navigationTransitionsEnabled = true;

  useEffect(() => {
    const onPop = () => {
      const hash = window.location.hash;
      setActive(
        ALL_PROBLEMS.find((p) => `#${p.slug}` === hash) || null,
      );
      if (isProblemHash(hash) && !ALL_PROBLEMS.some((p) => `#${p.slug}` === hash)) {
        loadProblemBySlug(hash.slice(1)).then((problem) => { if (problem && window.location.hash === hash) setActive(problem); }, () => {});
      }
      setShowPlayground(window.location.hash === "#playground");
      setShowPrerequisites(window.location.hash === '#prerequisites' && prerequisitesEnabled());
      setShowProgress(window.location.hash === '#progress');
      setShowQuest(window.location.hash === '#quest' && prerequisitesEnabled());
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

  const openPrerequisites = () => { if (prerequisitesEnabled()) setShowPrerequisites(true); };
  useEffect(() => {
    const open = () => { if (prerequisitesEnabled()) setShowPrerequisites(true); };
    window.addEventListener('cpviz-open-prerequisites', open);
    return () => window.removeEventListener('cpviz-open-prerequisites', open);
  }, []);
  const closePrerequisites = () => {
    setShowPrerequisites(false);
    setCatalogOpen(false);
    if (window.location.hash === '#prerequisites') window.history.replaceState({}, '', window.location.pathname + window.location.search);
  };
  // The home page's track bar opens the catalogue popup even while prerequisites are off; with the switch on it also
  // opens the prerequisites view, as before.
  const [catalogOpen, setCatalogOpen] = useState(false);
  const openCatalog = () => { setCatalogOpen(true); openPrerequisites(); };

  // My progress is a full page like the playground, not an overlay: an open problem's header and
  // learning-mode switch would otherwise paint over it, so the problem is unmounted while it is shown.
  const openProgress = () => {
    setShowPrerequisites(false);
    window.history.pushState({ view: "progress" }, "", "#progress");
    setActive(null);
    setShowPlayground(false);
    setShowProgress(true);
  };
  const closeProgress = () => {
    setShowProgress(false);
    if (window.location.hash === '#progress') window.history.replaceState({}, '', window.location.pathname + window.location.search);
  };
  // Mastery quest is a full page like progress: opening it clears the active problem.
  const openQuest = () => {
    if (!prerequisitesEnabled()) return;
    setShowPrerequisites(false);
    window.history.pushState({ view: "quest" }, "", "#quest");
    setActive(null);
    setShowPlayground(false);
    setShowProgress(false);
    setShowQuest(true);
  };
  const closeQuest = () => {
    setShowQuest(false);
    if (window.location.hash === '#quest') window.history.replaceState({}, '', window.location.pathname + window.location.search);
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
        title={access.pro || BETA_FREE_ACCESS ? undefined : `Pro · ${PLANS.monthly.display}/month`}
        onClick={() => {
          setLockedTitle("");
          setDialog("plans");
        }}
      >
        <svg className="pro-crown" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 7l4.5 4L12 4l4.5 7L21 7l-2 12H5L3 7z" /></svg>
        {BETA_FREE_ACCESS ? "Free beta · Pro access" : access.debugPro
          ? "Pro · DEV"
          : access.pro
            ? (access.account?.trialActive ? "Free 30 days · Pro" : "Pro account")
            : "Upgrade to Pro"}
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
              <div className="account-menu-head">
                {access.user.photoURL
                  ? <img className="account-avatar account-avatar--sm" src={access.user.photoURL} alt="" referrerPolicy="no-referrer" />
                  : <span className="account-avatar account-avatar--sm" aria-hidden="true">{String(access.user.displayName || access.user.email || "?").trim().charAt(0).toUpperCase() || "?"}</span>}
                <div className="account-menu-who">
                  <p className="account-menu-name">{access.user.displayName || "Signed in"}</p>
                  {access.user.email && <p className="account-menu-email">{access.user.email}</p>}
                </div>
              </div>
              {/* Plan status moved here from the toolbar on phones; Upgrade opens the pricing dialog. */}
              <span className={`account-badge account-menu-plan account-badge--${BETA_FREE_ACCESS ? "beta" : access.debugPro ? "dev" : access.pro ? "pro" : "free"}`}>
                {(access.pro || BETA_FREE_ACCESS) && <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 7l4.5 4L12 4l4.5 7L21 7l-2 12H5L3 7z" /></svg>}
                {BETA_FREE_ACCESS ? "Free beta · Pro access" : access.debugPro ? "Pro · DEV" : access.pro ? (access.account?.trialActive ? "Free 30 days · Pro" : "Pro account") : "Free plan"}
              </span>
              <div className="account-menu-items">
                {!access.pro && !BETA_FREE_ACCESS && <button type="button" className="account-menu-item account-menu-upgrade" onClick={() => { setLockedTitle(""); setDialog("plans"); }}>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 7l4.5 4L12 4l4.5 7L21 7l-2 12H5L3 7z" /></svg>
                  Upgrade to Pro · {PLANS.monthly.display}/month
                </button>}
                <button type="button" className="account-menu-item" onClick={() => setDialog("account")}>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></svg>
                  Manage account
                </button>
                <button type="button" className="account-menu-item account-menu-signout" onClick={access.logout} disabled={access.busy}>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><path d="M16 17l5-5-5-5" /><path d="M21 12H9" /></svg>
                  Sign out
                </button>
              </div>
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
          onQuest={prerequisitesOn ? openQuest : undefined}
        />
      </div>
    </>
  );
  // The playground passes its WebMCP status in, so the settings popover can show it.
  const playgroundUtilityControls = (webMcpStatus) => renderUtilityControls({
    viewMenu: <ViewMenu layoutWidth={layoutWidth} onLayoutChange={setLayoutWidth}>{webMcpStatus}</ViewMenu>,
  });
  const utilityControls = renderUtilityControls();

  const pageContent = showQuest && prerequisitesOn ? (
    <div key="quest-page" style={{ display: "flex", flexDirection: "column", height: "100%", minHeight: 0 }}>
      <Suspense fallback={null}>
        <MasteryQuest
          onBack={closeQuest}
          utilityControls={utilityControls}
          onSelect={problem => { closeQuest(); selectProblem(problem); }}
        />
      </Suspense>
    </div>
  ) : showProgress ? (
    <div
      key="progress-page"
      style={{
        display: "flex",
        flexDirection: "column",
        height: "100%",
        minHeight: 0,
      }}
    >
      <ProgressPage
        problems={ALL_PROBLEMS}
        onBack={closeProgress}
        utilityControls={utilityControls}
        onSelect={problem => { closeProgress(); selectProblem(problem); }}
      />
    </div>
  ) : showPlayground ? (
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
      utilityControls={renderUtilityControls({ viewMenu: <ViewMenu layoutWidth={layoutWidth} onLayoutChange={setLayoutWidth} /> })}
      onNavDock={setNavDocked}
    />
  );

  return (
    <ThemeProvider>
      <DesktopSignIn access={access}/>
      <ZoomProvider>
        {/* The 'Try any LeetCode problem' bar belongs to the home page, not problem pages. */}
        {(!active || showPrerequisites) && !showProgress && <PrerequisiteDrawer open={showPrerequisites || catalogOpen} onOpen={openCatalog} onClose={closePrerequisites} tracks={drawerTracks} signedIn={Boolean(access.user)} onSelect={selectProblem} pro={access.pro} />}
        <div className={`app layout-${layoutWidth}`}>
          <PrivacyPreferences />
          <AboutDialog open={aboutOpen} onClose={() => setAboutOpen(false)} />
          {!active && !showPlayground && !showPrerequisites && !showProgress && !navDocked && (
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
                  ? access.user || BETA_FREE_ACCESS ? "Your Visualizer Pro account" : "Sign in"
                  : "Unlock Visualizer Pro"
              }
              compact={dialog === "account" && (Boolean(access.user) || !BETA_FREE_ACCESS)}
              onClose={() => setDialog(null)}
            >
              {dialog === "account" ? (
                <>
                  {access.user ? (
                    <AccountPanel
                      access={access}
                      showRefresh={!BETA_FREE_ACCESS}
                      tone={BETA_FREE_ACCESS ? "beta" : access.debugPro ? "dev" : access.pro ? "pro" : "free"}
                      status={BETA_FREE_ACCESS ? "Free beta · All features unlocked" : access.debugPro
                        ? "Pro · local development"
                        : access.pro && access.account?.expiresAt
                          ? `${access.account.trialActive ? 'Free 30 days' : 'Pro'} until ${new Date(access.account.expiresAt).toLocaleDateString()}`
                          : access.pro
                            ? "Pro account"
                            : "Free account"}
                    >
                      <RefundRequest access={access} />
                    </AccountPanel>
                  ) : (
                    <>
                      {BETA_FREE_ACCESS ? <BetaSignIn access={access} /> : <>
                        <SignInPanel access={access} />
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
          {feedbackContext !== "Home page" && (
            <FeedbackWidget user={access.user} context={feedbackContext} onSignIn={() => setDialog("account")} />
          )}
          <ChatAssistant />
        </div>
      </ZoomProvider>
    </ThemeProvider>
  );
}
