
import React, { useState, useEffect, useRef } from 'react';

interface TimerProps {
  initialSeconds: number;
  onTimeout: () => void;
  isPaused: boolean;
}

const Timer: React.FC<TimerProps> = ({ initialSeconds, onTimeout, isPaused }) => {
  const [secondsLeft, setSecondsLeft] = useState(initialSeconds);
  const intervalRef = useRef<number | null>(null);

  useEffect(() => {
    setSecondsLeft(initialSeconds);
  }, [initialSeconds]);

  useEffect(() => {
    if (isPaused) {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      return;
    }

    if (secondsLeft > 0) {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
      intervalRef.current = window.setInterval(() => {
        setSecondsLeft((prev) => prev - 1);
      }, 1000);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      onTimeout();
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [secondsLeft, onTimeout, isPaused]);

  const percentage = (secondsLeft / initialSeconds) * 100;
  const colorClass = secondsLeft <= 3 ? 'bg-red-500' : 'bg-green-500';

  return (
    <div className="w-full bg-gray-200 rounded-full h-4 relative overflow-hidden">
      <div
        className={`h-full rounded-full transition-all duration-1000 ease-linear ${colorClass}`}
        style={{ width: `${percentage}%` }}
      ></div>
      <span className="absolute inset-0 flex items-center justify-center text-sm font-bold text-gray-800">
        {secondsLeft}s
      </span>
    </div>
  );
};

export default Timer;
