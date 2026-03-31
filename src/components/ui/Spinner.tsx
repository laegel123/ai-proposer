"use client";

interface SpinnerProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

export default function Spinner({ size = "md", className = "" }: SpinnerProps) {
  const sizes = {
    sm: "w-4 h-4 border-[1.5px]",
    md: "w-6 h-6 border-2",
    lg: "w-10 h-10 border-[2.5px]",
  };

  return (
    <div
      className={`${sizes[size]} border-terracotta/25 border-t-terracotta rounded-full animate-spin ${className}`}
      role="status"
      aria-label="Loading"
    />
  );
}
