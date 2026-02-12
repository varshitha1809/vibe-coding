import { useEffect, useRef } from 'react';

interface UseAnimationClockProps {
  isPlaying: boolean;
  currentTime: number;
  maxTime: number;
  onTimeChange: (time: number) => void;
  onComplete?: () => void;
}

export function useAnimationClock({
  isPlaying,
  currentTime,
  maxTime,
  onTimeChange,
  onComplete,
}: UseAnimationClockProps) {
  const lastFrameTime = useRef<number>(0);
  const animationFrameId = useRef<number | undefined>(undefined);

  useEffect(() => {
    if (!isPlaying) {
      if (animationFrameId.current !== undefined) {
        cancelAnimationFrame(animationFrameId.current);
      }
      return;
    }

    const animate = (timestamp: number) => {
      if (lastFrameTime.current === 0) {
        lastFrameTime.current = timestamp;
      }

      const deltaTime = (timestamp - lastFrameTime.current) / 1000; // Convert to seconds
      lastFrameTime.current = timestamp;

      const newTime = currentTime + deltaTime;

      if (newTime >= maxTime) {
        onTimeChange(maxTime);
        onComplete?.();
        return;
      }

      onTimeChange(newTime);
      animationFrameId.current = requestAnimationFrame(animate);
    };

    animationFrameId.current = requestAnimationFrame(animate);

    return () => {
      if (animationFrameId.current !== undefined) {
        cancelAnimationFrame(animationFrameId.current);
      }
      lastFrameTime.current = 0;
    };
  }, [isPlaying, currentTime, maxTime, onTimeChange, onComplete]);
}
