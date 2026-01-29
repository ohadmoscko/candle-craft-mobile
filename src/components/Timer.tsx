import { useState, useEffect, useRef } from "react";

interface TimerProps {
  duration: number; // in minutes
  label?: string;
}

export default function Timer({ duration, label }: TimerProps) {
  const [isRunning, setIsRunning] = useState(false);
  const [timeLeft, setTimeLeft] = useState(duration * 60); // convert to seconds
  const [isPaused, setIsPaused] = useState(false);
  const intervalRef = useRef<number | null>(null);

  useEffect(() => {
    // Cleanup on unmount
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (isRunning && !isPaused) {
      intervalRef.current = window.setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            handleComplete();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRunning, isPaused]);

  const handleComplete = () => {
    setIsRunning(false);
    setIsPaused(false);

    // Play notification sound (browser built-in beep)
    try {
      const context = new AudioContext();
      const oscillator = context.createOscillator();
      const gainNode = context.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(context.destination);

      oscillator.frequency.value = 800;
      oscillator.type = "sine";

      gainNode.gain.setValueAtTime(0.3, context.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, context.currentTime + 0.5);

      oscillator.start(context.currentTime);
      oscillator.stop(context.currentTime + 0.5);
    } catch (e) {
      // Fallback if AudioContext not available
      console.log("Timer complete!");
    }

    // Show notification if permitted
    if ("Notification" in window && Notification.permission === "granted") {
      new Notification("Candle-Craft Timer", {
        body: `${label || "Timer"} completed!`,
        icon: "/icons/icon-192.png",
      });
    }
  };

  const handleStart = () => {
    if ("Notification" in window && Notification.permission === "default") {
      Notification.requestPermission();
    }
    setIsRunning(true);
    setIsPaused(false);
  };

  const handlePause = () => {
    setIsPaused(true);
  };

  const handleResume = () => {
    setIsPaused(false);
  };

  const handleReset = () => {
    setIsRunning(false);
    setIsPaused(false);
    setTimeLeft(duration * 60);
  };

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const progressPercent = ((duration * 60 - timeLeft) / (duration * 60)) * 100;

  return (
    <div className="timer-component">
      {label && <div className="timer-label">{label}</div>}

      <div className="timer-display">
        <div className="timer-circle">
          <svg className="timer-progress" viewBox="0 0 100 100">
            <circle
              className="timer-progress-bg"
              cx="50"
              cy="50"
              r="45"
              fill="none"
              stroke="currentColor"
              strokeWidth="8"
              opacity="0.2"
            />
            <circle
              className="timer-progress-fill"
              cx="50"
              cy="50"
              r="45"
              fill="none"
              stroke="currentColor"
              strokeWidth="8"
              strokeDasharray={`${2 * Math.PI * 45}`}
              strokeDashoffset={`${2 * Math.PI * 45 * (1 - progressPercent / 100)}`}
              transform="rotate(-90 50 50)"
            />
          </svg>
          <div className="timer-time">{formatTime(timeLeft)}</div>
        </div>
      </div>

      <div className="timer-controls">
        {!isRunning ? (
          <button onClick={handleStart} className="btn btn-primary btn-sm">
            Start
          </button>
        ) : isPaused ? (
          <>
            <button onClick={handleResume} className="btn btn-primary btn-sm">
              Resume
            </button>
            <button onClick={handleReset} className="btn btn-secondary btn-sm">
              Reset
            </button>
          </>
        ) : (
          <>
            <button onClick={handlePause} className="btn btn-secondary btn-sm">
              Pause
            </button>
            <button onClick={handleReset} className="btn btn-secondary btn-sm">
              Reset
            </button>
          </>
        )}
      </div>

      {timeLeft === 0 && (
        <div className="timer-complete">
          <span className="timer-complete-icon">✓</span>
          <span className="timer-complete-text">Complete!</span>
        </div>
      )}
    </div>
  );
}
