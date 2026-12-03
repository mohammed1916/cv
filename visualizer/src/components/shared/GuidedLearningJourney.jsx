import { useEffect, useState } from 'react';
import ChapterTimeline from './ChapterTimeline';
import { speakScene } from './narrationSpeech';
import './GuidedLearningJourney.css';

// A story owns its scenes; the application owns navigation, progress and playback.
export default function GuidedLearningJourney({ number, guide, renderScene, walkthrough, controls, onLeaveStage, onExit, getSteps, run, inputPanel, narrationOn, onNarrationChange }) {
  const key = `guided-learning:v1:${number}`;
  const [progress, setProgress] = useState(() => {
    try { return guide.navigation?.rememberProgress ? JSON.parse(localStorage.getItem(key)) || {} : {}; } catch { return {}; }
  });
  const [playing, setPlaying] = useState(false);
  const stages = guide.stages;
  const stageIndex = Math.max(0, stages.findIndex(stage => stage.id === progress.stage));
  const stage = stages[stageIndex];
  const execution = stage.source === 'algorithm-trace';
  const steps = execution ? [] : stage.scenes.flatMap(scene => {
    const authored = getSteps?.({ scene, run });
    const beats = authored?.length ? authored : [{ title: scene.title, narration: scene.description || 'This operation is not needed for the current input.' }];
    return beats.map(beat => ({ ...beat, scene, chapter: scene.title }));
  });
  const count = steps.length || 1;
  const index = Math.min(count - 1, Math.max(0, Number(progress[stage.id]) || 0));
  const current = steps[index];
  const spoken = current?.narration || '';
  function seek(value) {
    setPlaying(false);
    setProgress(previous => ({ ...previous, [stage.id]: Math.max(0, Math.min(count - 1, value)) }));
  }
  function jump(next) {
    setPlaying(false);
    onLeaveStage();
    setProgress(previous => ({ ...previous, stage: stages[next].id }));
  }
  useEffect(() => {
    if (guide.navigation?.rememberProgress) {
      try { localStorage.setItem(key, JSON.stringify(progress)); } catch { /* Storage is optional. */ }
    }
  }, [key, progress, guide]);
  useEffect(() => {
    if (!playing || execution) return;
    let timer;
    const advance = () => {
      if (index === count - 1) setPlaying(false);
      else setProgress(previous => ({ ...previous, [stage.id]: index + 1 }));
    };
    const timed = () => { timer = setTimeout(advance, Math.max(2200, spoken.split(/\s+/).length * 340)); };
    const stop = narrationOn && 'speechSynthesis' in window
      ? speakScene(spoken, { onEnd: () => { timer = setTimeout(advance, 650); }, onError: timed })
      : (timed(), null);
    return () => { clearTimeout(timer); stop?.(); };
  }, [playing, execution, index, count, stage.id, spoken, narrationOn]);
  return <section className="guided-learning" aria-label="Guided learning">
    <header><div><strong>Guided learning</strong><p>Stage {stageIndex + 1} of {stages.length}</p></div><button onClick={onExit}>Interactive mode</button></header>
    <nav className="guided-learning__chain" aria-label="Learning stages">{stages.map((item, i) => <button key={item.id} aria-current={i === stageIndex ? 'step' : undefined} onClick={() => jump(i)} disabled={guide.navigation?.allowStageJump === false && i > stageIndex + 1}><small>{i + 1}</small>{item.label || item.title}</button>)}</nav>
    <details><summary>Learning input · {run?.input?.s ?? "Current example"}</summary>{inputPanel}</details>
    <h2>{stage.title}</h2>
    {!execution && <nav className="guided-learning__scenes" aria-label="Stage concepts">{stage.scenes.map((scene, i) => <button key={scene.id || scene} aria-current={scene.id === current?.scene.id ? 'step' : undefined} onClick={() => seek(steps.findIndex(step => step.scene.id === scene.id))}>{scene.title || scene}</button>)}</nav>}
    <div key={execution ? stage.id : current?.scene.id} className="guided-learning__scene" data-execution={execution}>{execution ? walkthrough : renderScene({ stage, scene: current.scene, index, beat: current, run })}</div>
    {!execution && <div className="guided-learning__caption" role="status"><strong>{current?.title}</strong><p>{spoken}</p></div>}
    <div className="guided-learning__controls">{execution ? controls : <><button onClick={() => seek(0)}>↻ Reset stage</button><div className="guided-transport" role="group" aria-label="Learning playback"><button disabled={!index} onClick={() => seek(index - 1)}>‹ Back</button><button aria-pressed={playing} onClick={() => { if (!playing && index === count - 1) seek(0); window.speechSynthesis?.resume(); setPlaying(!playing); }}>{playing ? 'Ⅱ Pause' : index === count - 1 ? '↻ Replay' : '▶ Play'}</button><button disabled={index === count - 1} onClick={() => seek(index + 1)}>Next ›</button></div><span>Learning step {index + 1} / {count}</span><label><input type="checkbox" checked={narrationOn} onChange={event => onNarrationChange(event.target.checked)} /> Narration</label><ChapterTimeline showChapters={false} steps={steps} index={index} onSeek={seek} /></>}</div>
    <footer><button disabled={stageIndex === 0} onClick={() => jump(stageIndex - 1)}>← Previous stage</button><button disabled={stageIndex === stages.length - 1} onClick={() => jump(stageIndex + 1)}>Next stage →</button></footer>
  </section>;
}
