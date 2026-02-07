import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Music, VolumeX } from 'lucide-react';

export default function AudioControl() {
  const [isMuted, setIsMuted] = useState(false);
  const audioContextRef = useRef<AudioContext | null>(null);
  const oscillatorsRef = useRef<OscillatorNode[]>([]);
  const gainNodesRef = useRef<GainNode[]>([]);
  const masterGainRef = useRef<GainNode | null>(null);

  useEffect(() => {
    // Initialize audio context and start music automatically
    const initAudio = async () => {
      try {
        audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
        
        // Start playing music automatically
        startMusic();
      } catch (error) {
        console.error('Failed to initialize audio:', error);
      }
    };

    // Attempt to autoplay
    initAudio();

    // Also try to start on first user interaction
    const handleFirstInteraction = () => {
      if (audioContextRef.current?.state === 'suspended') {
        audioContextRef.current.resume();
      }
      if (oscillatorsRef.current.length === 0) {
        startMusic();
      }
    };

    document.addEventListener('click', handleFirstInteraction, { once: true });
    document.addEventListener('touchstart', handleFirstInteraction, { once: true });

    return () => {
      stopMusic();
      if (audioContextRef.current) {
        audioContextRef.current.close();
      }
    };
  }, []);

  const startMusic = () => {
    if (!audioContextRef.current || oscillatorsRef.current.length > 0) return;

    const audioContext = audioContextRef.current;
    
    // Create master gain for volume control
    const masterGain = audioContext.createGain();
    masterGain.gain.value = 0.08; // Low volume for background music
    masterGain.connect(audioContext.destination);
    masterGainRef.current = masterGain;

    // Create a simple romantic melody with multiple oscillators
    const frequencies = [
      { freq: 523.25, delay: 0 },      // C5
      { freq: 659.25, delay: 0.5 },    // E5
      { freq: 783.99, delay: 1.0 },    // G5
      { freq: 659.25, delay: 1.5 },    // E5
    ];

    frequencies.forEach(({ freq, delay }) => {
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(masterGain);

      oscillator.type = 'sine';
      oscillator.frequency.value = freq;
      
      // Create a gentle envelope
      gainNode.gain.setValueAtTime(0, audioContext.currentTime + delay);
      gainNode.gain.linearRampToValueAtTime(0.3, audioContext.currentTime + delay + 0.1);
      gainNode.gain.linearRampToValueAtTime(0.2, audioContext.currentTime + delay + 0.4);
      gainNode.gain.linearRampToValueAtTime(0, audioContext.currentTime + delay + 0.5);

      oscillator.start(audioContext.currentTime + delay);
      
      oscillatorsRef.current.push(oscillator);
      gainNodesRef.current.push(gainNode);
    });

    // Loop the melody
    const loopInterval = setInterval(() => {
      if (oscillatorsRef.current.length === 0) {
        clearInterval(loopInterval);
        return;
      }
      
      // Restart oscillators for looping
      stopMusic();
      startMusic();
    }, 2000);
  };

  const stopMusic = () => {
    oscillatorsRef.current.forEach(osc => {
      try {
        osc.stop();
      } catch (e) {
        // Oscillator might already be stopped
      }
    });
    oscillatorsRef.current = [];
    gainNodesRef.current = [];
  };

  const toggleMute = () => {
    if (!audioContextRef.current) return;

    if (isMuted) {
      // Unmute - start music
      if (audioContextRef.current.state === 'suspended') {
        audioContextRef.current.resume();
      }
      startMusic();
    } else {
      // Mute - stop music
      stopMusic();
    }

    setIsMuted(!isMuted);
  };

  return (
    <div className="fixed top-4 right-4 z-50">
      <Button
        onClick={toggleMute}
        variant="outline"
        size="icon"
        className="rounded-full bg-card/80 backdrop-blur-sm border-2 border-primary/30 hover:border-primary/60 transition-all"
        aria-label={isMuted ? "Unmute music" : "Mute music"}
      >
        {isMuted ? (
          <VolumeX className="w-5 h-5 text-muted-foreground" />
        ) : (
          <Music className="w-5 h-5 text-primary" />
        )}
      </Button>
    </div>
  );
}
