import { ADAPTERS, resolveAdapterId } from '../component_v2/adapters/registry.js'
import { SupportingVisuals } from '../component_v2/SupportingVisuals.jsx'
import { VisualizationProvider, VisualizationSettings, GoalFirst } from '../component_v2/Settings.jsx'
import AdaptiveStage from './adaptive/AdaptiveStage';
import GuidedLearningJourney from './GuidedLearningJourney';
import JsonInputField from './JsonInputField';
import ChapterTimeline from './ChapterTimeline';
import { TutorialContext } from './TutorialScene';
import { MODE_OPTIONS } from './tutorialModes';
import {buildAdaptiveSequence} from './adaptive/planner.js';
import { buildTutorialSequence, tutorialPosition } from './tutorialSequence.js';
import { narrationLine } from './tutorialNarration.js';
import { speakScene, speechRate } from './narrationSpeech.js';
import { useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import LuminoDockPanel from '../LuminoDockPanel'
import PlaybackControls from '../PlaybackControls'
import AlgorithmCodePanel from './AlgorithmCodePanel'
import FloatingPanel from './FloatingPanel'
import CompactPlayback from './CompactPlayback'
import './TabSwitch.css'
import LearningModeSwitch from './LearningModeSwitch'
import { RailTab } from './DockRail'

// Icons for the docked tabs on the divider.
const PLAY_ICON = <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M10 9l5 3-5 3z" fill="currentColor" /></svg>
const BULB_ICON = <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 18h6m-5 3h4M8 14a6 6 0 1 1 8 0l-1 2H9l-1-2" /></svg>
import { usePlaybackState } from '../../hooks/usePlaybackState'
import ProblemNotes, { usePublishProblemNotes } from '../ProblemNotes'
import './AlgorithmWorkspace.css'

// Only the main visual shows at first; secondary panels start in the shelf and can be opened from there.
// Pause between narrated beats, so the new state is visible before the next animation starts.
const BEAT_GAP_MS = 700
const SECONDARY_PANELS = []
// Layout: problem notes and input across the top; algorithm state and solution code across the bottom.
const PANELS = [
  { id: 'visual', title: 'Algorithm state' },
  { id: 'notes', title: 'Problem', dockMode: 'split-top', ref: 'visual', ratio: .3 },
  { id: 'input', title: 'Input & examples', dockMode: 'split-right', ref: 'notes', ratio: .5 },
  { id: 'code', title: 'Solution code', dockMode: 'split-right', ref: 'visual', ratio: .5 },
]

// Lab top bar layout: Problem and input live in the stack beside the mode tabs, so only these two are docked.
const LAB_TOP_PANELS = [
  { id: 'visual', title: 'Algorithm state' },
  { id: 'code', title: 'Solution code', dockMode: 'split-right', ref: 'visual', ratio: .5 },
]

const TUTORIAL_PANELS = [{ id: 'visual', title: 'Algorithm state' }, { id: 'input', title: 'Input & examples', dockMode: 'split-right', ratio: .3 }];

// Problems own validation, execution states, and views. This owns only the shell.
function AlgorithmWorkspaceContent({ definition, renderVisual, renderReasoning, tutorial, visuals, narration, storyguide, renderLearningScene, getLearningSteps }) {
  const [draft, setDraft] = useState(definition.examples[0].input)
  const [run, setRun] = useState(() => definition.build(definition.parse(definition.examples[0].input)))
  const [error, setError] = useState('')
  const [runVersion,setRunVersion] = useState(0)
  const [panelDivs, setPanelDivs] = useState(null)
  const [tutorialDivs, setTutorialDivs] = useState(null)
  // Problems with a story guide open in Guided Walkthrough; everything else keeps the Interactive Lab default.
  const [tutorialMode, setTutorialMode] = useState(storyguide?.guidedTutorial && (tutorial || visuals) ? 'steps' : 'off')
  // Floating or docked is remembered per learning mode: Lab floats by default, Guided docks by default,
  // and each mode's own toggle changes only that mode.
  const [floatingByMode, setFloatingByMode] = useState({ off: true, steps: false })
  const modeKey = tutorialMode === 'off' ? 'off' : 'steps'
  const floatingOn = !!floatingByMode[modeKey]
  const setFloating = value => setFloatingByMode(current => ({ ...current, [modeKey]: value }))
  // Docked onto the group divider in Interactive Lab: null while floating or inline, otherwise 'left' or 'right'.
  const [desktopHintDismissed, setDesktopHintDismissed] = useState(false)
  // Lab top bar (problems whose story guide opts into the split layout): Problem, Learning input and Timeline open from a
  // compact stack beside the mode tabs instead of taking dock panels, and the divider under the tabs can expand the
  // panels to the whole page.
  const [labOpen, setLabOpen] = useState(null)
  const [labFull, setLabFull] = useState(false)
  const labStackRef = useRef(null)
  const [rail, setRail] = useState({ controls: null, why: null })
  // Phones stack the panels in one column instead of the dock layout.
  // Phones: playback controls and the Why panel sit inline, shown as part of the page.
  const [narrow, setNarrow] = useState(() => typeof window !== 'undefined' && window.matchMedia('(max-width: 768px)').matches)
  useEffect(() => {
    const query = window.matchMedia('(max-width: 768px)')
    const update = () => setNarrow(query.matches)
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])
  const labTop = !narrow && storyguide?.guidedTutorial?.layout === 'split'
  // Full page: panels cover the app bar; floating Playback / Why panels are lifted above it (see CSS). Escape restores.
  useEffect(() => {
    document.body.classList.toggle('lab-full-page', labFull)
    window.dispatchEvent(new Event('resize'))
    if (!labFull) return undefined
    const onKey = event => { if (event.key === 'Escape') setLabFull(false) }
    window.addEventListener('keydown', onKey)
    return () => { window.removeEventListener('keydown', onKey); document.body.classList.remove('lab-full-page') }
  }, [labFull])
  // A click outside the stack, or Escape, closes the open Problem / Learning input / Timeline panel.
  useEffect(() => {
    if (!labOpen) return undefined
    const onDown = event => { if (!labStackRef.current?.contains(event.target)) setLabOpen(null) }
    const onKey = event => { if (event.key === 'Escape') setLabOpen(null) }
    document.addEventListener('mousedown', onDown)
    window.addEventListener('keydown', onKey)
    return () => { document.removeEventListener('mousedown', onDown); window.removeEventListener('keydown', onKey) }
  }, [labOpen])
  // Narration: pre-recorded clips per fixed preset. Clips drive the advance; a missing clip uses the normal timing.
  const [presetIndex, setPresetIndex] = useState(() => definition.examples.findIndex(example => example.input === definition.examples[0].input))
  const [narrationOn, setNarrationOn] = useState(!!storyguide)
  const [narrating, setNarrating] = useState(false)
  const adaptive = !!visuals
  const supportsTutorial = adaptive || !!tutorial
  const directed = supportsTutorial && tutorialMode !== 'off'
  const narrated = (!!narration || !!storyguide) && narrationOn && directed && (!!storyguide || presetIndex >= 0)
  // Step-by-step always includes the reason beats, so the spoken and written reasons are never skipped.
  const sequenceMode = tutorialMode === 'steps' ? 'why' : tutorialMode
  const sequence = useMemo(() => adaptive ? buildAdaptiveSequence(run, tutorial, sequenceMode) : buildTutorialSequence(run, tutorial, sequenceMode), [run, tutorial, sequenceMode, adaptive])
  const total = directed ? sequence.length : run?.frames.length || 0
  const playback = usePlaybackState(total)
  const position = Math.min(Math.max(0, playback.stepIndex), Math.max(0, total - 1))
  const beat = directed ? sequence[position] : null
  const frameIndex = beat?.frameIndex ?? position
  const step = run?.frames[frameIndex]
  const publishNotes = usePublishProblemNotes()
  // The story text is the visualizer's renderReasoning; it lives in the Problem section, not a panel.
  const reasoningRef = useRef(renderReasoning)
  useEffect(() => { reasoningRef.current = renderReasoning })
  useEffect(() => {
    const story = run && reasoningRef.current && step ? reasoningRef.current({ run, step }) : null
    publishNotes({ hosted: true, goal: definition.goal, goalDiagram: definition.goalDiagram, question: definition.question, approaches: definition.approaches, complexity: definition.complexity, url: definition.url ?? null, story })
  }, [definition, publishNotes, run, step])
  useEffect(() => () => publishNotes(null), [publishNotes])
  function changeMode(mode) {
    setNarrating(false)
    playback.setIsPlaying(false)
    const nextMode = mode === 'steps' ? 'why' : mode
    const next = adaptive ? buildAdaptiveSequence(run, tutorial, nextMode) : buildTutorialSequence(run, tutorial, nextMode)
    playback.setStepIndex(mode === 'off' ? frameIndex : tutorialPosition(next, frameIndex))
    if (mode !== 'off' && !directed) playback.setSpeed(2400)
    if (mode === 'off') playback.setSpeed(500)
    setTutorialMode(mode)
  }
  useEffect(() => { window.dispatchEvent(new Event('resize')) }, [directed])
  const phaseStarts = useMemo(() => {
    const starts = new Map()
    run?.frames.forEach((frame, index) => { if (!starts.has(frame.phase)) starts.set(frame.phase, index) })
    return starts
  }, [run])
  const seek = index => { setNarrating(false); playback.setIsPlaying(false); playback.setStepIndex(index) }
  // Unlock the browser voice inside a user gesture so later speech calls are allowed.
  function unlockAudio() {
    if ('speechSynthesis' in window) window.speechSynthesis.resume()
  }
  function togglePlay() {
    if (narrated) {
      unlockAudio()
      if (position >= total - 1) seek(0)
      setNarrating(value => !value)
      return
    }
    if (playback.isDone || playback.stepIndex < 0) playback.setStepIndex(0)
    playback.setIsPlaying(value => !value)
  }
  useEffect(() => {
    if (!narrated || !narrating || !beat) return
    // The last beat (the answer) is spoken too; narration stops after it ends.
    const last = position >= total - 1
    const canSpeak = 'speechSynthesis' in window
    let timer = null
    const advance = () => { clearTimeout(timer); if (last) setNarrating(false); else playback.setStepIndex(position + 1) }
    // Timed fallback keeps the tutorial moving when no browser voice is available.
    const timed = () => { clearTimeout(timer); timer = setTimeout(advance, playback.speed) }
    // The browser's built-in voice reads each beat; there are no prerecorded clips.
    const stopSpeech = canSpeak
      // A short pause after each beat lets the eye settle on the new state before the next animation.
      ? speakScene(narrationLine(beat, sequence[position - 1]), { onEnd: () => { clearTimeout(timer); timer = setTimeout(advance, BEAT_GAP_MS) }, onError: timed, rate: speechRate(playback.speed) })
      : (timed(), null)
    return () => {
      clearTimeout(timer)
      stopSpeech?.()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [narrated, narrating, position])
  // Adjust state during render when these inputs change, instead of in effects.
  const [seenNarrated, setSeenNarrated] = useState(narrated)
  if (seenNarrated !== narrated) {
    setSeenNarrated(narrated)
    if (!narrated) setNarrating(false)
  }
  const [seenRunVersion, setSeenRunVersion] = useState(runVersion)
  if (seenRunVersion !== runVersion) {
    setSeenRunVersion(runVersion)
    setLabOpen(current => (current === 'input' ? null : current))
  }
  function execute(text) {
    setDraft(text)
    setPresetIndex(definition.examples.findIndex(example => example.input === text))
    setNarrating(false)
    playback.handleReset()
    playback.setStepIndex(0)
    try {
      setRun(definition.build(definition.parse(text)))
      setRunVersion(version=>version+1)
      setError('')
    } catch (failure) {
      if (!storyguide) setRun(null)
      setError(failure.message)
    }
  }
  const adapterId = resolveAdapterId(definition)
  const shownAdaptiveStep = adaptive && beat?.kind === 'reason' && run?.frames[frameIndex - 1] ? run.frames[frameIndex - 1] : step
  const withGoal = (content, shownStep = step) => <GoalFirst goal={definition.goal} question={definition.question}>{content}<SupportingVisuals key={adapterId} problem={adapterId} runKey={runVersion} run={run} step={shownStep} frameIndex={shownStep === step ? frameIndex : frameIndex - 1} /></GoalFirst>
  const views = { notes: <ProblemNotes panel /> }
  if (run) Object.assign(views, {
    visual: withGoal(adaptive ? <AdaptiveStage visuals={visuals} definition={definition} run={run} step={step}
      previousStep={run.frames[frameIndex-1]} mode={tutorialMode} beat={beat} /> : renderVisual({ run, step }), adaptive ? shownAdaptiveStep : step),
    code: <AlgorithmCodePanel key={definition.number} definition={definition} step={step} input={draft} />,
  })
  const inputPanel = <form className="algorithm-workspace__input" onSubmit={event => { event.preventDefault(); execute(draft) }}>
    <JsonInputField id="algorithm-input" title="Input parameters" helper={definition.inputLabel} value={draft} onChange={setDraft} fallback={definition.examples[0].input} />
    <button type="submit">Run input</button>
    <div className="algorithm-workspace__examples">{definition.examples.map(example =>
      <button type="button" key={example.label} onClick={() => execute(example.input)}>{example.label}</button>)}</div>
    {error && <p role="alert">{error}</p>}
  </form>
  // The directed view shows the visual itself; the explanation lives in the Why it works panel.
  const tutorialViews = adaptive ? {} : { input: inputPanel, visual: run && beat
    ? withGoal(renderVisual({run,step}))
    : <p role="status">Open Input & examples below to enter valid input.</p> }
  // Narration switch shared by the workspace checkbox and the guided view's pill. Keeps playback running across the switch.
  function toggleNarration(on) {
    if (on) unlockAudio()
    const wasPlaying = narrating || playback.isPlaying
    setNarrationOn(on)
    setNarrating(on && wasPlaying)
    playback.setIsPlaying(!on && wasPlaying)
  }
  // part: 'all' for the normal controls, 'playback' for the buttons alone, 'timeline' for the scrubber alone.
  const renderControls = part => <div className={part === 'timeline' ? 'guided-timeline' : 'algorithm-workspace__playback'}>
    {part !== 'timeline' && run && <>
      <PlaybackControls onReset={() => seek(0)} onPrev={() => seek(Math.max(0, playback.stepIndex - 1))}
        onNext={() => seek(Math.min(total - 1, position + 1))}
        onPlayToggle={togglePlay} isPlaying={narrated ? narrating : playback.isPlaying} isDone={narrated ? position >= total - 1 : playback.isDone}
        prevDisabled={!playback.canPrev} nextDisabled={!playback.canNext}
        speed={playback.speed} speedMin={directed ? 1000 : 80} speedMax={directed ? 5000 : 1400} speedStep={directed ? 100 : 60} onSpeedChange={event => playback.setSpeed(Number(event.target.value))}
        activeStep={position} totalSteps={total} />
    </>}
    {part !== 'playback' && (storyguide && directed ? <ChapterTimeline steps={sequence.map(item => ({
      chapter: definition.phases.find(phase => phase.id === run?.frames[item.frameIndex]?.phase)?.label || 'Execution',
      title: `${item.scene?.title || item.lesson?.title || 'Execution'} · ${item.kind === 'reason' ? 'Why' : item.kind === 'code' ? 'Code' : 'Effect'}`,
      narration: narrationLine(item, null),
    }))} index={position} onSeek={seek} /> : <label>Timeline <input aria-label="Algorithm timeline" type="range" min={0} max={Math.max(0, total - 1)}
      value={position} disabled={!run} onChange={event => seek(Number(event.target.value))} /></label>)}
    {part === 'all' && (narration || storyguide) && directed && <label className="algorithm-workspace__narration" style={{marginInlineStart: 16, paddingInlineStart: 12, borderInlineStart: '1px solid var(--border)'}}>
      <input type="checkbox" checked={narrationOn} disabled={!storyguide && presetIndex < 0}
        onChange={event => {
          const on = event.target.checked
          if (on) unlockAudio()
          // Switching narration keeps playback running: if it was playing, the voice takes over (or the silent timer resumes).
          const wasPlaying = narrating || playback.isPlaying
          setNarrationOn(on)
          setNarrating(on && wasPlaying)
          playback.setIsPlaying(!on && wasPlaying)
        }} />
      Narration{!storyguide && presetIndex < 0 ? ' (fixed examples only)' : ''}
    </label>}
    {part !== 'timeline' && <span>{run ? `${position + 1} / ${total} ${directed ? 'scenes' : 'frames'}` : 'No valid input'}</span>}
  </div>
  const controls = renderControls('all')
  // Timeline for the Lab: every frame of this run; hovering a point previews that step's event and why it happens.
  const labTimeline = run ? <ChapterTimeline label="Run timeline" steps={run.frames.map(frame => ({
    chapter: definition.phases.find(phase => phase.id === frame.phase)?.label || frame.phase || 'Step',
    title: frame.message,
    narration: frame.why ?? definition.phases.find(phase => phase.id === frame.phase)?.description ?? '',
  }))} index={position} onSeek={seek} /> : <p role="status">Enter valid input to see the timeline.</p>
  const labItems = [
    { id: 'problem', title: 'Problem', content: views.notes },
    { id: 'input', title: `Learning input${run?.input?.s !== undefined ? ` · ${run.input.s.length > 24 ? `${run.input.s.slice(0, 24)}… (${run.input.s.length})` : run.input.s}` : ''}`, content: inputPanel },
    { id: 'timeline', title: `Timeline${run ? ` · step ${position + 1} / ${total}` : ''}`, content: labTimeline },
  ]
  const labOpenItem = labItems.find(item => item.id === labOpen)
  const labStack = labTop && !directed && <div className="lab-stack" ref={labStackRef}>
    <div className="lab-stack__rows" role="group" aria-label="Problem, learning input and timeline">
      {labItems.map((item, i) => <button type="button" key={item.id} className="lab-stack__row" style={{ '--stack': i + 1 }} aria-expanded={labOpen === item.id}
        onClick={() => setLabOpen(current => (current === item.id ? null : item.id))}>
        <span className="lab-stack__title">{item.title}</span><span className="lab-stack__chevron" aria-hidden="true" />
      </button>)}
    </div>
    {labOpenItem && <div className={`lab-stack__panel lab-stack__panel--${labOpenItem.id} ui-popover`} role="region" aria-label={labOpenItem.title}>
      <div className="lab-stack__panel-head"><strong>{labOpenItem.title}</strong>
        <button type="button" className="ui-close" aria-label={`Close ${labOpenItem.title}`} onClick={() => setLabOpen(null)}>×</button></div>
      {labOpenItem.id === 'problem' ? <div className="lab-stack__columns thin-scroll">{labOpenItem.content}</div> : labOpenItem.content}
    </div>}
  </div>
  const labDivider = labTop && !directed && <div className="lab-divider" role="separator" aria-orientation="horizontal">
    <button type="button" aria-label={labFull ? 'Bring the panels back below the mode tabs' : 'Expand the panels to the full page'}
      title={labFull ? 'Back below the mode tabs (Esc)' : 'Expand to the full page'} onClick={() => setLabFull(value => !value)}>
      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d={labFull ? 'M6 9l6 6 6-6' : 'M6 15l6-6 6 6'} /></svg>
    </button>
  </div>
  const playbackControls = renderControls('playback')
  const timelineControls = renderControls('timeline')
  const whyPanel = run && <section className="algorithm-workspace__why" aria-label="Why it works and current state">
    {!directed && <nav className="algorithm-workspace__phases" aria-label="Algorithm states">
      {definition.phases.map(phase => <button type="button" key={phase.id}
        data-phase={phase.id} aria-current={step.phase === phase.id ? 'step' : undefined}
        disabled={!phaseStarts.has(phase.id)} title={phase.description}
        onClick={() => seek(phaseStarts.get(phase.id))}>{phase.label}</button>)}
    </nav>}
    <div className="algorithm-workspace__why-body">
      <p className="algorithm-workspace__event" role="status">{step.message}</p>
      <p className="algorithm-workspace__current-state">{definition.phases.find(phase => phase.id === step.phase)?.label} · Pseudocode line {step.activeLine}</p>
    </div>
  </section>
  const visualSettings = <VisualizationSettings supportedControls={ADAPTERS[adapterId]?.controls ?? []} />
  // Desktop: the button sits in the Algorithm state panel header, beside Move. Phones and the
  // directed walkthrough (which hides that dock) keep it in the top bar.
  const settingsInTabs = narrow || (directed && !adaptive)
  const railControls = !narrow && !!rail.controls
  const railWhy = !narrow && !!rail.why
  const railTabs = side => [
    rail.controls === side && !narrow && <RailTab key="controls" title="Playback" icon={PLAY_ICON}
      onFloat={() => setRail(current => ({ ...current, controls: null }))}>{controls}</RailTab>,
    rail.why === side && !narrow && <RailTab key="why" title="Why it works" icon={BULB_ICON}
      onFloat={() => setRail(current => ({ ...current, why: null }))}>{whyPanel}</RailTab>,
  ]
  if (directed && storyguide?.guidedTutorial && renderLearningScene && run) return <GuidedLearningJourney
    key={`${definition.number}:${runVersion}`} getSteps={getLearningSteps} run={run} inputPanel={inputPanel} narrationOn={narrationOn} onNarrationChange={setNarrationOn} number={definition.number} guide={storyguide.guidedTutorial} renderScene={renderLearningScene}
    onLeaveStage={() => { setNarrating(false); playback.setIsPlaying(false) }} onExit={() => changeMode('off')}
    controls={controls} playback={playbackControls} timeline={timelineControls} onNarrationToggle={toggleNarration} walkthrough={<>
      {run ? <div className="guided-learning__walkthrough"><div><TutorialContext.Provider value={beat?.scene ?? null}>{renderVisual({ run, step })}</TutorialContext.Provider><p role="status">{beat?.kind === 'reason' ? (beat.scene?.reason ?? beat.lesson?.reason) : step.message}</p><details><summary>Full matrices and buffers</summary>{renderVisual({ run, step })}</details></div>{views.code}</div> : <p role="status">Enter valid input to begin.</p>}</>} />
  // The layout class mirrors `narrow`, so the CSS sizes the workspace for the layout that is actually rendered.
  return <div className={`algorithm-workspace ${narrow ? 'algorithm-workspace--stack' : 'algorithm-workspace--dock'}${directed ? ' algorithm-workspace--tutorial' : ''}`}>
    <div className="algorithm-workspace__tabs">
      {narrow && directed && <div className="algorithm-workspace__player-header">
        <span>Guided Walkthrough</span>
        <button type="button" className="algorithm-workspace__exit-guided" aria-label="Exit Guided Walkthrough and stop playback" title="Exit Guided Walkthrough"
          onClick={() => { changeMode('off'); requestAnimationFrame(() => document.querySelector('.algorithm-workspace button[data-mode="off"]')?.focus()) }}>×</button>
      </div>}
      {settingsInTabs && visualSettings}
      {supportsTutorial && !(narrow && directed) && <LearningModeSwitch label="Learning mode" className="tutorial-mode-switch" value={tutorialMode === 'off' ? 'off' : 'steps'} onChange={changeMode}
        options={MODE_OPTIONS} />}
      {labStack}
      {supportsTutorial && !narrow && <button type="button" className="panel-layout-toggle" aria-pressed={floatingOn}
        title={floatingOn ? 'Dock the playback and explanation panels into the page' : 'Float the playback and explanation panels over the page'}
        onClick={() => setFloating(!floatingOn)}>{floatingOn ? 'Dock panels' : 'Float panels'}</button>}
    </div>
    {!narrow && tutorial && !adaptive && <div className="algorithm-workspace__dock" style={!directed ? {display:'none'} : undefined}>
      <LuminoDockPanel panels={TUTORIAL_PANELS} initialCollapsed={['input']} onPanelReady={setTutorialDivs} />
      {Object.entries(tutorialViews).map(([id, content]) => tutorialDivs?.[id]
        ? createPortal(<div className="algorithm-workspace__panel">{content}</div>, tutorialDivs[id], id) : null)}
    </div>}
    {narrow && !directed && !desktopHintDismissed && <aside className="algorithm-workspace__desktop-hint">
      <span>Best experienced on desktop</span><button type="button" aria-label="Dismiss desktop suggestion" onClick={() => setDesktopHintDismissed(true)}>×</button>
    </aside>}
    {narrow ? <div className="algorithm-workspace__stack">
      {(directed ? ['visual'] : ['notes', 'input', 'visual', 'code']).map(id => {
        const content = id === 'input' ? inputPanel : directed && id === 'visual' && run
          ? <><div className="algorithm-workspace__player-scene">{renderVisual ? withGoal(renderVisual({ run, step: beat?.kind === 'reason' && run.frames[frameIndex - 1] ? run.frames[frameIndex - 1] : step }), beat?.kind === 'reason' && run.frames[frameIndex - 1] ? run.frames[frameIndex - 1] : step) : views.visual}</div>
            <p className="algorithm-workspace__player-caption" role="status">{beat?.kind === 'reason' ? beat.lesson.reason : step.message}</p></>
          : views[id]
        const title = PANELS.find(panel => panel.id === id)?.title || id
        return content ? <section key={id} className={`algorithm-workspace__stack-panel${id === 'visual' ? ' is-visual' : ''}`} aria-label={PANELS.find(panel => panel.id === id)?.title || id}><h2>{title}</h2>{content}</section> : null
      })}
    </div> : <div className={`lab-body${labTop ? ' lab-body--top' : ''}${labTop && labFull ? ' is-full' : ''}`} style={directed && !adaptive ? {display:'none'} : undefined}>
      {labDivider}
      {labTop && labFull && <div className="lab-full-timeline" aria-label="Run timeline">{labTimeline}</div>}
      <div className="algorithm-workspace__dock">
        <LuminoDockPanel panels={labTop ? LAB_TOP_PANELS : PANELS} initialCollapsed={SECONDARY_PANELS} focusPanel={adaptive && directed ? "visual" : null} onPanelReady={setPanelDivs} groupSplit={!directed && !labTop}
          panelActions={settingsInTabs ? null : { visual: visualSettings }}
          railLeft={directed || labTop ? null : railTabs('left')} railRight={directed || labTop ? null : railTabs('right')} />
        {Object.entries(labTop ? views : {...views, input: inputPanel}).map(([id, content]) => panelDivs?.[id]
          ? createPortal(<div className={`algorithm-workspace__panel${id === "visual" ? " is-visual" : ""}`}>{content}</div>, panelDivs[id], id) : null)}
      </div>
    </div>}
    {narrow ? <div className="algorithm-workspace__mobile-playback">
      {run && <CompactPlayback isPlaying={narrated ? narrating : playback.isPlaying} isDone={position >= total - 1}
        onPlayToggle={togglePlay} onPrev={() => seek(Math.max(0, position - 1))} onNext={() => seek(Math.min(total - 1, position + 1))}
        prevDisabled={!playback.canPrev} nextDisabled={!playback.canNext} stepIndex={position} total={total} onSeek={seek} />}
      <details><summary>Playback options · {run ? `${position + 1} / ${total}` : 'No valid input'}</summary>{controls}</details>
    </div> : !railControls && floatingOn && !narrow ? createPortal(<FloatingPanel title="Playback Controls" storageKey="algorithm-workspace-playback-size"
      railKey={directed ? null : 'controls'} onRailDrop={side => setRail(current => ({ ...current, controls: side }))}
      collapseWhen={!directed && (narrated ? narrating : playback.isPlaying)}
      defaultSize={{ width: Math.min(520, window.innerWidth - 16), height: Math.min(380, window.innerHeight - 32) }}
      collapsedBar={<CompactPlayback isPlaying={narrated ? narrating : playback.isPlaying} isDone={narrated ? position >= total - 1 : playback.isDone}
        onPlayToggle={togglePlay}
        onPrev={() => seek(Math.max(0, playback.stepIndex - 1))}
        onNext={() => seek(Math.min(total - 1, position + 1))}
        prevDisabled={!playback.canPrev} nextDisabled={!playback.canNext}
        stepIndex={position} total={total} onSeek={seek} />}
      info={railWhy || directed ? null : whyPanel} infoLabel="how it works">{controls}</FloatingPanel>, document.body) : railControls ? null : <div className="algorithm-workspace__tools">{controls}</div>}
    {narrow && directed ? null : !railWhy && floatingOn && !narrow ? !directed ? null /* shown inside the Playback panel's info area */ : createPortal(<FloatingPanel title="Why it works" storageKey="algorithm-workspace-why-size"
      railKey={directed ? null : 'why'} railSide="right" onRailDrop={side => setRail(current => ({ ...current, why: side }))}
      defaultSize={{ width: Math.min(360, window.innerWidth - 16), height: 150 }}
      defaultPosition={{ x: Math.max(8, window.innerWidth - Math.min(360, window.innerWidth - 16) - 16), y: 96 }}>{whyPanel}</FloatingPanel>, document.body) : railWhy ? null : <div className="algorithm-workspace__tools">{whyPanel}</div>}
  </div>
}

export default function AlgorithmWorkspace(props) {
  return <VisualizationProvider><AlgorithmWorkspaceContent {...props} /></VisualizationProvider>
}
