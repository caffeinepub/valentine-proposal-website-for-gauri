import { useEffect, useState } from 'react';
import { Heart, Sparkles } from 'lucide-react';

interface FloatingElement {
  id: number;
  x: number;
  delay: number;
  duration: number;
  size: number;
  type: 'heart' | 'sparkle';
}

export default function FloatingHearts() {
  const [elements, setElements] = useState<FloatingElement[]>([]);

  useEffect(() => {
    // Generate floating hearts and sparkles
    const newElements: FloatingElement[] = [];
    for (let i = 0; i < 20; i++) {
      newElements.push({
        id: i,
        x: Math.random() * 100,
        delay: Math.random() * 5,
        duration: 8 + Math.random() * 4,
        size: 20 + Math.random() * 30,
        type: Math.random() > 0.3 ? 'heart' : 'sparkle',
      });
    }
    setElements(newElements);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {elements.map((element) => (
        <div
          key={element.id}
          className="absolute animate-float opacity-20"
          style={{
            left: `${element.x}%`,
            bottom: '-50px',
            animationDelay: `${element.delay}s`,
            animationDuration: `${element.duration}s`,
          }}
        >
          {element.type === 'heart' ? (
            <Heart
              className="fill-primary text-primary"
              style={{ width: element.size, height: element.size }}
            />
          ) : (
            <Sparkles
              className="text-accent"
              style={{ width: element.size, height: element.size }}
            />
          )}
        </div>
      ))}
    </div>
  );
}
