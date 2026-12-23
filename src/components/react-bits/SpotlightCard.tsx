"use client";

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
}

export function SpotlightCard({
  children,
  className = "",
}: SpotlightCardProps) {
  return (
    <div
      className={`rounded-2xl border border-[var(--site-border)] bg-[var(--site-surface)] transition-colors duration-200 hover:border-[var(--site-border-strong)] ${className}`}
    >
      {children}
    </div>
  );
}
