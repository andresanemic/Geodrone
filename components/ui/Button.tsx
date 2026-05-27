import React from "react";
import Link from "next/link";

type Variant = "primary" | "outline" | "white" | "ghost";
type Size = "sm" | "md" | "lg";

interface ButtonProps {
  children: React.ReactNode;
  variant?: Variant;
  size?: Size;
  href?: string;
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  arrow?: boolean;
  disabled?: boolean;
}

const variantStyles: Record<Variant, string> = {
  primary:
    "bg-[#2563EB] text-white hover:bg-[#1D4ED8] shadow-sm hover:shadow-md",
  outline:
    "bg-transparent border-2 border-white text-white hover:bg-white hover:text-[#1A2B4A]",
  white:
    "bg-white text-[#1A2B4A] hover:bg-[#F0F4FA] shadow-sm hover:shadow-md",
  ghost:
    "bg-transparent text-[#2563EB] hover:text-[#1D4ED8] underline-offset-2 hover:underline",
};

const sizeStyles: Record<Size, string> = {
  sm: "px-4 py-2.5 text-sm font-semibold",
  md: "px-6 py-3.5 text-base font-semibold",
  lg: "px-8 py-4 text-lg font-semibold",
};

export default function Button({
  children,
  variant = "primary",
  size = "md",
  href,
  className = "",
  onClick,
  type = "button",
  arrow = false,
  disabled = false,
}: ButtonProps) {
  const base =
    "inline-flex items-center gap-2 rounded-[8px] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2";
  const styles = `${base} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`;

  const content = (
    <>
      {children}
      {arrow && (
        <svg
          className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2.5}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
        </svg>
      )}
    </>
  );

  if (href) {
    return (
      <Link href={href} className={`group ${styles}`}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      className={`group ${styles} ${disabled ? "opacity-60 cursor-not-allowed" : ""}`}
      onClick={onClick}
      disabled={disabled}
    >
      {content}
    </button>
  );
}
