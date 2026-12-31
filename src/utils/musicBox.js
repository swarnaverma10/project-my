/**
 * Lightweight, dreamy Web Audio API music-box lullaby.
 * Plays a gentle pastel celesta/piano arpeggio only after user interaction.
 * Zero external audio files needed (works reliably offline and on Vercel).
 */
class RomanticMusicBox {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.timerId = null;
    this.isPlaying = false;
    this.step = 0;

    // Gentle romantic progression in C / F / Am / G (frequency in Hz)
    // Soft music-box melody layered lightly over warm arpeggiated notes
    this.sequence = [
      // Bar 1 - Fmaj7
      [174.61, 349.23, 523.25],
      [261.63, 440.0],
      [329.63, 659.25],
      [261.63, 523.25],
      // Bar 2 - G6
      [196.0, 392.0, 587.33],
      [293.66, 493.88],
      [329.63, 659.25],
      [293.66, 587.33],
      // Bar 3 - Em7
      [164.81, 329.63, 493.88],
      [246.94, 392.0],
      [293.66, 587.33],
      [246.94, 493.88],
      // Bar 4 - Am9
      [220.0, 329.63, 523.25],
      [261.63, 493.88],
      [329.63, 659.25],
      [261.63, 523.25],
      // Bar 5 - Dm9
      [146.83, 293.66, 440.0],
      [220.0, 349.23],
      [261.63, 523.25],
      [220.0, 440.0],
      // Bar 6 - G9sus4
      [196.0, 293.66, 523.25],
      [261.63, 392.0],
      [329.63, 587.33],
      [246.94, 493.88],
      // Bar 7 - Cmaj9
      [130.81, 261.63, 392.0, 659.25],
      [196.0, 329.63],
      [246.94, 587.33],
      [196.0, 493.88],
      // Bar 8 - Cmaj7 gentle resolve
      [130.81, 261.63, 523.25],
      [246.94, 392.0],
      [329.63, 493.88],
      [261.63, 523.25],
    ];
  }

  ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return false;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.001;
      this.masterGain.connect(this.ctx.destination);
    }
    return true;
  }

  playNote(freq, startTime, duration = 2.6, velocity = 0.08) {
    if (!this.ctx || !this.masterGain) return;

    const osc = this.ctx.createOscillator();
    const overtone = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const overtoneGain = this.ctx.createGain();

    // Soft sine base + delicate triangle harmonic for warm music-box chime
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, startTime);

    overtone.type = 'triangle';
    overtone.frequency.setValueAtTime(freq * 2, startTime);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.exponentialRampToValueAtTime(velocity, startTime + 0.045);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    overtoneGain.gain.setValueAtTime(0.0001, startTime);
    overtoneGain.gain.exponentialRampToValueAtTime(velocity * 0.14, startTime + 0.025);
    overtoneGain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration * 0.55);

    osc.connect(gain);
    overtone.connect(overtoneGain);
    overtoneGain.connect(gain);
    gain.connect(this.masterGain);

    osc.start(startTime);
    overtone.start(startTime);
    osc.stop(startTime + duration + 0.05);
    overtone.stop(startTime + duration * 0.6);
  }

  scheduleNext() {
    if (!this.isPlaying || !this.ctx) return;

    const chord = this.sequence[this.step % this.sequence.length];
    const now = this.ctx.currentTime;

    chord.forEach((freq, idx) => {
      const isBass = idx === 0 && freq < 230;
      const delay = idx * 0.055;
      const vel = isBass ? 0.065 : idx === chord.length - 1 ? 0.075 : 0.045;
      const dur = isBass ? 3.2 : 2.3;
      this.playNote(freq, now + delay, dur, vel);
    });

    this.step += 1;
    this.timerId = window.setTimeout(() => this.scheduleNext(), 660);
  }

  async start() {
    if (this.isPlaying) return;
    if (!this.ensureContext()) return;

    if (this.ctx.state === 'suspended') {
      await this.ctx.resume();
    }

    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.001), now);
    this.masterGain.gain.exponentialRampToValueAtTime(0.42, now + 0.8);

    this.isPlaying = true;
    this.scheduleNext();
  }

  stop() {
    this.isPlaying = false;
    if (this.timerId) {
      window.clearTimeout(this.timerId);
      this.timerId = null;
    }
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.001), now);
      this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.4);
    }
  }

  dispose() {
    this.stop();
    if (this.ctx) {
      this.ctx.close().catch(() => {});
      this.ctx = null;
      this.masterGain = null;
    }
  }
}

export const musicBox = new RomanticMusicBox();
