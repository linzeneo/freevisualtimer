let ctx: AudioContext | undefined;
export const sounds = [
  "Gentle Singing Bowl",
  "Soft Classroom Bell",
  "Warm Marimba",
  "Silent · Visual Flash",
];
export function chime(i = -1) {
  try {
    ctx ??= new AudioContext();
    void ctx.resume();
    if (i < 0 || i >= 3) return;
    const t = ctx.currentTime,
      d = [3, 1.6, 0.55][i];
    for (let k of [1, 2]) {
      let o = ctx.createOscillator(),
        g = ctx.createGain();
      o.frequency.value = [392, 660, 330][i] * k;
      g.gain
        .setValueAtTime(0, t)
        .linearRampToValueAtTime(0.09 / k, t + 0.03)
        .exponentialRampToValueAtTime(0.0001, t + d / k);
      o.connect(g).connect(ctx.destination);
      o.start();
      o.stop(t + d);
    }
  } catch {}
}
