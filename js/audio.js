// 3. AUDIO SYNTHESIZER (WEB AUDIO API)
    // =========================================================
    const AudioEngine = {
      ctx: null,
      muted: false,
      init() {
        if (!this.ctx) {
          const AC = window.AudioContext || window.webkitAudioContext;
          if (AC) this.ctx = new AC();
        }
        if (this.ctx && this.ctx.state === 'suspended') {
          this.ctx.resume().catch(() => {});
        }
      },
      tone(freq, dur = 0.12, type = 'sine', vol = 0.08, slideTo = null) {
        if (this.muted) return;
        this.init();
        if (!this.ctx) return;
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, now);
        if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, now + dur);
        gain.gain.setValueAtTime(vol, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + dur + 0.02);
      },
      playChime(freq = 587.33) {
        this.tone(freq, 0.25, 'sine', 0.09);
        setTimeout(() => this.tone(freq * 1.25, 0.28, 'sine', 0.09), 55);
        setTimeout(() => this.tone(freq * 1.5, 0.35, 'sine', 0.09), 110);
      },
      playGenerate() { this.tone(160, 0.28, 'triangle', 0.08, 420); },
      playJump() { this.tone(220, 0.14, 'sine', 0.06, 440); },
      playPlace() { this.tone(320, 0.08, 'square', 0.04, 480); },
      playBreak() { this.tone(240, 0.1, 'sawtooth', 0.04, 110); },
      playRing() {
        this.tone(660, 0.15, 'triangle', 0.1);
        setTimeout(() => this.tone(990, 0.25, 'triangle', 0.1), 60);
      }
    };

    // =========================================================
