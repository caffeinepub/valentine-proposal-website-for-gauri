import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Heart } from 'lucide-react';

interface LandingScreenProps {
  onAccept: () => void;
}

const nicknames = [
  "Gunnu",
  "Gunni",
  "Gauruu",
  "Gaura",
  "Bachuu",
  "Rashmalai",
  "Cutiepie",
  "Gunnu 🥺🫀"
];

const teasingMessages = [
  "Wait… are you sure? 👀",
  "That was a misclick, right? 😌",
  "Think again, bestie 🙃",
  "No escape allowed 💘",
  "You're testing my patience 😂",
  "This button is suspicious",
  "Be honest now 😏",
  "Friendship says try again 💕",
  "Nice try, Gauri 😌",
  "You already know the answer 🌸",
  "This website believes in you",
  "I'll pretend I didn't see that 🙈",
  "Come on now 😭"
];

export default function LandingScreen({ onAccept }: LandingScreenProps) {
  const [noClickCount, setNoClickCount] = useState(0);
  const [noButtonPosition, setNoButtonPosition] = useState({ x: 0, y: 0 });
  const [showMessage, setShowMessage] = useState(false);
  const [currentMessage, setCurrentMessage] = useState('');
  const [isShaking, setIsShaking] = useState(false);
  const [yesButtonScale, setYesButtonScale] = useState(1);
  const noButtonRef = useRef<HTMLButtonElement>(null);
  const yesButtonRef = useRef<HTMLButtonElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Increase Yes button size as No is clicked
    setYesButtonScale(1 + noClickCount * 0.15);
  }, [noClickCount]);

  const handleNoClick = () => {
    const newCount = noClickCount + 1;
    setNoClickCount(newCount);

    // Get random message
    const randomMessage = teasingMessages[Math.floor(Math.random() * teasingMessages.length)];
    
    setCurrentMessage(randomMessage);
    setShowMessage(true);

    // Play click sound
    playClickSound();

    // Different effects based on click count
    if (newCount % 3 === 1) {
      // Move button away from cursor with separation check
      moveButtonAwayWithSeparation();
    } else if (newCount % 3 === 2) {
      // Shake button
      setIsShaking(true);
      setTimeout(() => setIsShaking(false), 500);
    }

    // Hide message after 2 seconds
    setTimeout(() => setShowMessage(false), 2000);
  };

  const moveButtonAwayWithSeparation = () => {
    if (!containerRef.current || !noButtonRef.current || !yesButtonRef.current) return;

    const container = containerRef.current.getBoundingClientRect();
    const noButton = noButtonRef.current.getBoundingClientRect();
    const yesButton = yesButtonRef.current.getBoundingClientRect();

    // Calculate available space
    const maxX = container.width - noButton.width - 40;
    const maxY = 200; // Limited vertical movement

    let randomX = 0;
    let randomY = 0;
    let attempts = 0;
    const minSeparation = 150; // Minimum distance between buttons in pixels

    // Try to find a position with adequate separation
    do {
      randomX = Math.random() * maxX - maxX / 2;
      randomY = Math.random() * maxY - maxY / 2;

      // Calculate the distance between the two buttons
      const noButtonCenterX = container.width / 2 + randomX;
      const noButtonCenterY = container.height / 2 + randomY;
      const yesButtonCenterX = yesButton.left - container.left + yesButton.width / 2;
      const yesButtonCenterY = yesButton.top - container.top + yesButton.height / 2;

      const distance = Math.sqrt(
        Math.pow(noButtonCenterX - yesButtonCenterX, 2) +
        Math.pow(noButtonCenterY - yesButtonCenterY, 2)
      );

      if (distance >= minSeparation) {
        break;
      }

      attempts++;
    } while (attempts < 20);

    setNoButtonPosition({ x: randomX, y: randomY });
  };

  const playClickSound = () => {
    // Create a simple click sound using Web Audio API
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    oscillator.frequency.value = 800;
    oscillator.type = 'sine';

    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);

    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.1);
  };

  const handleYesClick = () => {
    playClickSound();
    onAccept();
  };

  return (
    <div 
      ref={containerRef}
      className="min-h-screen flex items-center justify-center px-4 py-20"
    >
      <div className="max-w-2xl w-full text-center space-y-8 animate-fade-in-up">
        {/* Main heading with floating animation */}
        <div className="space-y-4 animate-float">
          <h1 className="text-5xl md:text-7xl font-bold text-primary flex items-center justify-center gap-4">
            <Heart className="w-12 h-12 md:w-16 md:h-16 fill-current animate-pulse" />
            Gauri
            <Heart className="w-12 h-12 md:w-16 md:h-16 fill-current animate-pulse" />
          </h1>
          
          <h2 className="text-2xl md:text-4xl font-semibold text-foreground">
            Will you be my Valentine this year? 💘
          </h2>
          
          {/* Confession text */}
          <div className="text-base md:text-lg text-foreground/80 max-w-lg mx-auto leading-relaxed pt-2">
            <p>I know we are best friends,</p>
            <p>but I want you to be my Valentine.</p>
            <p>Can we be together for one day, pleaseeeeeeeee.</p>
          </div>
          
          <p className="text-lg md:text-xl italic text-muted-foreground max-w-xl mx-auto pt-2">
            "Every moment with you feels like a memory worth keeping."
          </p>
        </div>

        {/* Buttons container */}
        <div className="relative pt-12 pb-8 min-h-[200px]">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            {/* Yes Button */}
            <Button
              ref={yesButtonRef}
              onClick={handleYesClick}
              size="lg"
              className="animate-pulse-glow text-xl md:text-2xl px-12 py-8 rounded-full font-bold transition-all duration-300 hover:scale-110"
              style={{
                transform: `scale(${yesButtonScale})`,
                backgroundColor: 'oklch(0.75 0.15 350)',
                color: 'white',
              }}
            >
              Yes! 💖
            </Button>

            {/* No Button with dynamic positioning */}
            <div className="relative">
              <Button
                ref={noButtonRef}
                onClick={handleNoClick}
                variant="outline"
                size="lg"
                className={`text-lg md:text-xl px-8 py-6 rounded-full font-semibold transition-all duration-300 hover:scale-105 ${
                  isShaking ? 'animate-shake' : ''
                }`}
                style={{
                  transform: `translate(${noButtonPosition.x}px, ${noButtonPosition.y}px)`,
                  opacity: Math.max(0.3, 1 - noClickCount * 0.08),
                  scale: noClickCount >= 6 ? '0.7' : '1',
                  backgroundColor: 'oklch(0.90 0.05 340)',
                  borderColor: 'oklch(0.75 0.10 340)',
                }}
              >
                No 🙄
              </Button>

              {/* Speech bubble */}
              {showMessage && (
                <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-64 animate-bounce-in">
                  <div className="bg-card border-2 border-primary rounded-2xl px-4 py-3 shadow-lg relative">
                    <p className="text-sm font-medium text-foreground">{currentMessage}</p>
                    <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-card border-r-2 border-b-2 border-primary rotate-45" />
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Hint text after several clicks */}
          {noClickCount >= 5 && (
            <p className="text-sm text-muted-foreground mt-8 animate-fade-in-up italic">
              Psst... the Yes button is getting bigger for a reason 😊
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
