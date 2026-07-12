import React from 'react';
import { Badge } from '../ui/badge';

interface TagBadgeProps {
  name: string;
  onClick?: () => void;
  isActive?: boolean;
}

export const TagBadge: React.FC<TagBadgeProps> = ({ name, onClick, isActive }) => {
  return (
    <Badge
      variant={isActive ? "default" : "outline"}
      onClick={onClick}
      className={`transition-colors text-xs font-semibold tracking-wider uppercase ${onClick ? 'cursor-pointer hover:bg-ink hover:text-on-primary' : ''}`}
    >
      {name}
    </Badge>
  );
};
