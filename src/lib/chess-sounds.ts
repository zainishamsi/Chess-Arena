// Chess Sound Effects using Web Audio API

class ChessSounds {
  private audioContext: AudioContext | null = null;
  private enabled: boolean = true;

  private getContext(): AudioContext {
    if (!this.audioContext) {
      this.audioContext = new AudioContext();
    }
    return this.audioContext;
  }

  setEnabled(enabled: boolean) {
    this.enabled = enabled;
  }

  isEnabled(): boolean {
    return this.enabled;
  }

  private playTone(frequency: number, duration: number, type: OscillatorType = 'sine', gain: number = 0.3) {
    if (!this.enabled) return;
    
    try {
      const ctx = this.getContext();
      const oscillator = ctx.createOscillator();
      const gainNode = ctx.createGain();
      
      oscillator.type = type;
      oscillator.frequency.setValueAtTime(frequency, ctx.currentTime);
      
      gainNode.gain.setValueAtTime(gain, ctx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + duration);
      
      oscillator.connect(gainNode);
      gainNode.connect(ctx.destination);
      
      oscillator.start(ctx.currentTime);
      oscillator.stop(ctx.currentTime + duration);
    } catch (e) {
      console.warn('Audio playback failed:', e);
    }
  }

  private playNoise(duration: number, gain: number = 0.1) {
    if (!this.enabled) return;
    
    try {
      const ctx = this.getContext();
      const bufferSize = ctx.sampleRate * duration;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.3));
      }
      
      const source = ctx.createBufferSource();
      const gainNode = ctx.createGain();
      
      source.buffer = buffer;
      gainNode.gain.setValueAtTime(gain, ctx.currentTime);
      
      source.connect(gainNode);
      gainNode.connect(ctx.destination);
      
      source.start();
    } catch (e) {
      console.warn('Audio playback failed:', e);
    }
  }

  // Standard piece move - soft click
  playMove() {
    this.playTone(800, 0.08, 'sine', 0.2);
    setTimeout(() => this.playTone(600, 0.05, 'sine', 0.1), 30);
  }

  // Capture - more pronounced sound
  playCapture() {
    this.playNoise(0.15, 0.2);
    this.playTone(400, 0.1, 'triangle', 0.3);
  }

  // Check - warning tone
  playCheck() {
    this.playTone(880, 0.1, 'square', 0.2);
    setTimeout(() => this.playTone(660, 0.15, 'square', 0.15), 100);
  }

  // Checkmate - dramatic ending
  playCheckmate() {
    this.playTone(440, 0.2, 'sawtooth', 0.2);
    setTimeout(() => this.playTone(330, 0.2, 'sawtooth', 0.2), 200);
    setTimeout(() => this.playTone(220, 0.4, 'sawtooth', 0.25), 400);
  }

  // Stalemate/Draw - neutral tone
  playDraw() {
    this.playTone(440, 0.15, 'sine', 0.2);
    setTimeout(() => this.playTone(440, 0.15, 'sine', 0.2), 200);
  }

  // Castling - special move
  playCastle() {
    this.playTone(600, 0.08, 'sine', 0.2);
    setTimeout(() => this.playTone(800, 0.08, 'sine', 0.2), 80);
    setTimeout(() => this.playTone(600, 0.08, 'sine', 0.15), 160);
  }

  // Promotion - triumphant
  playPromotion() {
    this.playTone(523, 0.1, 'sine', 0.2);
    setTimeout(() => this.playTone(659, 0.1, 'sine', 0.2), 100);
    setTimeout(() => this.playTone(784, 0.15, 'sine', 0.25), 200);
  }

  // Illegal move attempt
  playIllegal() {
    this.playTone(200, 0.15, 'square', 0.15);
  }

  // Game start
  playGameStart() {
    this.playTone(523, 0.1, 'sine', 0.15);
    setTimeout(() => this.playTone(659, 0.1, 'sine', 0.15), 100);
    setTimeout(() => this.playTone(784, 0.1, 'sine', 0.2), 200);
    setTimeout(() => this.playTone(1047, 0.15, 'sine', 0.25), 300);
  }
}

export const chessSounds = new ChessSounds();
