import { useState, useEffect, useCallback } from "react";
import { Card } from "./Card";

// Helper function to calculate time difference
const calculateTimeRemaining = (targetDate) => {
  const distance = targetDate - new Date().getTime();

  if (distance < 0) {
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

const Countdown = ({
  targetDate,
  title,
  func,
}: {
  targetDate: number;
  title: string;
  func: () => void;
}) => {
  // Initialize state directly with the calculation
  const [timeRemaining, setTimeRemaining] = useState(
    calculateTimeRemaining(targetDate)
  );

  // Memoize the calculation function for efficiency
  const updateCountdown = useCallback(() => {
    setTimeRemaining(calculateTimeRemaining(targetDate));
  }, [targetDate]);

  // Set up the timer interval
  useEffect(() => {
    if (timeRemaining.expired) {
      func();
    }
    const intervalId = setInterval(updateCountdown, 1000);
    // Cleanup function
    return () => clearInterval(intervalId);
  }, [updateCountdown]);

  const { hours, minutes, seconds, expired } = timeRemaining;

  // Simple rendering of a time unit block
  const renderTimeUnit = (value, label) => (
    <div className="flex flex-col items-center p-3 bg-gray-200 rounded-md">
      <span className="text-2xl font-bold text-gray-800">
        {String(value).padStart(2, "0")}
      </span>
      <span className="text-xs text-gray-600 uppercase">{label}</span>
    </div>
  );

  return (
    <>
      {expired ? (
        <p className="text-lg font-medium text-red-600">Countdown Finished!</p>
      ) : (
        <Card className="justify-center gap-4" title={`${title}`}>
          <div className="flex justify-center gap-4">
            {renderTimeUnit(hours, "Hours")}
            {renderTimeUnit(minutes, "Minutes")}
            {renderTimeUnit(seconds, "Seconds")}
          </div>
        </Card>
      )}
    </>
  );
};

export default Countdown;
