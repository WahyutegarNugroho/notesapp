"use client";
import React from 'react';

interface StarBorderProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  color?: string;
  speed?: string;
}

export function StarBorder({
  children,
  color = "currentColor",
  speed = "4s",
  className = "",
  ...props
}: StarBorderProps) {
  return (
    <div
      className={`relative inline-block overflow-hidden rounded-lg p-[1.5px] ${className}`}
      {...props}
    >
      <span
        className="absolute inset-[-1000%] animate-spin opacity-50"
        style={{
          animationDuration: speed,
          background: `conic-gradient(from 90deg at 50% 50%, transparent 0%, ${color} 50%, transparent 100%)`,
        }}
      />
      <div className="relative h-full w-full rounded-[6.5px] bg-canvas transition-colors hover:bg-surface-strong">
        {children}
      </div>
    </div>
  );
}
