// Browser speech for a scene.
// - Sentences are queued as separate utterances: Chrome silently stops long utterances
//   (about 15 s) without firing `onend`, which used to hang playback.
// - Utterances are kept referenced until they finish; otherwise Chrome may garbage-collect
//   them and never fire `onend`.
// - A watchdog advances if the engine never reports the end.
// - Cancel only interrupts speech that is still running (a seek or pause), not a finished scene.
const live = new Set();

function pickVoice(lang) {
  const voices = window.speechSynthesis.getVoices?.() ?? [];
  const base = lang.split('-')[0];
  return voices.find(v => v.lang === lang && v.localService)
    ?? voices.find(v => v.lang === lang)
    ?? voices.find(v => v.lang?.startsWith(base));
}

export function speakScene(text, { onEnd, onError, rate = 0.95 }) {
  const synth = window.speechSynthesis;
  const sentences = text.trim().match(/[^.!?]+[.!?]+|[^.!?]+$/g)?.map(s => s.trim()).filter(Boolean) ?? [];
  if (!sentences.length) { const t = setTimeout(onEnd, 0); return () => clearTimeout(t); }
  const lang = document.documentElement.lang || navigator.language || 'en-US';
  const voice = pickVoice(lang);
  let finished = false, cancelled = false, watchdog = null;
  const finish = callback => {
    if (finished || cancelled) return;
    finished = true;
    clearTimeout(watchdog);
    callback();
  };
  // Generous per-word budget at the chosen rate, plus slack for engine start-up.
  const words = text.split(/\s+/).length;
  watchdog = setTimeout(() => finish(onEnd), (words * 0.55 / rate + 4) * 1000);
  const utterances = sentences.map((sentence, index) => {
    const u = new SpeechSynthesisUtterance(sentence);
    u.lang = lang;
    if (voice) u.voice = voice;
    u.rate = rate;
    u.pitch = 1;
    live.add(u);
    u.onend = () => { live.delete(u); if (index === sentences.length - 1) finish(onEnd); };
    u.onerror = event => {
      live.delete(u);
      // "interrupted"/"canceled" come from our own cancel; anything else falls back to timing.
      if (event?.error === 'interrupted' || event?.error === 'canceled') return;
      finish(onError);
    };
    return u;
  });
  for (const u of utterances) synth.speak(u);
  return () => {
    clearTimeout(watchdog);
    if (finished) return;
    cancelled = true;
    for (const u of utterances) live.delete(u);
    synth.cancel();
  };
}

// Speech rate follows the scene-speed slider (2400 ms per scene is the default pace).
export const speechRate = sceneMs => Math.min(1.5, Math.max(0.7, 0.95 * 2400 / (sceneMs || 2400)));
