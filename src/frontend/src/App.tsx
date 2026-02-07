import { useState } from 'react';
import LandingScreen from './pages/LandingScreen';
import CelebrationScreen from './pages/CelebrationScreen';
import FloatingHearts from './components/FloatingHearts';
import AudioControl from './components/AudioControl';

function App() {
  const [hasAccepted, setHasAccepted] = useState(false);

  return (
    <div className="min-h-screen gradient-romantic heart-cursor relative overflow-hidden">
      {/* Floating hearts background */}
      <FloatingHearts />
      
      {/* Audio control */}
      <AudioControl />
      
      {/* Main content */}
      <main className="relative z-10">
        {!hasAccepted ? (
          <LandingScreen onAccept={() => setHasAccepted(true)} />
        ) : (
          <CelebrationScreen />
        )}
      </main>
      
      {/* Footer */}
      <footer className="fixed bottom-4 left-0 right-0 text-center z-20">
        <p className="text-sm opacity-50 text-foreground/70">
          Made with 💖, honesty, and very real feelings.
        </p>
      </footer>
    </div>
  );
}

export default App;
