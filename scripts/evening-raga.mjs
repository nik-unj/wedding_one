/**
 * Original, quiet evening raga for the invitation.
 * Tanpura (Pa–Sa–Sa–Sa) under a slow bansuri line in Yaman.
 * Not a recording of anyone else's music.
 */
import { unlinkSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';

const SR = 44100;
const CYCLE = 1.2;
const CYCLES = 16; // 76.8s, an exact number of tanpura rounds
const DUR = CYCLE * 4 * CYCLES;
const N = Math.floor(SR * DUR);
const L = new Float32Array(N);
const R = new Float32Array(N);

const SA = 174.61; // F3
const YAMAN = [1, 9 / 8, 5 / 4, 45 / 32, 3 / 2, 5 / 3, 15 / 8];

const freq = (degree) => {
  const oct = Math.floor(degree / 7);
  const step = ((degree % 7) + 7) % 7;
  return SA * YAMAN[step] * 2 ** (oct + 1);
};

const clamp = (n, a, b) => Math.max(a, Math.min(b, n));

function mix(sample, i, pan) {
  if (i < 0 || i >= N) return;
  const w = clamp(sample, -1.2, 1.2);
  L[i] += w * (1 - pan);
  R[i] += w * pan;
}

/** Soft bansuri: slow breath, a little vibrato, a slide from the previous note. */
function bansuri(t0, degree, dur, amp, from) {
  const f1 = freq(degree);
  const f0 = from == null ? f1 : freq(from);
  const start = Math.floor(t0 * SR);
  const len = Math.floor(dur * SR);
  const attack = Math.floor(0.11 * SR);
  const release = Math.floor(Math.min(0.7, dur * 0.42) * SR);
  const slide = Math.floor(0.14 * SR);
  let phase = 0;
  for (let i = 0; i < len; i++) {
    const t = i / SR;
    let env = 1;
    if (i < attack) env = i / attack;
    else if (i > len - release) env = (len - i) / release;
    env = env * env * (3 - 2 * env);
    const f = i < slide ? f0 + (f1 - f0) * (i / slide) : f1;
    const vib = i > SR * 0.22 ? Math.sin(2 * Math.PI * 4.7 * t) * 0.007 : 0;
    phase += (2 * Math.PI * f * (1 + vib)) / SR;
    const tone =
      Math.sin(phase) * 0.72 +
      Math.sin(phase * 2) * 0.22 +
      Math.sin(phase * 3) * 0.07 +
      Math.sin(phase * 4) * 0.025;
    const breath = (Math.random() * 2 - 1) * 0.045 * env;
    const s = (tone + breath) * env * amp;
    const at = start + i;
    mix(s, at, 0.58);
    mix(s * 0.82, at + Math.floor(0.014 * SR), 0.42);
  }
}

/** One tanpura string, jawari-like, decaying over several seconds. */
function tanpura(t0, ratio, amp) {
  const f = SA * ratio;
  const period = Math.max(2, Math.round(SR / f));
  const buf = new Float32Array(period);
  for (let i = 0; i < period; i++) buf[i] = Math.random() * 2 - 1;
  const start = Math.floor(t0 * SR);
  const len = Math.floor(4.4 * SR);
  let idx = 0;
  for (let i = 0; i < len; i++) {
    const a = buf[idx];
    const b = buf[(idx + 1) % period];
    buf[idx] = 0.9962 * (a + b) * 0.5;
    const env = Math.exp(-i / (SR * 1.55));
    const s = buf[idx] * env * amp;
    const at = start + i;
    mix(s, at, 0.46);
    mix(s * 0.9, at + 11, 0.54);
    idx = (idx + 1) % period;
  }
}

// Continuous tanpura: Pa, Sa, Sa, Sa (low)
const strings = [0.75, 1, 1, 0.5];
for (let i = 0; i < CYCLES * 4; i++) {
  tanpura(i * CYCLE, strings[i % 4], i % 4 === 0 ? 0.16 : 0.13);
}

// A still drone so the silences stay warm
for (let i = 0; i < N; i++) {
  const t = i / SR;
  const d = Math.sin(2 * Math.PI * SA * t) * 0.028 + Math.sin(2 * Math.PI * SA * 1.5 * t) * 0.016;
  L[i] += d;
  R[i] += d;
}

/**
 * The line is written out, not improvised at random.
 * Times are seconds; degrees are Yaman from the middle Sa (0).
 * Each note slides from the one before it.
 */
const line = [
  [2.2, 0, 2.6],
  [5.0, 1, 1.6],
  [6.8, 2, 2.8],
  [9.8, 1, 1.4],
  [11.4, 0, 3.2],

  [16.2, -1, 1.8],
  [18.2, 0, 1.4],
  [19.8, 2, 1.8],
  [21.8, 3, 2.6],
  [24.6, 2, 1.5],
  [26.3, 1, 1.6],
  [28.1, 0, 3.4],

  [33.2, 2, 1.4],
  [34.8, 3, 1.4],
  [36.4, 4, 2.4],
  [39.0, 5, 1.6],
  [40.8, 6, 1.6],
  [42.6, 7, 3.4],
  [46.2, 6, 1.4],
  [47.8, 5, 1.5],
  [49.5, 4, 2.2],
  [51.9, 3, 1.6],
  [53.7, 2, 1.6],
  [55.5, 1, 1.5],
  [57.2, 0, 4.2],

  [63.0, 2, 1.3],
  [64.5, 3, 1.2],
  [65.9, 2, 1.5],
  [67.6, 0, 4.6],
];

let prev = null;
for (const [t, degree, dur] of line) {
  bansuri(t, degree, dur, 0.2, prev);
  prev = degree;
}

// Join the end to the start so the HTML loop does not click.
const fade = Math.floor(0.6 * SR);
for (let i = 0; i < fade; i++) {
  const a = i / fade;
  const j = N - fade + i;
  L[i] = L[i] * a + L[j] * (1 - a);
  R[i] = R[i] * a + R[j] * (1 - a);
}
const outN = N - fade;

let peak = 0;
for (let i = 0; i < outN; i++) peak = Math.max(peak, Math.abs(L[i]), Math.abs(R[i]));
const gain = 0.72 / peak;
for (let i = 0; i < outN; i++) {
  L[i] *= gain;
  R[i] *= gain;
}

const wav = Buffer.alloc(44 + outN * 4);
wav.write('RIFF', 0);
wav.writeUInt32LE(36 + outN * 4, 4);
wav.write('WAVE', 8);
wav.write('fmt ', 12);
wav.writeUInt32LE(16, 16);
wav.writeUInt16LE(1, 20);
wav.writeUInt16LE(2, 22);
wav.writeUInt32LE(SR, 24);
wav.writeUInt32LE(SR * 4, 28);
wav.writeUInt16LE(4, 32);
wav.writeUInt16LE(16, 34);
wav.write('data', 36);
wav.writeUInt32LE(outN * 4, 40);
for (let i = 0; i < outN; i++) {
  wav.writeInt16LE((clamp(L[i], -1, 1) * 32767) | 0, 44 + i * 4);
  wav.writeInt16LE((clamp(R[i], -1, 1) * 32767) | 0, 46 + i * 4);
}

const wavPath = 'public/audio/evening-raga.wav';
const m4aPath = 'public/audio/evening-raga.m4a';
writeFileSync(wavPath, wav);
execFileSync('afconvert', ['-f', 'm4af', '-d', 'aac', '-b', '96000', wavPath, m4aPath]);
unlinkSync(wavPath);
console.log(`wrote ${m4aPath} (${(outN / SR).toFixed(1)}s, peak normalised)`);
