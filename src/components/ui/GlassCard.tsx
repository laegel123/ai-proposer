"use client";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  style?: React.CSSProperties;
}

export default function GlassCard({ children, className = "", hover = true, style }: GlassCardProps) {
  return (
    <div className={`${hover ? "glass" : "glass-static"} p-6 ${className}`} style={style}>
      {children}
    </div>
  );
}
