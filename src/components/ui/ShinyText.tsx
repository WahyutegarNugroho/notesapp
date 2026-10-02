"use client";
import React from 'react';
import { motion } from 'framer-motion';

interface ShinyTextProps {
  text: string;
  disabled?: boolean;
  speed?: number;
  className?: string;
}

export const ShinyText: React.FC<ShinyTextProps> = ({ text, disabled = false, speed = 3, className = '' }) => {
  return (
    <motion.span
      className={`inline-block ${className}`}
      style={{
        backgroundImage: `linear-gradient(120deg, transparent 40%, var(--foreground) 50%, transparent 60%)`,
        backgroundSize: '300% 100%',
        WebkitBackgroundClip: 'text',
        backgroundClip: 'text',
        color: disabled ? 'inherit' : 'transparent',
      }}
      animate={
        disabled
          ? {}
          : {
              backgroundPosition: ['200% 0', '-200% 0'],
            }
      }
      transition={{
        duration: speed,
        ease: 'linear',
        repeat: Infinity,
      }}
    >
      {disabled ? text : <span className="text-transparent">{text}</span>}
    </motion.span>
  );
};
