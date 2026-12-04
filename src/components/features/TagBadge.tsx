import React from 'react';

interface TagBadgeProps {
  name: string;
  onClick?: () => void;
  isActive?: boolean;
  className?: string;
}

export const TagBadge: React.FC<TagBadgeProps> = ({
  name,
  onClick,
  isActive = false,
  className = '',
}) => {
  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-pressed={isActive}
        className={`inline-flex items-center justify-center min-h-[38px] px-3.5 py-1.5 rounded-full text-sm font-semibold transition-all whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A202C] dark:focus-visible:ring-[#F1F5F9] ${
          isActive
            ? 'border-[1.5px] border-[#1A202C] bg-[#FCE68B] text-[#1A202C] shadow-[0_2px_0_#1A202C]'
            : 'border-[1.5px] border-[#64748B] dark:border-[#94A3B8] bg-white dark:bg-[#232836] text-[#1A202C] dark:text-[#F1F5F9] hover:bg-[#FCE68B]/60 dark:hover:bg-[#FCE68B] dark:hover:text-[#1A202C] dark:hover:border-[#1A202C]'
        } ${className}`}
      >
        {name}
      </button>
    );
  }

  return (
    <span
      className={`inline-flex items-center rounded-full border border-[#1A202C]/25 dark:border-[#94A3B8]/40 bg-[#F3F5F9] dark:bg-[#1B1F2A] px-3 py-1 text-xs font-semibold text-[#1A202C] dark:text-[#F1F5F9] whitespace-nowrap ${className}`}
    >
      {name}
    </span>
  );
};
