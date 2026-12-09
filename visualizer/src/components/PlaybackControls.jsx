import { Fragment, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import './PlaybackControls.css'
import ChromeButton from './ui/chrome-button'

// Compact icon glyphs (stroke uses currentColor so buttons keep their theme colours).
const Icon = ({ d, fill = false }) => (
  <svg className="pc-icon" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false"
    fill={fill ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    {d}
  </svg>
)
const ICONS = {
  reset: <Icon d={<><path d="M3 12a9 9 0 1 0 3-6.7" /><path d="M3 4v5h5" /></>} />,
  prev: <Icon fill d={<><path d="M18 6 9 12l9 6z" /><path d="M6 6v12" stroke="currentColor" /></>} />,
  next: <Icon fill d={<><path d="m6 6 9 6-9 6z" /><path d="M18 6v12" stroke="currentColor" /></>} />,
  play: <Icon fill d={<path d="M7 5v14l12-7z" />} />,
  pause: <Icon fill d={<><rect x="6" y="5" width="4" height="14" rx="1" /><rect x="14" y="5" width="4" height="14" rx="1" /></>} />,
  replay: <Icon d={<><path d="M21 12a9 9 0 1 1-3-6.7" /><path d="M21 4v5h-5" /></>} />,
  speed: <Icon d={<><path d="M4 18a8 8 0 1 1 16 0" /><path d="m12 18 4-6" /></>} />,
}

export default function PlaybackControls({
  className,
  buttonsGroupClassName,
  speedOuterClassName,
  speedWrapClassName,
  speedLabelClassName,
  speedInputClassName,
  speedIndicatorClassName,
  buttonClassName,
  ghostButtonClassName,
  playButtonClassName,
  iconButtonClassName,
  onReset,
  onPrev,
  onPlayToggle,
  onTogglePlayback,
  onPlay,
  onPause,
  onStepChange,
  onNext,
  resetDisabled,
  prevDisabled,
  nextDisabled,
  canPrev,
  canNext,
  activeStep,
  totalSteps,
  isPlaying,
  isDone,
  // Labels default to icons; a caller-supplied label keeps its custom content.
  resetLabel = ICONS.reset,
  prevLabel = ICONS.prev,
  nextLabel = ICONS.next,
  playLabel = ICONS.play,
  pauseLabel = ICONS.pause,
  replayLabel = ICONS.replay,
  renderResetContent,
  resetTitle,
  leftSlot = null,
  middleSlot = null,
  speedLabel = 'Speed',
  speed,
  onSpeedChange,
  speedMin = 80,
  speedMax = 1400,
  speedStep = 60,
  speedRangeValue,
  speedAriaLabel = 'Playback speed',
  slowMotion = false,
  onSlowMotionChange,
  speedIndicator = null,
  showSpeed = true,
  autoScroll = true,
  onAutoScrollChange,
  autoScrollLabel = 'Auto-scroll code',
  showAutoScroll = false,
  showPatternOverlay = true,
  onShowPatternOverlayChange,
  patternOverlayLabel = 'Show pattern overlay',
  showPatternOverlayToggle = false,
  showDpDetails = false,
  onShowDpDetailsChange,
  dpDetailsLabel = 'Show DP details',
  showDpDetailsToggle = false,
  showEdgeFlow = false,
  onShowEdgeFlowChange,
  edgeFlowLabel = 'Show edge flow',
  showEdgeFlowToggle = false,
  showComparisons = false,
  onShowComparisonsChange,
  comparisonsLabel = 'Show comparisons',
  showComparisonsToggle = false,
  showRankHighlight = false,
  onShowRankHighlightChange,
  rankHighlightLabel = 'Highlight ranks',
  showRankHighlightToggle = false,
  showInsertBreakdown = false,
  onShowInsertBreakdownChange,
  insertBreakdownLabel = 'InsertTop3 logic',
  showInsertBreakdownToggle = false,
  showBottomUp = false,
  onShowBottomUpChange,
  bottomUpLabel = 'Bottom-up details',
  showBottomUpToggle = false,
  showTraversalTrail = false,
  onShowTraversalTrailChange,
  traversalTrailLabel = 'Traversal trail',
  showTraversalTrailToggle = false,
  showValueSource = false,
  onShowValueSourceChange,
  valueSourceLabel = 'Value source',
  showValueSourceToggle = false,
}) {

  const resolvedRootClass = className || 'pc'
  const resolvedButtonsGroupClass = buttonsGroupClassName || 'pc-buttons'
  const resolvedSpeedOuterClass = speedOuterClassName || 'pc-speed-outer'
  const resolvedSpeedWrapClass = speedWrapClassName || 'pc-speed-wrap'
  const resolvedSpeedLabelClass = speedLabelClassName || 'pc-speed-label'
  const resolvedSpeedInputClass = speedInputClassName || 'pc-speed-input'
  const resolvedSpeedIndicatorClass = speedIndicatorClassName || 'pc-speed-indicator'
  const ButtonGroup = resolvedButtonsGroupClass ? 'div' : Fragment
  const buttonGroupProps = resolvedButtonsGroupClass ? { className: resolvedButtonsGroupClass } : {}
  const resetClasses = [buttonClassName || 'pc-btn', ghostButtonClassName || 'pc-btn-ghost', iconButtonClassName].filter(Boolean).join(' ')
  const ghostClasses = [buttonClassName || 'pc-btn', ghostButtonClassName || 'pc-btn-ghost'].filter(Boolean).join(' ')
  const playClasses = [buttonClassName || 'pc-btn', playButtonClassName || 'pc-btn-play'].filter(Boolean).join(' ')
  // Popover position in viewport coordinates, so scrolling/clipping parents can't hide it.
  const [speedOpen, setSpeedOpen] = useState(null)
  const speedRef = useRef(null)
  const popRef = useRef(null)
  useEffect(() => {
    if (!speedOpen) return undefined
    const close = event => { if (!speedRef.current?.contains(event.target) && !popRef.current?.contains(event.target)) setSpeedOpen(null) }
    const onKey = event => { if (event.key === 'Escape') setSpeedOpen(null) }
    document.addEventListener('pointerdown', close)
    document.addEventListener('keydown', onKey)
    return () => { document.removeEventListener('pointerdown', close); document.removeEventListener('keydown', onKey) }
  }, [speedOpen])
  const textOf = (label, fallback) => (typeof label === 'string' ? label : fallback)
  const resolvedPlayLabel = isPlaying ? pauseLabel : isDone ? replayLabel : playLabel
  const resolvedPlayText = isPlaying ? textOf(pauseLabel, 'Pause') : isDone ? textOf(replayLabel, 'Replay') : textOf(playLabel, 'Play')
  const resolvedPrevDisabled = prevDisabled ?? (canPrev === undefined
    ? (Number.isInteger(activeStep) && Number.isInteger(totalSteps) ? activeStep <= 0 : undefined)
    : !canPrev)
  const resolvedNextDisabled = nextDisabled ?? (canNext === undefined
    ? (Number.isInteger(activeStep) && Number.isInteger(totalSteps) ? activeStep >= totalSteps - 1 : undefined)
    : !canNext)
  const resolvedPrev = onPrev ?? (onStepChange && Number.isInteger(activeStep)
    ? () => onStepChange(Math.max(0, activeStep - 1)) : undefined)
  const resolvedNext = onNext ?? (onStepChange && Number.isInteger(activeStep)
    ? () => onStepChange(Number.isInteger(totalSteps) ? Math.min(totalSteps - 1, activeStep + 1) : activeStep + 1) : undefined)
  const resolvedPlayToggle = onPlayToggle ?? onTogglePlayback ?? (isPlaying ? onPause : onPlay)

  return (
    <div className={resolvedRootClass} style={{ padding: '8px' }}>
      <ButtonGroup {...buttonGroupProps}>
        {leftSlot}
        <button type="button" className={resetClasses} onClick={onReset} disabled={resetDisabled} title={resetTitle ?? textOf(resetLabel, 'Reset')} aria-label={textOf(resetLabel, 'Reset')}>
          {renderResetContent ? renderResetContent() : resetLabel}
        </button>
        <button type="button" className={ghostClasses} onClick={resolvedPrev} disabled={resolvedPrevDisabled} title={textOf(prevLabel, 'Previous step')} aria-label={textOf(prevLabel, 'Previous step')}>{prevLabel}</button>
        <ChromeButton className="pc-play-chrome" onClick={resolvedPlayToggle} aria-label={resolvedPlayText} title={resolvedPlayText}>{resolvedPlayLabel}</ChromeButton>
        <button type="button" className={ghostClasses} onClick={resolvedNext} disabled={resolvedNextDisabled} title={textOf(nextLabel, 'Next step')} aria-label={textOf(nextLabel, 'Next step')}>{nextLabel}</button>
      </ButtonGroup>

      {middleSlot}

      {onSlowMotionChange && (
        <button
          type="button"
          className={`pc-slowmo ${slowMotion ? 'pc-slowmo-on' : ''}`.trim()}
          aria-pressed={slowMotion}
          onClick={() => onSlowMotionChange(!slowMotion)}
          title={`Slow motion: ${slowMotion ? 'on' : 'off'} (playback runs 3x slower)`}
        >
          Slow motion
        </button>
      )}

      {showSpeed && (
        <div className={`${resolvedSpeedOuterClass} pc-speed-pop-anchor`} ref={speedRef}>
          <button type="button" className={ghostClasses} aria-label={speedAriaLabel} title={speedAriaLabel}
            aria-expanded={!!speedOpen} aria-haspopup="dialog" onClick={event => {
              const rect = event.currentTarget.getBoundingClientRect()
              setSpeedOpen(open => open ? null : { left: rect.left + rect.width / 2, top: rect.top, bottom: rect.bottom })
            }}>
            {ICONS.speed}
          </button>
          {speedOpen && createPortal(<div ref={popRef} className={`${resolvedSpeedWrapClass} pc-speed-pop${speedOpen.top < 70 ? ' pc-speed-pop--below' : ''}`} role="dialog"
            style={{ left: speedOpen.left, top: speedOpen.top < 70 ? speedOpen.bottom + 6 : speedOpen.top - 6 }} aria-label={speedAriaLabel}>
            <span className={resolvedSpeedLabelClass}>{speedLabel}</span>
            <input
              className={resolvedSpeedInputClass}
              type="range"
              min={speedMin}
              max={speedMax}
              step={speedStep}
              value={speedRangeValue ?? speed}
              onChange={onSpeedChange}
              aria-label={speedAriaLabel}
            />
            {speedIndicator && <span className={resolvedSpeedIndicatorClass}>{speedIndicator}</span>}
          </div>, document.body)}
        </div>
      )}

      {showAutoScroll && onAutoScrollChange && (
        <div className="pc-autoscroll-group">
          <label className="pc-autoscroll-label">
            <input
              type="checkbox"
              className="pc-autoscroll-input"
              checked={autoScroll}
              onChange={(e) => onAutoScrollChange(e.target.checked)}
              aria-label={autoScrollLabel}
            />
            <span className="pc-autoscroll-text">{autoScrollLabel}</span>
          </label>
        </div>
      )}

      {showPatternOverlayToggle && onShowPatternOverlayChange && (
        <div className="pc-pattern-group">
          <label className="pc-pattern-label">
            <input
              type="checkbox"
              className="pc-pattern-input"
              checked={showPatternOverlay}
              onChange={(e) => onShowPatternOverlayChange(e.target.checked)}
              aria-label={patternOverlayLabel}
            />
            <span className="pc-pattern-text">{patternOverlayLabel}</span>
          </label>
        </div>
      )}

      {showDpDetailsToggle && onShowDpDetailsChange && (
        <div className="pc-dp-group">
          <label className="pc-dp-label">
            <input
              type="checkbox"
              className="pc-dp-input"
              checked={showDpDetails}
              onChange={(e) => onShowDpDetailsChange(e.target.checked)}
              aria-label={dpDetailsLabel}
            />
            <span className="pc-dp-text">{dpDetailsLabel}</span>
          </label>
        </div>
      )}

      {showEdgeFlowToggle && onShowEdgeFlowChange && (
        <div className="pc-edge-group">
          <label className="pc-edge-label">
            <input
              type="checkbox"
              className="pc-edge-input"
              checked={showEdgeFlow}
              onChange={(e) => onShowEdgeFlowChange(e.target.checked)}
              aria-label={edgeFlowLabel}
            />
            <span className="pc-edge-text">{edgeFlowLabel}</span>
          </label>
        </div>
      )}

      {showComparisonsToggle && onShowComparisonsChange && (
        <div className="pc-comparison-group">
          <label className="pc-comparison-label">
            <input
              type="checkbox"
              className="pc-comparison-input"
              checked={showComparisons}
              onChange={(e) => onShowComparisonsChange(e.target.checked)}
              aria-label={comparisonsLabel}
            />
            <span className="pc-comparison-text">{comparisonsLabel}</span>
          </label>
        </div>
      )}

      {showRankHighlightToggle && onShowRankHighlightChange && (
        <div className="pc-rank-group">
          <label className="pc-rank-label">
            <input
              type="checkbox"
              className="pc-rank-input"
              checked={showRankHighlight}
              onChange={(e) => onShowRankHighlightChange(e.target.checked)}
              aria-label={rankHighlightLabel}
            />
            <span className="pc-rank-text">{rankHighlightLabel}</span>
          </label>
        </div>
      )}

      {showInsertBreakdownToggle && onShowInsertBreakdownChange && (
        <div className="pc-insert-group">
          <label className="pc-insert-label">
            <input
              type="checkbox"
              className="pc-insert-input"
              checked={showInsertBreakdown}
              onChange={(e) => onShowInsertBreakdownChange(e.target.checked)}
              aria-label={insertBreakdownLabel}
            />
            <span className="pc-insert-text">{insertBreakdownLabel}</span>
          </label>
        </div>
      )}

      {showBottomUpToggle && onShowBottomUpChange && (
        <div className="pc-bottomup-group">
          <label className="pc-bottomup-label">
            <input
              type="checkbox"
              className="pc-bottomup-input"
              checked={showBottomUp}
              onChange={(e) => onShowBottomUpChange(e.target.checked)}
              aria-label={bottomUpLabel}
            />
            <span className="pc-bottomup-text">{bottomUpLabel}</span>
          </label>
        </div>
      )}

      {showTraversalTrailToggle && onShowTraversalTrailChange && (
        <div className="pc-trail-group">
          <label className="pc-trail-label">
            <input
              type="checkbox"
              className="pc-trail-input"
              checked={showTraversalTrail}
              onChange={(e) => onShowTraversalTrailChange(e.target.checked)}
              aria-label={traversalTrailLabel}
            />
            <span className="pc-trail-text">{traversalTrailLabel}</span>
          </label>
        </div>
      )}

      {showValueSourceToggle && onShowValueSourceChange && (
        <div className="pc-source-group">
          <label className="pc-source-label">
            <input
              type="checkbox"
              className="pc-source-input"
              checked={showValueSource}
              onChange={(e) => onShowValueSourceChange(e.target.checked)}
              aria-label={valueSourceLabel}
            />
            <span className="pc-source-text">{valueSourceLabel}</span>
          </label>
        </div>
      )}
    </div>
  )
}
