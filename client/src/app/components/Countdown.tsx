"use client";

import { useState, useEffect, useCallback } from "react";
import { Card } from "./Card";
import Loading from "./Loading";

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  expired: boolean;
}

interface CountdownProps {
  targetDate: Date;
  title: string;
  onComplete?: () => void;
  showDays?: boolean;
}

/**
 * Calculate the time remaining until a target date
 * @param targetDate - The target Date object to count down to
 * @returns TimeRemaining object with days, hours, minutes, seconds, and expired flag
 */
const calculateTimeRemaining = (targetDate: Date): TimeRemaining => {
  const now = new Date().getTime();
  const target = targetDate.getTime();
  const distance = target - now;

  if (distance <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, expired: true };
  }

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor(
    (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
  );
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  return { days, hours, minutes, seconds, expired: false };
};

/**
 * Render a single time unit block
 */
const TimeUnit = ({ value, label }: { value: number; label: string }) => (
  <div className="flex flex-col items-center justify-center p-4 bg-linear-to-br from-gray-100 to-gray-200 rounded-lg shadow-md min-w-20 transition-transform hover:scale-105">
    <span className="text-3xl sm:text-4xl font-bold text-gray-800 tabular-nums">
      {String(value).padStart(2, "0")}
    </span>
    <span className="text-xs sm:text-sm text-gray-600 uppercase tracking-wider mt-1">
      {label}
    </span>
  </div>
);

/**
 * Countdown Component - Displays a countdown timer to a specific date
 * @param targetDate - Date object representing the target date/time
 * @param title - Title to display above the countdown
 * @param onComplete - Optional callback function to execute when countdown reaches zero
 * @param showDays - Whether to display days in the countdown (default: false)
 */
const Countdown = ({
  targetDate,
  title,
  onComplete,
  showDays = false,
}: CountdownProps) => {
  const [timeRemaining, setTimeRemaining] = useState<TimeRemaining>(() =>
    calculateTimeRemaining(targetDate)
  );
  const [hasCompleted, setHasCompleted] = useState(false);

  // Update countdown every second
  const updateCountdown = useCallback(() => {
    const remaining = calculateTimeRemaining(targetDate);
    setTimeRemaining(remaining);

    // Execute completion callback only once
    if (remaining.expired && !hasCompleted && onComplete) {
      setHasCompleted(true);
      onComplete();
    }
  }, [targetDate, hasCompleted, onComplete]);

  useEffect(() => {
    // Set up interval for updates
    const intervalId = setInterval(updateCountdown, 1000);

    // Cleanup on unmount
    return () => clearInterval(intervalId);
  }, [updateCountdown]);

  const { days, hours, minutes, seconds, expired } = timeRemaining;

  if (expired) {
    return (
      <Loading text="Waiting for response..." />
      // <div className="py-8">
      //   <p className="text-2xl font-bold text-red-600 mb-2">
      //     Countdown Finished!
      //   </p>
      //   <p className="text-gray-600">The target time has been reached.</p>
      // </div>
    );
  }

  return (
    <div className="flex justify-center items-center gap-3 sm:gap-4 flex-wrap">
      {showDays && days > 0 && <TimeUnit value={days} label="Days" />}
      <TimeUnit value={hours} label="Hours" />
      <span className="text-3xl font-bold text-gray-400 hidden sm:inline">
        :
      </span>
      <TimeUnit value={minutes} label="Minutes" />
      <span className="text-3xl font-bold text-gray-400 hidden sm:inline">
        :
      </span>
      <TimeUnit value={seconds} label="Seconds" />
    </div>
  );
};

export default Countdown;
