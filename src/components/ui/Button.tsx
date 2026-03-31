"use client";

import Spinner from "./Spinner";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost";
  loading?: boolean;
  children: React.ReactNode;
}

export default function Button({
  variant = "primary",
  loading = false,
  children,
  className = "",
  disabled,
  ...props
}: ButtonProps) {
  const base =
    "relative inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed";

  const variants = {
    primary:
      "bg-terracotta text-white hover:bg-terracotta-dark active:scale-[0.97] shadow-[0_2px_12px_rgba(196,101,74,0.25)] hover:shadow-[0_4px_20px_rgba(196,101,74,0.35)]",
    secondary:
      "glass-static text-foreground hover:bg-[rgba(255,255,255,0.45)] active:scale-[0.97]",
    ghost:
      "text-text-secondary hover:text-foreground hover:bg-[rgba(0,0,0,0.04)] active:scale-[0.97]",
  };

  return (
    <button
      className={`${base} ${variants[variant]} ${className}`}
      disabled={disabled || loading}
      {...props}
    >
      {loading && <Spinner size="sm" />}
      <span className={loading ? "opacity-70" : ""}>{children}</span>
    </button>
  );
}
