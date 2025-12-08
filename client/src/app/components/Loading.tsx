"use client";

interface LoadingProps {
  size?: "sm" | "md" | "lg";
  text?: string;
  variant?: "spinner" | "pulse" | "dots" | "skeleton";
}

/**
 * Spinner Loading Animation
 */
const SpinnerLoading = ({ size = "md" }: { size: LoadingProps["size"] }) => {
  const sizeClasses = {
    sm: "w-8 h-8 border-2",
    md: "w-12 h-12 border-3",
    lg: "w-16 h-16 border-4",
  };

  return (
    <div
      className={`${sizeClasses[size!]} border-gray-200 border-t-blue-600 rounded-full animate-spin`}
    />
  );
};

/**
 * Pulse Loading Animation
 */
const PulseLoading = ({ size = "md" }: { size: LoadingProps["size"] }) => {
  const sizeClasses = {
    sm: "w-8 h-8",
    md: "w-12 h-12",
    lg: "w-16 h-16",
  };

  return (
    <div className="flex gap-2">
      <div
        className={`${sizeClasses[size!]} bg-blue-400 rounded-full animate-pulse`}
      />
      <div
        className={`${sizeClasses[size!]} bg-blue-500 rounded-full animate-pulse delay-75`}
      />
      <div
        className={`${sizeClasses[size!]} bg-blue-600 rounded-full animate-pulse delay-150`}
      />
    </div>
  );
};

/**
 * Dots Loading Animation
 */
const DotsLoading = ({ size = "md" }: { size: LoadingProps["size"] }) => {
  const dotSizes = {
    sm: "w-2 h-2",
    md: "w-3 h-3",
    lg: "w-4 h-4",
  };

  return (
    <div className="flex gap-2">
      <div
        className={`${dotSizes[size!]} bg-blue-600 rounded-full animate-bounce`}
        style={{ animationDelay: "0ms" }}
      />
      <div
        className={`${dotSizes[size!]} bg-blue-600 rounded-full animate-bounce`}
        style={{ animationDelay: "150ms" }}
      />
      <div
        className={`${dotSizes[size!]} bg-blue-600 rounded-full animate-bounce`}
        style={{ animationDelay: "300ms" }}
      />
    </div>
  );
};

/**
 * Skeleton Loading Animation - For card content
 */
export const SkeletonLoading = () => {
  return (
    <div className="animate-pulse space-y-4">
      <div className="h-4 bg-gray-200 rounded w-3/4"></div>
      <div className="h-4 bg-gray-200 rounded w-1/2"></div>
      <div className="grid grid-cols-4 gap-3 mt-4">
        {[...Array(8)].map((_, i) => (
          <div key={i} className="h-16 bg-gray-200 rounded-lg"></div>
        ))}
      </div>
      <div className="h-4 bg-gray-200 rounded w-2/3 mt-4"></div>
    </div>
  );
};

/**
 * Main Loading Component
 */
const Loading = ({
  size = "md",
  text = "Loading...",
  variant = "spinner",
}: LoadingProps) => {
  const renderAnimation = () => {
    switch (variant) {
      case "spinner":
        return <SpinnerLoading size={size} />;
      case "pulse":
        return <PulseLoading size={size} />;
      case "dots":
        return <DotsLoading size={size} />;
      case "skeleton":
        return <SkeletonLoading />;
      default:
        return <SpinnerLoading size={size} />;
    }
  };

  if (variant === "skeleton") {
    return <SkeletonLoading />;
  }

  return (
    <div className="flex flex-col items-center justify-center p-8 gap-4">
      {renderAnimation()}
      {text && (
        <p className="text-gray-600 font-medium text-sm sm:text-base animate-pulse">
          {text}
        </p>
      )}
    </div>
  );
};

export default Loading;
