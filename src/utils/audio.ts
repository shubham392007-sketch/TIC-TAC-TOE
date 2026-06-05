let audioCtx: AudioContext | null = null;

function getAudioContext() {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    // We attempt to resume, but it depends on user interaction.
    audioCtx.resume();
  }
  return audioCtx;
}

function playTone(
  frequency: number | number[],
  type: OscillatorType,
  duration: number,
  volume: number = 0.1
) {
  const ctx = getAudioContext();
  if (!ctx) return;
  
  try {
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();

    oscillator.type = type;
    
    if (Array.isArray(frequency)) {
      oscillator.frequency.setValueAtTime(frequency[0], ctx.currentTime);
      oscillator.frequency.exponentialRampToValueAtTime(frequency[1], ctx.currentTime + duration);
    } else {
      oscillator.frequency.setValueAtTime(frequency, ctx.currentTime);
    }

    gainNode.gain.setValueAtTime(volume, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);

    oscillator.start();
    oscillator.stop(ctx.currentTime + duration);
  } catch (e) {
    // Ignore errors that can happen if audio context is in a weird state
  }
}

export function playPlaceMark(player: 'X' | 'O') {
  // Short pop sound. X is slightly lower pitched than O.
  const freq = player === 'X' ? [500, 300] : [800, 450];
  playTone(freq, 'sine', 0.1, 0.15);
}

export function playWin() {
  const ctx = getAudioContext();
  if (!ctx) return;
  
  // Cheerful arpeggio
  setTimeout(() => playTone(523.25, 'triangle', 0.2, 0.1), 0);   // C5
  setTimeout(() => playTone(659.25, 'triangle', 0.2, 0.1), 100); // E5
  setTimeout(() => playTone(783.99, 'triangle', 0.2, 0.1), 200); // G5
  setTimeout(() => playTone(1046.50, 'triangle', 0.5, 0.1), 300); // C6
}

export function playDraw() {
  const ctx = getAudioContext();
  if (!ctx) return;
  
  // Descending neutral tones
  setTimeout(() => playTone([300, 280], 'sawtooth', 0.2, 0.05), 0);
  setTimeout(() => playTone([280, 250], 'sawtooth', 0.2, 0.05), 150);
  setTimeout(() => playTone([250, 200], 'sawtooth', 0.3, 0.05), 300);
}

export function playClick() {
  // Subtle UI click
  playTone([1200, 800], 'sine', 0.03, 0.03);
}
