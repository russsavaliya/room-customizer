// Subtle ambient pad, synthesized entirely with the Web Audio API - there's
// no bundled audio asset (same constraint as the procedural furniture: no
// external files to fetch), so the "background music" is a few detuned
// oscillators through a lowpass filter instead of an mp3.
//
// Module-level singleton on purpose: there's only ever one ambient sound for
// the whole app, and Web Audio nodes are imperative resources, not React
// state - a hook would just be a thin wrapper that re-creates the same graph.

let audioContext = null;
let masterGain = null;
let activeNodes = [];
let playing = false;

const CHORD_FREQUENCIES = [110, 164.81, 220]; // A2, E3, A3 - open, calm interval

function startOscillator(context, destination, frequency, driftHz) {
  const osc = context.createOscillator();
  osc.type = "sine";
  osc.frequency.value = frequency;

  const gain = context.createGain();
  gain.gain.value = 0.06;
  osc.connect(gain);
  gain.connect(destination);
  osc.start();

  // Slow detune drift so the pad feels alive instead of a static tone.
  const lfo = context.createOscillator();
  lfo.frequency.value = driftHz;
  const lfoGain = context.createGain();
  lfoGain.gain.value = 4;
  lfo.connect(lfoGain);
  lfoGain.connect(osc.detune);
  lfo.start();

  return [osc, gain, lfo, lfoGain];
}

function start() {
  audioContext = audioContext || new (window.AudioContext || window.webkitAudioContext)();
  if (audioContext.state === "suspended") audioContext.resume();

  const filter = audioContext.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = 900;

  masterGain = audioContext.createGain();
  masterGain.gain.value = 0;
  filter.connect(masterGain);
  masterGain.connect(audioContext.destination);

  activeNodes = CHORD_FREQUENCIES.flatMap((frequency, i) =>
    startOscillator(audioContext, filter, frequency, 0.05 + i * 0.02),
  );
  activeNodes.push(filter);

  const now = audioContext.currentTime;
  masterGain.gain.setValueAtTime(0, now);
  masterGain.gain.linearRampToValueAtTime(0.35, now + 1.5);
  playing = true;
}

function stop() {
  if (!audioContext || !masterGain) return;

  const now = audioContext.currentTime;
  masterGain.gain.cancelScheduledValues(now);
  masterGain.gain.setValueAtTime(masterGain.gain.value, now);
  masterGain.gain.linearRampToValueAtTime(0, now + 0.8);

  const nodesToStop = activeNodes;
  setTimeout(() => {
    nodesToStop.forEach((node) => {
      if (typeof node.stop === "function") node.stop();
      node.disconnect();
    });
  }, 900);

  activeNodes = [];
  playing = false;
}

export function toggleAmbientSound() {
  if (playing) {
    stop();
    return false;
  }
  start();
  return true;
}
