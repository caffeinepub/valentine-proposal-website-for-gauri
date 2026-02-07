import { useEffect, useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import Confetti from '../components/Confetti';
import { Heart, Sparkles } from 'lucide-react';

const memories = [
  "From random laughs to comfortable silences",
  "From best friends to this moment",
  "Same chaos, different year",
  "Some people just feel like home",
  "Still choosing you, even as my Valentine",
  "Because this year needed you in it"
];

const quotes = [
  {
    text: "Where there is love there is life.",
    author: "Mahatma Gandhi"
  },
  {
    text: "I would rather spend one lifetime with you, than face all the ages of this world alone.",
    author: "J.R.R. Tolkien"
  },
  {
    text: "Love does not consist of gazing at each other, but in looking outward together in the same direction.",
    author: "Antoine de Saint-Exupéry"
  },
  {
    text: "You don't love someone for their looks, or their clothes, or for their fancy car, but because they sing a song only you can hear.",
    author: "Oscar Wilde (commonly attributed)"
  }
];

export default function CelebrationScreen() {
  const [visibleMemories, setVisibleMemories] = useState<number[]>([]);
  const [visibleQuotes, setVisibleQuotes] = useState<number[]>([]);
  const [visiblePhotos, setVisiblePhotos] = useState<number[]>([]);

  useEffect(() => {
    // Reveal photos first
    setTimeout(() => {
      setVisiblePhotos([0]);
    }, 800);
    
    setTimeout(() => {
      setVisiblePhotos([0, 1]);
    }, 1600);

    // Sequentially reveal memories after photos
    const memoriesStartDelay = 2400;
    memories.forEach((_, index) => {
      setTimeout(() => {
        setVisibleMemories(prev => [...prev, index]);
      }, memoriesStartDelay + index * 800);
    });

    // Sequentially reveal quotes after memories
    const quotesStartDelay = memoriesStartDelay + memories.length * 800 + 1000;
    quotes.forEach((_, index) => {
      setTimeout(() => {
        setVisibleQuotes(prev => [...prev, index]);
      }, quotesStartDelay + index * 1000);
    });
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-20">
      <Confetti />
      
      <div className="max-w-3xl w-full space-y-12">
        {/* Success message */}
        <div className="text-center space-y-6 animate-bounce-in">
          <div className="flex items-center justify-center gap-3">
            <Sparkles className="w-10 h-10 text-primary animate-pulse" />
            <h1 className="text-4xl md:text-6xl font-bold text-primary">
              🎉 Yay! I knew you'd say yes! 💕
            </h1>
            <Sparkles className="w-10 h-10 text-primary animate-pulse" />
          </div>
          
          <p className="text-xl md:text-2xl text-foreground font-medium">
            You just made my Valentine's Day special, Gunnu 💗
          </p>
        </div>

        {/* Image card */}
        <Card className="overflow-hidden border-4 border-primary/30 shadow-2xl animate-fade-in-up mx-auto max-w-md">
          <CardContent className="p-0">
            <div className="relative aspect-[4/3] bg-gradient-to-br from-primary/20 to-accent/20">
              <img
                src="/assets/generated/valentine-celebration.dim_400x300.png"
                alt="Valentine celebration"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent" />
            </div>
          </CardContent>
        </Card>

        {/* Personal Memory Photos */}
        <div className="space-y-6">
          <div className="text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-primary flex items-center justify-center gap-2">
              <Heart className="w-6 h-6 fill-current animate-pulse" />
              Our Moments Together 💫
            </h2>
          </div>

          <Card className="overflow-hidden border-4 border-primary/30 shadow-2xl bg-gradient-to-br from-primary/10 to-accent/10">
            <CardContent className="p-6 space-y-6">
              {/* First photo */}
              <div
                className={`transition-all duration-1000 ${
                  visiblePhotos.includes(0)
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-8'
                }`}
              >
                <div className="relative rounded-2xl overflow-hidden shadow-lg">
                  <img
                    src="/assets/IMG-20251218-WA0042.jpg"
                    alt="Our special moment together"
                    className="w-full h-auto object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/10 to-transparent pointer-events-none" />
                </div>
              </div>

              {/* Second photo */}
              <div
                className={`transition-all duration-1000 ${
                  visiblePhotos.includes(1)
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-8'
                }`}
              >
                <div className="relative rounded-2xl overflow-hidden shadow-lg">
                  <img
                    src="/assets/IMG-20251218-WA0043.jpg"
                    alt="Another beautiful memory"
                    className="w-full h-auto object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/10 to-transparent pointer-events-none" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Memory section */}
        <div className="space-y-6">
          <div className="text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-primary flex items-center justify-center gap-2">
              <Heart className="w-6 h-6 fill-current" />
              Why this felt right 💫
            </h2>
          </div>

          <div className="space-y-4">
            {memories.map((memory, index) => (
              <div
                key={index}
                className={`transition-all duration-700 ${
                  visibleMemories.includes(index)
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-4'
                }`}
              >
                <Card className="border-2 border-primary/20 bg-card/80 backdrop-blur-sm hover:border-primary/40 transition-all hover:scale-105">
                  <CardContent className="p-6">
                    <p className="text-lg md:text-xl text-center font-medium text-foreground italic">
                      "{memory}"
                    </p>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>

        {/* Just for you section with romantic quotes */}
        <div className="space-y-6 pt-8">
          <div className="text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-primary flex items-center justify-center gap-2">
              <Sparkles className="w-6 h-6 fill-current" />
              Just for you 💫
            </h2>
          </div>

          <div className="space-y-4">
            {quotes.map((quote, index) => (
              <div
                key={index}
                className={`transition-all duration-700 ${
                  visibleQuotes.includes(index)
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-4'
                }`}
              >
                <Card className="border-2 border-primary/20 bg-card/80 backdrop-blur-sm hover:border-primary/40 transition-all hover:scale-105">
                  <CardContent className="p-6">
                    <p className="text-base md:text-lg text-center font-medium text-foreground italic mb-2">
                      "{quote.text}"
                    </p>
                    <p className="text-sm text-center text-muted-foreground">
                      — {quote.author}
                    </p>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>

        {/* Final message */}
        {visibleQuotes.length === quotes.length && (
          <div className="text-center animate-fade-in-up pt-8">
            <div className="inline-block">
              <Card className="border-4 border-primary bg-gradient-to-br from-primary/10 to-accent/10">
                <CardContent className="p-8">
                  <p className="text-2xl md:text-3xl font-bold text-primary">
                    Happy Valentine's Day, Gauri! 💝
                  </p>
                  <p className="text-lg text-muted-foreground mt-2">
                    Here's to making more memories together ✨
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
