// Web Audio API Sound Generator for rich interactive audio feedback

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

// Glass Clink sound
export function playGlassClink() {
  try {
    const ctx = getAudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(1800, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(3200, ctx.currentTime + 0.05);
    osc.frequency.exponentialRampToValueAtTime(1200, ctx.currentTime + 0.4);

    gain.gain.setValueAtTime(0.3, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.6);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + 0.6);
  } catch (e) {
    console.error('Audio play error:', e);
  }
}

// Party Popper Pop Sound
export function playPartyPopper() {
  try {
    const ctx = getAudioContext();
    
    // Pop noise
    const bufferSize = ctx.sampleRate * 0.1;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1000, ctx.currentTime);
    filter.frequency.exponentialRampToValueAtTime(100, ctx.currentTime + 0.1);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.8, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.1);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    noise.start();

    // High sparkling tone chime
    [523.25, 659.25, 783.99, 1046.50].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const oscGain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.04);
      oscGain.gain.setValueAtTime(0.2, ctx.currentTime + idx * 0.04);
      oscGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + idx * 0.04 + 0.3);

      osc.connect(oscGain);
      oscGain.connect(ctx.destination);

      osc.start(ctx.currentTime + idx * 0.04);
      osc.stop(ctx.currentTime + idx * 0.04 + 0.3);
    });
  } catch (e) {
    console.error('Audio play error:', e);
  }
}

// Candle Blowing Sound (soft breeze + cheer chime)
export function playCandleBlowoutSound() {
  try {
    const ctx = getAudioContext();

    // Wind blow sound
    const bufferSize = ctx.sampleRate * 0.6;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(400, ctx.currentTime);
    filter.frequency.linearRampToValueAtTime(120, ctx.currentTime + 0.6);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.4, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.6);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    noise.start();

    // Victory Fanfare
    const notes = [523.25, 659.25, 783.99, 1046.50, 1318.51]; // C E G C E
    notes.forEach((freq, index) => {
      const osc = ctx.createOscillator();
      const noteGain = ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, ctx.currentTime + 0.3 + index * 0.08);

      noteGain.gain.setValueAtTime(0.15, ctx.currentTime + 0.3 + index * 0.08);
      noteGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.3 + index * 0.08 + 0.4);

      osc.connect(noteGain);
      noteGain.connect(ctx.destination);

      osc.start(ctx.currentTime + 0.3 + index * 0.08);
      osc.stop(ctx.currentTime + 0.3 + index * 0.08 + 0.4);
    });
  } catch (e) {
    console.error('Audio play error:', e);
  }
}

// Ambient Background Bossa Nova / Chill Lounge Synth Loop Generator
let isMusicPlaying = false;
let musicInterval: number | null = null;

export function toggleBackgroundCelebrationTune(onStateChange: (playing: boolean) => void) {
  if (isMusicPlaying) {
    if (musicInterval) clearInterval(musicInterval);
    isMusicPlaying = false;
    onStateChange(false);
    return;
  }

  try {
    const ctx = getAudioContext();
    isMusicPlaying = true;
    onStateChange(true);

    const chords = [
      [261.63, 329.63, 392.00, 493.88], // Cmaj7
      [220.00, 261.63, 329.63, 392.00], // Am7
      [174.61, 220.00, 261.63, 329.63], // Fmaj7
      [196.00, 246.94, 293.66, 349.23]  // G7
    ];

    let chordIdx = 0;

    const playChord = () => {
      if (!isMusicPlaying) return;
      const currentNotes = chords[chordIdx % chords.length];
      chordIdx++;

      currentNotes.forEach((freq) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, ctx.currentTime);

        gain.gain.setValueAtTime(0.03, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.8);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start();
        osc.stop(ctx.currentTime + 1.8);
      });
    };

    playChord();
    musicInterval = window.setInterval(playChord, 2000);
  } catch (e) {
    console.error('Music error:', e);
    isMusicPlaying = false;
    onStateChange(false);
  }
}
