// ==================== DEEP PRESSURE - AUDIO SYSTEM ====================
// Phase 4: Sound effects and ambient audio using Web Audio API

const AudioSystem = {
    context: null,
    masterGain: null,
    enabled: true,
    
    // Initialize audio context
    init() {
        try {
            this.context = new (window.AudioContext || window.webkitAudioContext)();
            this.masterGain = this.context.createGain();
            this.masterGain.connect(this.context.destination);
            this.masterGain.gain.value = 0.3; // Master volume
            console.log('Audio system initialized');
        } catch (e) {
            console.log('Web Audio API not supported');
            this.enabled = false;
        }
    },
    
    // Resume audio context (required after user interaction)
    resume() {
        if (this.context && this.context.state === 'suspended') {
            this.context.resume();
        }
    },
    
    // Create oscillator for tone generation
    createOscillator(frequency, type = 'sine') {
        if (!this.enabled || !this.context) return null;
        
        const osc = this.context.createOscillator();
        osc.type = type;
        osc.frequency.value = frequency;
        return osc;
    },
    
    // Create gain node for volume control
    createGain(value = 1) {
        if (!this.enabled || !this.context) return null;
        
        const gain = this.context.createGain();
        gain.gain.value = value;
        return gain;
    },
    
    // ====================
    // SOUND EFFECTS
    // ====================
    
    // UI beep sound
    playBeep() {
        if (!this.enabled) return;
        this.resume();
        
        const osc = this.createOscillator(800, 'sine');
        const gain = this.createGain(0.1);
        
        osc.connect(gain);
        gain.connect(this.masterGain);
        
        gain.gain.setValueAtTime(0.1, this.context.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, this.context.currentTime + 0.1);
        
        osc.start(this.context.currentTime);
        osc.stop(this.context.currentTime + 0.1);
    },
    
    // Button click sound
    playClick() {
        if (!this.enabled) return;
        this.resume();
        
        const osc = this.createOscillator(400, 'square');
        const gain = this.createGain(0.08);
        
        osc.connect(gain);
        gain.connect(this.masterGain);
        
        gain.gain.setValueAtTime(0.08, this.context.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, this.context.currentTime + 0.05);
        
        osc.start(this.context.currentTime);
        osc.stop(this.context.currentTime + 0.05);
    },
    
    // Problem spawned sound
    playProblemSpawn() {
        if (!this.enabled) return;
        this.resume();
        
        const osc1 = this.createOscillator(600, 'sawtooth');
        const osc2 = this.createOscillator(800, 'sawtooth');
        const gain = this.createGain(0.12);
        
        osc1.connect(gain);
        osc2.connect(gain);
        gain.connect(this.masterGain);
        
        osc1.frequency.exponentialRampToValueAtTime(300, this.context.currentTime + 0.2);
        osc2.frequency.exponentialRampToValueAtTime(400, this.context.currentTime + 0.2);
        gain.gain.setValueAtTime(0.12, this.context.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, this.context.currentTime + 0.3);
        
        osc1.start(this.context.currentTime);
        osc2.start(this.context.currentTime);
        osc1.stop(this.context.currentTime + 0.3);
        osc2.stop(this.context.currentTime + 0.3);
    },
    
    // Problem solved sound
    playSolveSuccess() {
        if (!this.enabled) return;
        this.resume();
        
        const times = [0, 0.08, 0.16];
        const freqs = [440, 554, 659]; // A, C#, E (major chord)
        
        times.forEach((time, i) => {
            const osc = this.createOscillator(freqs[i], 'sine');
            const gain = this.createGain(0.15);
            
            osc.connect(gain);
            gain.connect(this.masterGain);
            
            const startTime = this.context.currentTime + time;
            gain.gain.setValueAtTime(0.15, startTime);
            gain.gain.exponentialRampToValueAtTime(0.01, startTime + 0.4);
            
            osc.start(startTime);
            osc.stop(startTime + 0.4);
        });
    },
    
    // Problem failed sound
    playFailure() {
        if (!this.enabled) return;
        this.resume();
        
        const osc = this.createOscillator(200, 'sawtooth');
        const gain = this.createGain(0.2);
        
        osc.connect(gain);
        gain.connect(this.masterGain);
        
        osc.frequency.exponentialRampToValueAtTime(100, this.context.currentTime + 0.3);
        gain.gain.setValueAtTime(0.2, this.context.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, this.context.currentTime + 0.4);
        
        osc.start(this.context.currentTime);
        osc.stop(this.context.currentTime + 0.4);
    },
    
    // Critical warning sound
    playCriticalWarning() {
        if (!this.enabled) return;
        this.resume();
        
        const osc1 = this.createOscillator(800, 'square');
        const osc2 = this.createOscillator(1200, 'square');
        const gain = this.createGain(0.15);
        
        osc1.connect(gain);
        osc2.connect(gain);
        gain.connect(this.masterGain);
        
        // Pulsing effect
        gain.gain.setValueAtTime(0.15, this.context.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, this.context.currentTime + 0.1);
        gain.gain.setValueAtTime(0.15, this.context.currentTime + 0.2);
        gain.gain.exponentialRampToValueAtTime(0.01, this.context.currentTime + 0.3);
        
        osc1.start(this.context.currentTime);
        osc2.start(this.context.currentTime);
        osc1.stop(this.context.currentTime + 0.3);
        osc2.stop(this.context.currentTime + 0.3);
    },
    
    // Mission complete sound
    playMissionComplete() {
        if (!this.enabled) return;
        this.resume();
        
        const melody = [
            { freq: 523, time: 0 },      // C
            { freq: 659, time: 0.15 },   // E
            { freq: 784, time: 0.3 },    // G
            { freq: 1047, time: 0.45 }   // C (octave)
        ];
        
        melody.forEach(note => {
            const osc = this.createOscillator(note.freq, 'sine');
            const gain = this.createGain(0.2);
            
            osc.connect(gain);
            gain.connect(this.masterGain);
            
            const startTime = this.context.currentTime + note.time;
            gain.gain.setValueAtTime(0.2, startTime);
            gain.gain.exponentialRampToValueAtTime(0.01, startTime + 0.5);
            
            osc.start(startTime);
            osc.stop(startTime + 0.5);
        });
    },
    
    // Mission failed sound
    playMissionFailed() {
        if (!this.enabled) return;
        this.resume();
        
        const osc = this.createOscillator(440, 'sawtooth');
        const gain = this.createGain(0.25);
        
        osc.connect(gain);
        gain.connect(this.masterGain);
        
        osc.frequency.exponentialRampToValueAtTime(110, this.context.currentTime + 1);
        gain.gain.setValueAtTime(0.25, this.context.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, this.context.currentTime + 1.2);
        
        osc.start(this.context.currentTime);
        osc.stop(this.context.currentTime + 1.2);
    },
    
    // Timer warning (last 10 seconds)
    playTimerTick() {
        if (!this.enabled) return;
        this.resume();
        
        const osc = this.createOscillator(1000, 'sine');
        const gain = this.createGain(0.1);
        
        osc.connect(gain);
        gain.connect(this.masterGain);
        
        gain.gain.setValueAtTime(0.1, this.context.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, this.context.currentTime + 0.05);
        
        osc.start(this.context.currentTime);
        osc.stop(this.context.currentTime + 0.05);
    },
    
    // ====================
    // AMBIENT AUDIO
    // ====================
    
    ambientLoop: null,
    ambientGain: null,
    
    // Start ambient submarine hum
    startAmbient() {
        if (!this.enabled || this.ambientLoop) return;
        this.resume();
        
        // Low frequency hum
        const osc1 = this.createOscillator(60, 'sine');
        const osc2 = this.createOscillator(120, 'sine');
        const osc3 = this.createOscillator(90, 'sine');
        
        this.ambientGain = this.createGain(0.03);
        
        osc1.connect(this.ambientGain);
        osc2.connect(this.ambientGain);
        osc3.connect(this.ambientGain);
        this.ambientGain.connect(this.masterGain);
        
        // Slow modulation for submarine engine feel
        const lfo = this.createOscillator(0.5, 'sine');
        const lfoGain = this.createGain(10);
        
        lfo.connect(lfoGain);
        lfoGain.connect(osc1.frequency);
        lfoGain.connect(osc2.frequency);
        
        osc1.start();
        osc2.start();
        osc3.start();
        lfo.start();
        
        this.ambientLoop = { osc1, osc2, osc3, lfo };
    },
    
    // Stop ambient sound
    stopAmbient() {
        if (!this.ambientLoop) return;
        
        const fadeTime = this.context.currentTime + 1;
        this.ambientGain.gain.exponentialRampToValueAtTime(0.001, fadeTime);
        
        setTimeout(() => {
            if (this.ambientLoop) {
                this.ambientLoop.osc1.stop();
                this.ambientLoop.osc2.stop();
                this.ambientLoop.osc3.stop();
                this.ambientLoop.lfo.stop();
                this.ambientLoop = null;
            }
        }, 1000);
    },
    
    // Adjust ambient intensity based on danger level
    setAmbientIntensity(intensity) {
        if (!this.ambientGain) return;
        
        const targetVolume = 0.03 + (intensity * 0.05); // 0.03 to 0.08
        this.ambientGain.gain.exponentialRampToValueAtTime(
            targetVolume,
            this.context.currentTime + 0.5
        );
    },
    
    // ====================
    // UTILITY
    // ====================
    
    // Toggle audio on/off
    toggle() {
        this.enabled = !this.enabled;
        
        if (!this.enabled && this.ambientLoop) {
            this.stopAmbient();
        }
        
        return this.enabled;
    },
    
    // Set master volume
    setVolume(value) {
        if (this.masterGain) {
            this.masterGain.gain.value = Math.max(0, Math.min(1, value));
        }
    }
};

// Initialize on load
AudioSystem.init();
